import type { Move } from "../../lib/types/moves";
import MoveRowHover from "./MoveRowHover";
import type { Learnset } from "../../lib/types/learnset";

/**
 * Normalized learnset structure containing all move learning methods
 * This is the processed/transformed version of raw Learnset data
 */
type NormalizedLearnset = {
  levelUp: Array<{ level: number; move: string }>;
  tm: string[];
  hm: string[];
  tutor: string[];
  egg: string[];
  allMoves: string[];
};

function splitList(s: string): string[] {
  if (!s) return [];
  return s.split("|").map((x) => x.trim()).filter(Boolean);
}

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
  learnset: Learnset;
  movesByInternal: Map<string, Move>; // Lookup map: InternalName -> Move details
  defaultOpen?: Partial<Record<"levelUp" | "tm" | "hm" | "tutor" | "egg", boolean>>; // Which sections are expanded by default
  showUniqueCount?: boolean; // Display total unique moves count
  title?: string; // Optional title for the learnset section
};

function Section({
  label,
  count,
  defaultOpen,
  children,
}: {
  label: string;
  count: number;
  defaultOpen: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} style={{ marginTop: 10 }}>
      <summary style={{ cursor: "pointer", fontWeight: 800 }}>
        {label} ({count})
      </summary>
      <div style={{ marginTop: 8 }}>{children}</div>
    </details>
  );
}

/**
 * Displays a Pokemon's complete learnset organized by learning method
 * Shows Level-up, TM, HM, Move Tutor, and Egg moves in collapsible sections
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
      {title && <div style={{ fontWeight: 900, marginBottom: 6 }}>{title}</div>}

      {showUniqueCount && (
        <div style={{ marginBottom: 8, opacity: 0.8 }}>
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
