/**
 * Pokedex Panel Component
 * 
 * Split-panel layout displaying filtered Pokemon list and selected Pokemon details.
 * Main container for Pokedex browsing experience.
 * 
 * @module components/UiComp/DexPanel
 * 
 * ## Layout
 * - **Left Panel (380px):** Scrollable list of filtered Pokemon with sprites and basic info
 * - **Right Panel (flex):** Detailed view of selected Pokemon
 * 
 * ## Features
 * - Interactive Pokemon selection with visual feedback
 * - Result count display
 * - Sprite preview in list
 * - Click to select and view details
 * - Optional "Add to Box" button integration
 * 
 * @example
 * <DexPanel 
 *   filtered={filteredPokemon}
 *   selectedId={selectedId}
 *   onSelectPokemon={setSelectedId}
 * >
 *   {selectedId && <BaseInfoBox selected={pokemon} />}
 * </DexPanel>
 */
import { useState } from "react";
import type { Species } from "../../../lib/types/species";

interface PokedexProps {
  /** Array of Pokemon to display after filtering */
  filtered: Species[];
  /** Optional callback when adding Pokemon to box storage */
  onAddToBox?: (speciesId: number) => void;
  /** Currently selected Pokemon ID */
  selectedId?: number | null;
  /** Callback when a Pokemon is selected */
  onSelectPokemon?: (speciesId: number) => void;
  /** Detail panel content (typically BaseInfoBox) */
  children?: React.ReactNode;
}

export default function DexPanel(props: PokedexProps) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const { filtered, selectedId, onSelectPokemon } = props;

  const handleSelect = (species: Species) => {
    const key = `${species.ID}`; // fixed: removed extra }
    setSelectedKey(key);
    onSelectPokemon?.(species.ID);
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", height: "100%" }}>
      {/* Left panel: Scrollable results list */}
      <aside style={{ borderRight: "1px solid #ddd", padding: 12, overflow: "auto" }}>
        <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 8 }}>
          Results: <b>{filtered.length}</b>
        </div>

        <div style={{ display: "grid", gap: 6 }}>
          {filtered.map((s) => {
            const key = `${s.ID}`;
            const selected = selectedKey === key;

            return (
              <div key={key} style={{ position: "relative" }}>
                {/* Pokemon selection button */}
                <button
                  type="button"
                  onClick={() => handleSelect(s)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: 10,
                    paddingRight: props.onAddToBox ? 52 : 10,
                    border: "1px solid #ddd",
                    borderRadius: 10,
                    background: selected ? "#f3f3f3" : "white",
                    cursor: "pointer",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ fontWeight: 800 }}>
                    #{s.ID} {s.Name}
                    {s.FormName ? ` (${s.FormName})` : ""}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.75 }}>
                    {s.Type1}
                    {s.Type2 ? ` / ${s.Type2}` : ""}
                  </div>
                </button>

                {/* Pokeball button - adds Pokemon to box when clicked */}
                {props.onAddToBox ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      props.onAddToBox?.(s.ID);
                    }}
                    title="Add to box"
                    aria-label="Add to box"
                    style={{
                      position: "absolute",
                      right: 10,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      border: "1px solid #ddd",
                      background: "white",
                      cursor: "pointer",
                      display: "grid",
                      placeItems: "center",
                      padding: 0,
                    }}
                  >
                    <img
                      src="/types/POKEBALL.png"
                      alt=""
                      style={{
                        width: 20,
                        height: 20,
                        imageRendering: "pixelated",
                        display: "block",
                      }}
                    />
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}