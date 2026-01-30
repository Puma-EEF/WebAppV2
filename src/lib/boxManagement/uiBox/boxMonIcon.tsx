/**
 * Box Mon Icon Component
 * \n * Presentational component for rendering a Pokemon icon in box grid views.
 * Displays sprite, name, type badges, and filter state with visual feedback.
 * 
 * @module lib/boxManagement/uiBox/boxMonIcon
 * 
 * ## Visual Elements
 * - Pokemon name (text label)
 * - Icon sprite (from InternalName)
 * - Type badges (up to 2 types shown)
 * - Filter state (dimmed/grayed when filtered out)
 * 
 * ## Filter Feedback
 * When a Pokemon doesn't match active filters:
 * - Opacity reduced to 30%
 * - Grayscale filter applied
 * - Still visible but clearly inactive
 * 
 * This helps users see their full collection while understanding
 * which Pokemon match current filter criteria.
 * 
 * @example
 * <BoxMonIcon
 *   mon={boxMon}
 *   species={bulbasaur}
 *   types={["GRASS", "POISON"]}
 *   matchesFilter={true}
 *   size={48}
 *   onClick={() => selectPokemon(mon.monId)}
 * />
 */

import { getBaseIconUrl, getSmallTypeIconUrl } from "../../../utils/sprites";
import type { BoxMon } from "../BoxMonType";

/**
 * Component props for BoxMonIcon
 */
type Props = {
    /** The BoxMon instance to render */
    mon: BoxMon;
    /** Species data containing display name and internal name */
    species: { InternalName: string; Name: string };
    /** Optional array of type strings (null/undefined values filtered out) */
    types?: Array<string | null | undefined>;
    /** Whether this Pokemon matches current filter criteria */
    matchesFilter: boolean;
    /** Icon size in pixels (default: 40) */
    size?: number;
    /** Optional click handler for selection */
    onClick?: () => void;
};

/**
 * Box Mon Icon - Grid Cell Component
 * 
 * Renders a single Pokemon as a compact icon for box grid display.
 * Handles filter state visually with opacity and grayscale effects.
 */
export function BoxBaseMonIcon({ mon, species, types = [], matchesFilter, size = 40, onClick }: Props) {
    // Normalize types: remove null/undefined/empty strings and cap to 2 types max
  const normTypes = types
    .filter((t): t is string => typeof t === "string" && t.trim().length > 0)
    .slice(0, 2);

    return (
        <div
            onClick={onClick}
            title={species.Name}
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "4px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                cursor: onClick ? "pointer" : "default",
                backgroundColor: "#f9f9f9",
                opacity: matchesFilter ? 1 : 0.3,
                filter: matchesFilter ? "none" : "grayscale(100%)",
            }}
        >
            <span style={{ fontSize: "10px", textAlign: "center" }}>{species.Name}</span>
            <img
                src={getBaseIconUrl(species.InternalName)}
                alt={species.Name}
                style={{ width: `${size}px`, height: `${size}px` }}
            />
            {normTypes.length > 0 && (
        <div style={{ display: "flex", gap: 2, marginTop: 2 }}>
          {normTypes.map((t) => (
            <img
              key={t}
              src={getSmallTypeIconUrl(t)}
              alt={t}
              title={t}
              style={{ width: 14, height: 14 }}
              draggable={false}
            />
          ))}
        </div>
      )}
        </div>
    );
}





