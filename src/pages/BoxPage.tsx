import { useEffect, useMemo, useState, useCallback } from "react";
import { useBoxes } from "../lib/boxManagement/useBoxes";
import { createBaseBoxMon } from "../lib/boxManagement/transformer";
import PokedexFilterBar from "../components/moves/UiComp/PokedexFilterBar";
import { createPokedexFilterEngine } from "../lib/pokedex/filterEngine";
import type { SortBy, SortDir } from "../lib/types/pokedexFilters";
import DexPanel from "../components/moves/UiComp/DexPanel";
import { Learnset } from "../lib/types/learnset";
import { RarityTier } from "../lib/boxManagement/BoxMonType";

import { Species } from "../lib/types/species";
import { getBaseIconUrl } from "../utils/sprites";

import speciesRaw from "../data/species.json";
import movesRaw from "../data/moves.json";
import abilitiesRaw from "../data/abilities.json";
import learnsetsRaw from "../data/learnsets.json";
import type { Move } from "../lib/types/moves";
import type { Ability } from "../lib/types/ability";

import { BoxMonIcon } from "../lib/boxManagement/uiBox/boxMonIcon";

const allSpecies = speciesRaw as Species[];
const allMoves = movesRaw as Move[];
const allAbilities = abilitiesRaw as Ability[];
const allLearnsets = learnsetsRaw as Learnset[];

/**
 * BoxPage
 *
 * Displays the user's current box and a filtered Pokedex browser.
 * - Left: DexPanel with filtering controls (via `PokedexFilterBar`).
 * - Right: Active box contents rendered as icons.
 *
 * Uses `useBoxes` for persistent box state and `createPokedexFilterEngine`
 * to filter/paginate species lists.
 */
export default function BoxPage() {
  // Filter state (controlled by PokedexFilterBar)
  const [nameQuery, setNameQuery] = useState("");
  const [typeA, setTypeA] = useState("ANY");
  const [typeB, setTypeB] = useState("NONE");
  const [abilityText, setAbilityText] = useState("");
  const [moveText, setMoveText] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("DEX");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [excludeLegendary, setExcludeLegendary] = useState(false);
  const [excludeSubLegendary, setExcludeSubLegendary] = useState(false);
  const [filterTarget, setFilterTarget] = useState<"pokedex" | "box">("pokedex");
  // Box management hook: provides saved boxes and mutation helpers
  const { boxes, addMon, createBox } = useBoxes();
  // Currently selected Pokedex species ID in the DexPanel
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Ensure at least one box exists on mount - creates a default box if none
  useEffect(() => {
    if (boxes.length === 0) {
      createBox("My Box");
    }
  }, [boxes.length, createBox]);

  const activeBoxId = boxes[0]?.id;

  // Create the filter engine once. It uses moves/abilities/learnsets
  // data to support text and move-based filtering.
  const filterEngine = useMemo(
    () =>
      createPokedexFilterEngine({
        moves: allMoves,
        abilities: allAbilities,
        learnsets: allLearnsets,
      }),
    []
  );

  // Add a species to the active box. Uses `createBaseBoxMon` to create
  // a minimal BoxMon record and then calls `addMon` from `useBoxes`.
  const handleAddToBox = useCallback((speciesId: number) => {
    console.log('handleAddToBox called with:', speciesId, 'activeBoxId:', activeBoxId);
    if (!activeBoxId) {
      console.warn('No active box ID available');
      return;
    }
    const species = allSpecies.find(s => s.ID === speciesId);
    if (species) {
      const boxMon = createBaseBoxMon(speciesId, "COMMON" as RarityTier);
      addMon(activeBoxId, boxMon);
      console.log('Successfully added', species.Name, 'to box');
    }
  }, [activeBoxId, addMon]);

  // Debug: render-time info about handler availability
  console.log('BoxPage render - handleAddToBox:', typeof handleAddToBox, 'activeBoxId:', activeBoxId);

  // Build an array of `Species` objects that are present in the active box.
  // We only map BASE mons to their species entries; FUSION mons are skipped.
  const boxSpecies = useMemo(() => {
    if (!boxes[0]) return [];
    return boxes[0].mons
      .filter((mon) => mon.kind === "BASE")
      .map((mon) => allSpecies.find((s) => s.ID === mon.dexId))
      .filter((s): s is Species => s !== undefined);
  }, [boxes]);

  // Apply the active filters to either the full Pokedex or the box species
  // depending on `filterTarget`. The engine returns an array of Species.
  const filteredPokemon = useMemo(() => {
    const sourceSpecies = filterTarget === "box" ? boxSpecies : allSpecies;
    return filterEngine.apply(sourceSpecies, {
      nameQuery,
      typeA,
      typeB,
      abilityText,
      moveText,
      sortBy,
      sortDir,
      excludeLegendary,
      excludeSubLegendary,
    });
  }, [
    filterEngine,
    filterTarget,
    boxSpecies,
    nameQuery,
    typeA,
    typeB,
    abilityText,
    moveText,
    sortBy,
    sortDir,
    excludeLegendary,
    excludeSubLegendary,
  ]);
    
    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <PokedexFilterBar
            nameQuery={nameQuery}
            setNameQuery={setNameQuery}
            typeA={typeA}
            setTypeA={setTypeA}
            typeB={typeB}
            setTypeB={setTypeB}
            abilityText={abilityText}
            setAbilityText={setAbilityText}
            moveText={moveText}
            setMoveText={setMoveText}
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDir={sortDir}
            setSortDir={setSortDir}
            excludeLegendary={excludeLegendary}
            setExcludeLegendary={setExcludeLegendary}
            excludeSubLegendary={excludeSubLegendary}
            setExcludeSubLegendary={setExcludeSubLegendary}
            filterTarget={filterTarget}
            setFilterTarget={setFilterTarget}
            currentPage="box"
          />
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <div style={{ flex: "0 0 300px", minWidth: 0, overflow: "hidden" }}>
              <DexPanel
                filtered={filteredPokemon}
                selectedId={selectedId}
                onSelectPokemon={setSelectedId}
                onAddToBox={handleAddToBox}
              />
            </div>
    
            <aside
              style={{
                flex: "0 1 700px",
                minWidth: 20,
                overflowY: "auto",
                paddingLeft: 20,
                borderLeft: "1px solid #ddd",
              }}
            >
              <h2 style={{ marginTop: 0 }}>Box: {boxes[0]?.name || "No Box"}</h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
                  gap: "8px",
                  padding: "8px",
                }}
              >
                {boxes[0]?.mons.map((mon) => {
                  if (mon.kind === "BASE") {
                    const species = allSpecies.find((s) => s.ID === mon.dexId);
                    if (!species) return null;
                    
                    // Check if this mon matches the current filters
                    const matchesFilter = filterTarget === "pokedex" || 
                                         filteredPokemon.some((s) => s.ID === species.ID);
                    
                    return (
                      <BoxMonIcon
                        key={mon.monId}
                        mon={mon}
                        species={{ InternalName: species.InternalName, Name: species.Name }}
                        types={[species.Type1, species.Type2]}
                        matchesFilter={matchesFilter}
                        onClick={() => setSelectedId(species.ID)}
                      />
                    );
                  }
                  // Handle fusion mons - for now just skip them
                  return null;
                })}
              </div>
            </aside>
            </div>
        </div>
    );
}