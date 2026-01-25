/**
 * Fusion Card Component
 * 
 * Displays a single fusion combination with:
 * - Sprite preview
 * - Type combination
 * - Base stat breakdown
 * - Complete learnset organized by method
 * 
 * @module components/moves/UiComp/FusionBox
 */

import { useMemo } from "react";
import type { Species } from "../../../lib/types/species";
import type { Learnset } from "../../../lib/types/learnset";
import type { Move } from "../../../lib/types/moves";
import { fusePokemon, fuseLearnsetByInternalName } from "../../../lib/fusion";
import SpriteTile from "../../SpriteTile";
import LearnsetViewer from "../LearnsetViewer";

import learnsetsRaw from "../../../data/learnsets.json";
import movesRaw from "../../../data/moves.json";
import { TypeWeaknessesUi } from "../../../lib/pokedex/typeWeaknessesUi";

const learnsetsList = learnsetsRaw as Learnset[];
const learnsetsByInternal = new Map<string, Learnset>(
  learnsetsList.map((l) => [l.InternalName, l])
);
const movesList = movesRaw as Move[];
const movesByInternal = new Map<string, Move>(
  movesList.map((m) => [m.InternalName, m])
);

export let normalizedLearnset: Learnset;

interface FusionCardProps {
  title: string;
  head: Species;
  body: Species;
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

/**
 * Fusion Result Card Component
 * 
 * @param title - Display title for the fusion (e.g., "Fusion A → B")
 * @param head - Head Pokemon (provides primary type and special stats)
 * @param body - Body Pokemon (provides physical stats and secondary type)
 */
export function FusionCard({ title, head, body }: FusionCardProps) {
  const result = useMemo(() => fusePokemon(head, body), [head, body]);
  
  normalizedLearnset = useMemo(() => {
  const result = fuseLearnsetByInternalName(head.InternalName, body.InternalName, learnsetsByInternal);
  console.log('Head:', head.InternalName, 'Body:', body.InternalName);
  console.log('Fused learnset:', result);
  return {
    InternalName: `${head.InternalName}_${body.InternalName}`,
    LevelUp: result.levelUp.map((m: any) => `${m.level}:${m.move}`).join('|'),
    TMMoves: result.tm.join('|'),
    HMMoves: result.hm.join('|'),
    TutorMoves: result.tutor.join('|'),
    EggMoves: result.egg.join('|'),
  } as Learnset;
}, [head.InternalName, body.InternalName]);

  return (
    <div style={{ padding: "0 20px" }}>
      <h2 style={{ marginTop: 8, marginBottom: 14, fontSize: 20 }}>{title}</h2>

      {/* Header Section */}
      <div style={{ 
        display: "flex", 
        gap: 12, 
        alignItems: "center",
        marginBottom: 14
      }}>
        <SpriteTile
          headId={result.head.ID}
          bodyId={result.body.ID}
          title={`${result.head.Name} / ${result.body.Name}`}
        />

        <div>
          <div style={{ fontWeight: 800 }}>
            {result.head.Name} (Head) + {result.body.Name} (Body)
          </div>
          <div style={{ fontSize: 14, opacity: 0.75, marginTop: 4 }}>
            Types: {result.types.type1}
            {result.types.type2 ? ` / ${result.types.type2}` : ""}
          </div>
          <div style={{ fontSize: 14, opacity: 0.75 }}>BST: {result.bst}</div>
        </div>
      </div>

      {/* Content Sections */}
      <div style={{ display: "grid", gap: 10, paddingBottom: 20 }}>
        <Section title="Fused Stats" defaultOpen>
          <div style={{ display: "grid", gap: 4 }}>
            <div>HP: {result.stats.hp}</div>
            <div>Atk: {result.stats.atk}</div>
            <div>Def: {result.stats.def}</div>
            <div>SpA: {result.stats.spa}</div>
            <div>SpD: {result.stats.spd}</div>
            <div>Spe: {result.stats.spe}</div>
            <div style={{ fontWeight: 800, marginTop: 4 }}>Total: {result.bst}</div>
          </div>
        </Section>
        
        <Section title="Type Weaknesses" defaultOpen>
          <TypeWeaknessesUi species={result} />
        </Section>
      </div>
    </div>
  );
}