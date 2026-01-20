/**
 * Pokedex Page Component
 * 
 * Main Pokedex interface with advanced filtering, sorting, and detailed Pokemon views.
 * Provides comprehensive Pokemon browsing experience with real-time filtering.
 * 
 * @module pages/Pokedex
 * 
 * ## Features
 * - **Multi-criteria Filtering:**
 *   - Name search (partial matching)
 *   - Type combination filtering
 *   - Ability and move search
 *   - Legendary/sub-legendary exclusion
 * 
 * - **Flexible Sorting:**
 *   - By Dex number, stats (HP/ATK/DEF/SPA/SPD/SPE), or BST
 *   - Ascending or descending order
 * 
 * - **Detailed Views:**
 *   - Complete stat breakdown
 *   - Full learnset with all learning methods
 *   - Evolution chains
 *   - Ability descriptions
 * 
 * ## Data Sources
 * Loads all game data from JSON files:
 * - 501+ Pokemon species
 * - 800+ moves
 * - 200+ abilities  
 * - Complete learnset data
 * 
 * ## Performance
 * - Filter engine created once with useMemo
 * - Filtered results memoized and only recalculate when filters change
 * - Efficient O(1) lookups for moves and abilities
 */
import { useState, useMemo } from "react";
import PokedexFilterBar from "../components/moves/UiComp/PokedexFilterBar";
import { createPokedexFilterEngine } from "../lib/pokedex/filterEngine";
import type { SortBy, SortDir } from "../lib/types/pokedexFilters";
import DexPanel from "../components/moves/UiComp/DexPanel";

import speciesRaw from "../data/species.json";
import movesRaw from "../data/moves.json";
import abilitiesRaw from "../data/abilities.json";
import learnsetsRaw from "../data/learnsets.json";

import type { Species } from "../lib/types/species";
import type { Move } from "../lib/types/moves";
import type { Ability } from "../lib/types/ability";
import type { Learnset } from "../lib/types/learnset";
import BaseInfoBox from "../components/moves/UiComp/BaseInfoBox";

const allSpecies = speciesRaw as Species[];
const allMoves = movesRaw as Move[];
const allAbilities = abilitiesRaw as Ability[];
const allLearnsets = learnsetsRaw as Learnset[];

export default function PokedexPage() {
  // Filter state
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

  // Create filter engine once
  const filterEngine = useMemo(
    () =>
      createPokedexFilterEngine({
        moves: allMoves,
        abilities: allAbilities,
        learnsets: allLearnsets,
      }),
    []
  );

  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Apply filters
  const filteredPokemon = useMemo(
    () =>
      filterEngine.apply(allSpecies, {
        nameQuery,
        typeA,
        typeB,
        abilityText,
        moveText,
        sortBy,
        sortDir,
        excludeLegendary,
        excludeSubLegendary,
      }),
    [
      filterEngine,
      nameQuery,
      typeA,
      typeB,
      abilityText,
      moveText,
      sortBy,
      sortDir,
      excludeLegendary,
      excludeSubLegendary,
    ]
  );

  const selectedPokemon = useMemo(() => {
    if (selectedId == null) return null;
    return allSpecies.find((s) => s.ID === selectedId) ?? null;
  }, [selectedId]);

  return (
    <div>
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
        currentPage="pokedex"
      />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
          <DexPanel
            filtered={filteredPokemon}
            selectedId={selectedId}
            onSelectPokemon={setSelectedId}
          />
        </div>

        <aside
          style={{
            flex: "0 1 800px",
            minWidth: 0,
            overflowY: "auto",
            marginTop: 20,
            borderLeft: "1px solid #ddd",
          }}
        >
          {selectedPokemon ? (
            <BaseInfoBox
              selected={selectedPokemon}
              learnsets={allLearnsets}
              moves={allMoves}
              speciesList={allSpecies}
            />
          ) : null}
        </aside>
      </div>
    </div>
  );
}