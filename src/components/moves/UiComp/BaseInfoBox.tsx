/**
 * Base Pokemon Info Box Component
 * 
 * Comprehensive display panel for individual Pokemon details.
 * Shows sprites, stats, types, abilities, evolution chain, and complete learnset.
 * 
 * @module components/UiComp/BaseInfoBox
 * 
 * ## Displayed Information
 * - Pokemon sprite with fusion preview
 * - Base stats (HP, ATK, DEF, SPA, SPD, SPE, BST)
 * - Type(s) with icons and weaknesses
 * - All abilities (including hidden) with descriptions
 * - Evolution chain with conditions
 * - Complete learnset organized by method
 * 
 * @example
 * <BaseInfoBox 
 *   selected={bulbasaur} 
 *   learnsets={allLearnsets}
 *   moves={allMoves}
 *   speciesList={allSpecies}
 * />
 */
import { useMemo } from "react";
import type { Species } from "../../../lib/types/species";
import type { Learnset } from "../../../lib/types/learnset";
import type { Move } from "../../../lib/types/moves";
import type { Ability } from "../../../lib/types/ability";
import abilitiesRaw from "../../../data/abilities.json";
import LearnsetViewer from "../LearnsetViewer";
import KeyValueRow from "../../KeyValueRow";
import SpriteTile from "../../SpriteTile";
import EvolutionLine from "../../EvolutionLine";
import { TypeWeaknessesUi } from "../../../lib/pokedex/typeWeaknessesUi";
import { getTypeIconUrl } from "../../../utils/sprites";

const abilitiesList = abilitiesRaw as Ability[];
const abilitiesByInternal = new Map<string, Ability>(
  abilitiesList.map((a) => [a.InternalName, a])
);

interface BaseInfoBoxProps {
  /** Selected Pokemon to display */
  selected: Species;
  /** All available learnsets */
  learnsets: Learnset[];
  /** All available moves */
  moves: Move[];
  /** All available species for evolution chains */
  speciesList: Species[];
}

/**
 * Displays ability card with name and description
 */
function AbilityCard({ internal }: { internal: string | null | undefined }) {
  const ability = internal ? (abilitiesByInternal.get(internal) ?? null) : null;
  
  if (!internal) return null;
  
  if (!ability) {
    return (
      <div style={{ 
        border: "1px solid #ddd", 
        borderRadius: 10, 
        padding: 10,
        background: "white"
      }}>
        <div style={{ fontWeight: 800 }}>{internal}</div>
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>
          Ability not found
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      border: "1px solid #ddd", 
      borderRadius: 10, 
      padding: 10,
      background: "white"
    }}>
      <div style={{ 
        display: "flex", 
        alignItems: "baseline", 
        justifyContent: "space-between", 
        gap: 10 
      }}>
        <div style={{ fontWeight: 800 }}>{ability.Name}</div>
        <div style={{ fontSize: 12, opacity: 0.75 }}>{ability.InternalName}</div>
      </div>
      {ability.Description && (
        <div style={{ marginTop: 6, fontSize: 13, opacity: 0.85 }}>
          {ability.Description}
        </div>
      )}
    </div>
  );
}

/**
 * Collapsible section wrapper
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
    <details 
      open={defaultOpen} 
      style={{ 
        border: "1px solid #ddd", 
        borderRadius: 10, 
        padding: 10,
        background: "white"
      }}
    >
      <summary style={{ 
        cursor: "pointer", 
        fontWeight: 800, 
        listStyle: "none",
        userSelect: "none"
      }}>
        {title}
      </summary>
      <div style={{ marginTop: 10 }}>{children}</div>
    </details>
  );
}

export default function BaseInfoBox({ 
  selected, 
  learnsets, 
  moves, 
  speciesList 
}: BaseInfoBoxProps) {
  const learnset = useMemo(
    () => learnsets.find((ls) => ls.InternalName === selected.InternalName),
    [learnsets, selected.InternalName]
  );

  const movesByInternal = useMemo(() => {
    const map = new Map<string, Move>();
    moves.forEach((m) => map.set(m.InternalName, m));
    return map;
  }, [moves]);

  return (
    <div style={{ padding: "0 20px" }}>
      {/* Header Section */}
      <div style={{ 
        display: "flex", 
        gap: 12, 
        alignItems: "center",
        marginTop: 8,
        marginBottom: 14
      }}>
        <SpriteTile
          headId={selected.ID}
          bodyId={selected.ID}
          title={`#${selected.ID} ${selected.Name}`}
        />
        <div>
          <h1 style={{ margin: 0, fontSize: 24 }}>
            #{selected.ID} {selected.Name}
            {selected.FormName && ` (${selected.FormName})`}
          </h1>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            <img
              src={getTypeIconUrl(selected.Type1.toLowerCase())}
              alt={selected.Type1}
              title={selected.Type1}
              style={{
                height: 32,
                width: 96,
                imageRendering: "pixelated",
              }}
            />
            {selected.Type2 && (
              <img
                src={getTypeIconUrl(selected.Type2.toLowerCase())}
                alt={selected.Type2}
                title={selected.Type2}
                style={{
                  height: 32,
                  width: 96,
                  imageRendering: "pixelated",
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div style={{ display: "grid", gap: 10, paddingBottom: 20 }}>
        {/* Stats Section */}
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

        {/* Type Weaknesses Section */}
        <Section title="Type Weaknesses" defaultOpen>
          <TypeWeaknessesUi species={selected} />
        </Section>

        {/* Abilities Section */}
        <Section title="Abilities" defaultOpen>
          <div style={{ display: "grid", gap: 10 }}>
            {selected.Ability1 && (
              <div>
                <div style={{ fontWeight: 800, marginBottom: 6, opacity: 0.75, fontSize: 12 }}>
                  Ability 1
                </div>
                <AbilityCard internal={selected.Ability1} />
              </div>
            )}
            {selected.Ability2 && (
              <div>
                <div style={{ fontWeight: 800, marginBottom: 6, opacity: 0.75, fontSize: 12 }}>
                  Ability 2
                </div>
                <AbilityCard internal={selected.Ability2} />
              </div>
            )}
            {selected.HiddenAbility1 && (
              <div>
                <div style={{ fontWeight: 800, marginBottom: 6, opacity: 0.75, fontSize: 12 }}>
                  Hidden Ability
                </div>
                <AbilityCard internal={selected.HiddenAbility1} />
              </div>
            )}
          </div>
        </Section>

        {/* Moves Section */}
        <Section title="Moves" defaultOpen>
          {!learnset ? (
            <div style={{ opacity: 0.75, fontSize: 14 }}>No learnset found.</div>
          ) : (
            <LearnsetViewer
              learnset={learnset}
              movesByInternal={movesByInternal}
              defaultOpen={{ levelUp: true }}
            />
          )}
        </Section>

        {/* Evolution Section */}
        <Section title="Evolution" defaultOpen>
          <EvolutionLine 
            speciesList={speciesList} 
            internalName={selected.InternalName} 
          />
        </Section>

        {/* Pokedex Entry Section */}
        <Section title="Pokedex Entry" defaultOpen>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5 }}>
            {selected.PokedexEntry}
          </p>
        </Section>
      </div>
    </div>
  );
}