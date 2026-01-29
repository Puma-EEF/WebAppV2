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
 * Box Storage Page Component
 * 
 * Main interface for Pokemon box management with integrated Pokedex browsing.
 * Combines box storage with full filtering capabilities for easy Pokemon addition.
 * 
 * @module pages/BoxPage
 * 
 * ## Page Layout
 * **Two-column design:**
 * - **Left:** Filterable Pokedex panel with "Add to Box" buttons
 * - **Right:** Current box contents displayed as icons
 * 
 * ## User Flow
 * 1. User browses/filters Pokemon in left panel
 * 2. Clicks Pokeball button next to desired Pokemon
 * 3. Pokemon is added to active box
 * 4. Box icons update to show new Pokemon
 * 
 * ## State Management
 * - **Filter state:** Controlled by PokedexFilterBar
 * - **Box state:** Managed by useBoxes hook (auto-persisted)
 * - **Selection:** Tracks currently viewed Pokemon
 * 
 * ## Filter Integration
 * Supports two filter targets:
 * - **Pokedex:** Filter all 501+ Pokemon
 * - **Box:** Filter Pokemon already in the box
 * 
 * The filter target can be toggled in the FilterBar, allowing users to
 * search within their collection or browse the full Pokedex.
 * 
 * ## Auto-initialization
 * Creates a default box ("My Box") on first load if none exist.
 */
export default function BoxPage() {
  // === Filter State ===
  // All filter criteria controlled by PokedexFilterBar component
  // These values determine which Pokemon are shown in the DexPanel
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
  
  // === Box Management ===
  // Hook provides: boxes array, addMon/removeMon functions, createBox
  // All changes automatically persisted to localStorage
  const { boxes, addMon, createBox } = useBoxes();
  
  // === UI Selection State ===
  // Tracks which Pokemon is currently selected for detail view
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // === Initialization ===
  // Ensure at least one box exists on mount
  // Creates default "My Box" if user has no boxes yet
  useEffect(() => {
    if (boxes.length === 0) {
      createBox("My Box");
    }
  }, [boxes.length, createBox]);

  const activeBoxId = boxes[0]?.id;

  // === Filter Engine ===
  // Build filter engine once on mount with all game data
  // The engine provides optimized filtering with move/ability lookup indices
  const filterEngine = useMemo(
    () =>
      createPokedexFilterEngine({
        moves: allMoves,
        abilities: allAbilities,
        learnsets: allLearnsets,
      }),
    []
  );

  // === Add to Box Handler ===
  /**
   * Handle adding a Pokemon to the active box
   * 
   * Creates a BaseBoxMon with default values (Hardy nature, 0 IVs)
   * and adds it to the first box in the list.
   * 
   * @param speciesId - National Pokedex number of Pokemon to add
   */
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

  // === Derived State ===
  /**
   * Extract Species objects for Pokemon in the active box
   * 
   * Converts BoxMon storage format (just IDs) into full Species objects
   * for filtering. Only includes BASE mons (fusions skipped for now).
   */
  const boxSpecies = useMemo(() => {
    if (!boxes[0]) return [];
    return boxes[0].mons
      .filter((mon) => mon.kind === "BASE")
      .map((mon) => allSpecies.find((s) => s.ID === mon.dexId))
      .filter((s): s is Species => s !== undefined);
  }, [boxes]);

  /**
   * Apply active filters to get displayed Pokemon
   * 
   * Filters either full Pokedex or box contents based on filterTarget.
   * Re-runs whenever filter criteria or source data changes.
   */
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