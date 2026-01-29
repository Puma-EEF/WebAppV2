/**
 * UI: boxMonIcon
 *
 * Small presentational component for rendering a BoxMon's icon, name
 * and (optionally) small metadata such as type icons or rarity.
 *
 * This file currently contains documentation only; the component should
 * accept minimal props like `{ species, size, showTypes }` when implemented.
 *
 * Example props (suggested):
 * - `species`: Species object or minimal { InternalName, Name }
 * - `size`: number (px) for the icon
 * - `showTypes`: boolean to render small type badges
 */

import { getBaseIconUrl, getSmallTypeIconUrl } from "../../../utils/sprites";
import type { BoxMon } from "../BoxMonType";

type Props = {
    mon: BoxMon;
    species: { InternalName: string; Name: string };
    types?: Array<string | null | undefined>;
    matchesFilter: boolean;
    size?: number;
    onClick?: () => void;
};

/**
 * Presentational component rendering a BoxMon icon + name.
 * Kept intentionally small and dependency-free so it can be used
 * in lists without extra layout assumptions.
 */
export function BoxMonIcon({ mon, species, types = [], matchesFilter, size = 40, onClick }: Props) {
    // normalize types: remove null/undefined/empty and cap to 2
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





