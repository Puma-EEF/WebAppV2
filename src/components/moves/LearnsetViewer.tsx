/**
 * Learnset Viewer Component
 * 
 * Comprehensive display of all moves a Pokemon can learn, organized by learning method.
 * Provides collapsible sections for each category with move details on hover.
 * 
 * @module components/moves/LearnsetViewer
 * 
 * ## Learning Methods
 * - **Level-up:** Moves learned by leveling (shows level requirement)
 * - **TM:** Technical Machine moves
 * - **HM:** Hidden Machine moves  
 * - **Tutor:** Move Tutor exclusive moves
 * - **Egg:** Egg moves (breeding only)
 * 
 * ## Features
 * - Collapsible sections for each learning method
 * - Shows move count per category
 * - Total unique moves count
 * - Interactive move rows with hover details
 * - Level requirements for level-up moves
 * - Configurable default open/closed sections
 * 
 * @example
 * <LearnsetViewer 
 *   learnset={bulbasaurLearnset}
 *   movesByInternal={moveLookup}
 *   defaultOpen={{ levelUp: true }}
 *   showUniqueCount
 * />
 */
import type { Move } from "../../lib/types/moves";
import MoveRowHover from "./MoveRowHover";
import type { Learnset } from "../../lib/types/learnset";

/**
 * Normalized learnset structure containing all move learning methods
 * This is the processed/transformed version of raw Learnset data
 */
type NormalizedLearnset = {
  /** Level-up moves with level requirements */
  levelUp: Array<{ level: number; move: string }>;
  /** TM moves (internal names) */
  tm: string[];
  /** HM moves (internal names) */
  hm: string[];
  /** Move Tutor moves (internal names) */
  tutor: string[];
  /** Egg moves (internal names) */
  egg: string[];
  /** All unique moves combined (deduplicated) */
  allMoves: string[];
};

/**
 * Split pipe-delimited string into array of trimmed strings
 */
function splitList(s: string): string[] {
  if (!s) return [];
  return s.split("|").map((x) => x.trim()).filter(Boolean);
}

/**
 * Parse level-up learnset string into structured array
 * 
 * @param s - Format: "level:MOVE|level:MOVE|..."
 * @returns Array of {level, move} objects
 */
function parseLevelUp(s: string): Array<{ level: number; move: string }> {
  if (!s) return [];
  return s
    .split("|")
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [lvlRaw, moveRaw] = chunk.split(":");
      const level = Number.parseInt((lvlRaw ?? "").trim(), 10);
      const move = (moveRaw ?? "").trim();
      if (!Number.isFinite(level) || !move) return null;
      return { level, move };
    })
    .filter((x): x is { level: number; move: string } => x !== null)
    .sort((a, b) => a.level - b.level);
}

function normalizeLearnset(ls: Learnset): NormalizedLearnset {
  const levelUp = parseLevelUp(ls.LevelUp);
  const tm = splitList(ls.TMMoves);
  const hm = splitList(ls.HMMoves);
  const tutor = splitList(ls.TutorMoves);
  const egg = splitList(ls.EggMoves);

  const allMoves = Array.from(
    new Set<string>([
      ...levelUp.map((x) => x.move),
      ...tm,
      ...hm,
      ...tutor,
      ...egg,
    ])
  );

  return { levelUp, tm, hm, tutor, egg, allMoves };
}

/**
 * Props for LearnsetViewer component
 */
type Props = {
  /** Pokemon's learnset data */
  learnset: Learnset;
  /** Lookup map for move details by internal name */
  movesByInternal: Map<string, Move>;
  /** Which sections are expanded by default */
  defaultOpen?: Partial<Record<"levelUp" | "tm" | "hm" | "tutor" | "egg", boolean>>;
  /** Display total unique moves count */
  showUniqueCount?: boolean;
  /** Optional title for the learnset section */
  title?: string;
};

/**
 * Collapsible section component for move categories
 * Displays section title with move count and expandable content
 */
function Section({
  label,
  count,
  defaultOpen,
  children,
}: {
  /** Section title (e.g., "Level-up Moves") */
  label: string;
  /** Number of moves in this category */
  count: number;
  /** Whether section is expanded by default */
  defaultOpen: boolean;
  /** Move list content */
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} style={{ marginTop: 10 }}>
      <summary style={{ 
        cursor: "pointer", 
        fontWeight: 800,
        userSelect: "none"
      }}>
        {label} ({count})
      </summary>
      <div style={{ marginTop: 8 }}>{children}</div>
    </details>
  );
}

/**
 * Displays a Pokemon's complete learnset organized by learning method
 * 
 * Shows all moves in collapsible sections:
 * - Level-up moves (sorted by level, then alphabetically)
 * - TM moves
 * - HM moves
 * - Move Tutor moves
 * - Egg moves
 * 
 * Each move row shows detailed information on hover including:
 * - Type, category, power, accuracy, PP
 * - Effect description
 */
export default function LearnsetViewer({
  learnset,
  movesByInternal,
  defaultOpen,
  showUniqueCount = true,
  title,
}: Props) {
  const ls = normalizeLearnset(learnset);
  // Determine which sections should be expanded on initial render
  // Level-up is open by default, others are collapsed
  const open = {
    levelUp: defaultOpen?.levelUp ?? true,
    tm: defaultOpen?.tm ?? false,
    hm: defaultOpen?.hm ?? false,
    tutor: defaultOpen?.tutor ?? false,
    egg: defaultOpen?.egg ?? false,
  };

  return (
    <div>
      {title && <div style={{ fontWeight: 800, marginBottom: 6 }}>{title}</div>}

      {showUniqueCount && (
        <div style={{ marginBottom: 8, opacity: 0.75, fontSize: 14 }}>
          Unique moves: <b>{ls.allMoves.length}</b>
        </div>
      )}

      {/* Level-up moves: Learned naturally as Pokemon gains levels */}
      <Section label="Level-up" count={ls.levelUp.length} defaultOpen={open.levelUp}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {ls.levelUp.map((m) => {
            const mv = movesByInternal.get(m.move);
            if (!mv) return null; // Skip if move data not found
            return (
              <MoveRowHover
                key={`${m.level}-${m.move}`}
                move={mv}
                prefix={`Lv ${m.level}:`}
                compact
              />
            );
          })}
        </div>
      </Section>

      {/* TM moves: Taught via Technical Machines */}
      <Section label="TM" count={ls.tm.length} defaultOpen={open.tm}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {ls.tm.map((internal) => {
            const mv = movesByInternal.get(internal);
            if (!mv) return null;
            return <MoveRowHover key={internal} move={mv} compact />;
          })}
        </div>
      </Section>

      {/* HM moves: Taught via Hidden Machines */}
      <Section label="HM" count={ls.hm.length} defaultOpen={open.hm}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {ls.hm.map((internal) => {
            const mv = movesByInternal.get(internal);
            if (!mv) return null;
            return <MoveRowHover key={internal} move={mv} compact />;
          })}
        </div>
      </Section>

      {/* Move Tutor moves: Taught by Move Tutors */}
      <Section label="Tutor" count={ls.tutor.length} defaultOpen={open.tutor}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {ls.tutor.map((internal) => {
            const mv = movesByInternal.get(internal);
            if (!mv) return null;
            return <MoveRowHover key={internal} move={mv} compact />;
          })}
        </div>
      </Section>

      {/* Egg moves: Inherited through breeding */}
      <Section label="Egg" count={ls.egg.length} defaultOpen={open.egg}>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {ls.egg.map((internal) => {
            const mv = movesByInternal.get(internal);
            if (!mv) return null;
            return <MoveRowHover key={internal} move={mv} compact />;
          })}
        </div>
      </Section>
    </div>
  );
}
