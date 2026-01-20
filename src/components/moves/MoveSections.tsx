/**
 * Move List Section Component
 * 
 * Collapsible section displaying a categorized list of moves.
 * Used to organize moves by learning method (TM, HM, Tutor, Egg).
 * 
 * @module components/moves/MoveSections
 * 
 * ## Features
 * - Collapsible details/summary for better space management
 * - Shows move count in section header
 * - Compact move rows for efficient display
 * - Optional default open state
 * 
 * @example
 * <MoveList 
 *   title="TM Moves" 
 *   moves={tmMoves} 
 *   movesByInternal={moveLookup}
 *   defaultOpen
 * />
 */
import type { Move } from "../../lib/types/moves";
import MoveRowHover from "./MoveRowHover";

type MovesByInternal = Map<string, Move>;

export function MoveList({
  title,
  moves,
  movesByInternal,
  defaultOpen = false,
}: {
  /** Section title (e.g., "TM Moves", "Egg Moves") */
  title: string;
  /** Array of move internal names to display */
  moves: string[];
  /** Map for looking up move data by internal name */
  movesByInternal: MovesByInternal;
  /** Whether section is expanded by default */
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} style={{ marginTop: 10 }}>
      <summary style={{ cursor: "pointer", fontWeight: 800 }}>
        {title} ({moves.length})
      </summary>

      <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 2 }}>
        {moves.map((internal) => {
          const mv = movesByInternal.get(internal);
          if (!mv) return null;
          return <MoveRowHover key={internal} move={mv} compact />;
        })}
      </div>
    </details>
  );
}

export function LevelUpList({
  title,
  items,
  movesByInternal,
  defaultOpen = true,
}: {
  title: string;
  items: Array<{ level: number; move: string }>;
  movesByInternal: MovesByInternal;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} style={{ marginTop: 10 }}>
      <summary style={{ cursor: "pointer", fontWeight: 800 }}>
        {title} ({items.length})
      </summary>

      <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 2 }}>
        {items.map((m) => {
          const mv = movesByInternal.get(m.move);
          if (!mv) return null;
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
    </details>
  );
}
