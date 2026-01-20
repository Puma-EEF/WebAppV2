/**
 * Base Pokemon Info Box Component
 * 
 * Comprehensive display panel for individual Pokemon details.
 * Shows sprites, stats, types, abilities, evolution chain, and complete learnset.
 * 
 * @module components/UiComp/BaseInfoBox
 * 
 * ## Displayed Information
 * - Pokemon sprite with fusion preview grid
 * - Base stats (HP, ATK, DEF, SPA, SPD, SPE, BST)
 * - Type(s) with icons
 * - All abilities (including hidden) with descriptions
 * - Evolution chain with conditions
 * - Complete learnset organized by method:
 *   - Level-up moves (with level requirements)
 *   - TM/HM moves
 *   - Tutor moves
 *   - Egg moves
 * 
 * @example
 * <BaseInfoBox 
 *   selected={bulbasaur} 
 *   learnsets={allLearnsets}
 *   moves={allMoves}
 *   speciesList={allSpecies}
 * />
 */

import React, { useMemo } from "react";
import LearnsetViewer from "../LearnsetViewer";
import type { Species } from "../../../lib/types/species";
import type { Learnset } from "../../../lib/types/learnset";
import type { Move } from "../../../lib/types/moves";

import type { EvoEdge } from "../../../lib/evolutionMap";
import type { EvoMap } from "../../../lib/evolutionMap";
import { getForwardEvos } from "../../../lib/evolutionMap";
import { getBaseSpriteUrl } from "../../../utils/sprites";
import type { Ability } from "../../../lib/types/ability";
import KeyValueRow from "../../KeyValueRow";
import abilitiesRaw from "../../../data/abilities.json";
import learnsetsRaw from "../../../data/learnsets.json";
import SpriteTile from "../../SpriteTile";



const abilitiesList = abilitiesRaw as Ability[];
const learnsetsList = learnsetsRaw as Learnset[];

const abilitiesByInternal = new Map<string, Ability>(
  abilitiesList.map((a) => [a.InternalName, a])
);

interface BaseInfoBoxProps {
  selected: Species;
  learnsets: Learnset[];
  moves: Move[];
  speciesList: Species[];
}
/**
 * Component to display ability information in a card format
 * 
 * Shows ability details including:
 * - Display name and internal name
 * - Ability description
 * 
 * Handles edge cases:
 * - Null/undefined values (shows placeholder)
 * - Missing ability data (shows error message with internal name)
 * 
 * @param internal - The internal name of the ability to display
 */
function AbilityCard({ internal }: { internal: string | null | undefined }) {
  const a = internal ? (abilitiesByInternal.get(internal) ?? null) : null;
  if (!internal) {
    return (
      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 10, opacity: 0.75 }}>
        —
      </div>
    );
  }
  if (!a) {
    return (
      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 10 }}>
        <div style={{ fontWeight: 900 }}>{internal}</div>
        <div style={{ fontSize: 12, opacity: 0.75 }}>Ability not found in abilities.json</div>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 10 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
        <div style={{ fontWeight: 900 }}>{a.Name}</div>
        <div style={{ fontSize: 12, opacity: 0.75 }}>{a.InternalName}</div>
      </div>
      {a.Description ? (
        <div style={{ marginTop: 6, fontSize: 13, opacity: 0.9 }}>{a.Description}</div>
      ) : null}
    </div>
  );
}
/**
 * Collapsible section component using HTML details/summary elements
 */
function Section({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} style={{ border: "1px solid #eee", borderRadius: 12, padding: 10 }}>
      <summary style={{ cursor: "pointer", fontWeight: 900, listStyle: "none" }}>
        {title}
      </summary>
      <div style={{ marginTop: 10 }}>{children}</div>
    </details>
  );
}

/**
 * Renders base Pokemon info box with stats, moves, abilities, and evolution
 */
export default function BaseInfoBox({ selected, learnsets, moves, speciesList }: BaseInfoBoxProps) {
  // Find learnset for selected Pokemon
  const normalizedLearnset = useMemo(() => {
    return learnsets.find((ls) => ls.InternalName === selected.InternalName);
  }, [learnsets, selected.InternalName]);

  // Create move lookup by internal name
  const movesByInternal = useMemo(() => {
    const map = new Map<string, Move>();
    moves.forEach((m) => map.set(m.InternalName, m));
    return map;
  }, [moves]);

  return (
    <div>
      {/* Pokemon header with sprite, name, and types */}
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <SpriteTile
          headId={selected.ID}
          bodyId={selected.ID}
          title={`#${selected.ID} ${selected.Name}`}
        />
        <div>
          <h1 style={{ margin: 0 }}>
            #{selected.ID} {selected.Name}
            {selected.FormName ? ` (${selected.FormName})` : ""}
          </h1>
          <div style={{ fontSize: 14, opacity: 0.75 }}>
            {selected.Type1}
            {selected.Type2 ? ` / ${selected.Type2}` : ""}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
        <Section title={`Stats (BST ${selected.BaseTS})`} defaultOpen>
          <div style={{ display: "grid", gap: 8 }}>
            <KeyValueRow k="HP" v={selected.BaseHP} />
            <KeyValueRow k="Atk" v={selected.BaseATK} />
            <KeyValueRow k="Def" v={selected.BaseDEF} />
            <KeyValueRow k="SpA" v={selected.BaseSPA} />
            <KeyValueRow k="SpD" v={selected.BaseSPD} />
            <KeyValueRow k="Spe" v={selected.BaseSPE} />
            <KeyValueRow k="BST" v={selected.BaseTS} />
          </div>
        </Section>
          <Section title="Moves" defaultOpen>
            {!normalizedLearnset ? (
              <div style={{ opacity: 0.75 }}>No learnset found.</div>
            ) : (
              <LearnsetViewer
                learnset={normalizedLearnset}
                movesByInternal={movesByInternal}
                defaultOpen={{ levelUp: true }}
              />
            )}
          </Section>

        <Section title="Abilities" defaultOpen>
          <div style={{ display: "grid", gap: 10 }}>
            <div>
              <div style={{ fontWeight: 900, marginBottom: 6, opacity: 0.8 }}>Ability 1</div>
              <AbilityCard internal={selected.Ability1} />
            </div>
            <div>
              <div style={{ fontWeight: 900, marginBottom: 6, opacity: 0.8 }}>Ability 2</div>
              <AbilityCard internal={selected.Ability2} />
            </div>
            <div>
              <div style={{ fontWeight: 900, marginBottom: 6, opacity: 0.8 }}>Hidden Ability 1</div>
              <AbilityCard internal={selected.HiddenAbility1} />
            </div>
          </div>
        </Section>

        <Section title="Evolution" defaultOpen>
          <div style={{ opacity: 0.5 }}>!!TO DO EVO LINE!!</div>
        </Section>

        <Section title="Dex Entry" defaultOpen>
          <p style={{ maxWidth: 900, marginTop: 0 }}>{selected.PokedexEntry}</p>
        </Section>
      </div>
    </div>
  );
}