import { useCallback, useEffect, useMemo, useState } from "react";
import { useBoxes } from "../lib/boxManagement/useBoxes";
import { createBaseBoxMon } from "../lib/boxManagement/transformer";

import PokedexFilterBar from "../components/moves/UiComp/PokedexFilterBar";
import DexPanel from "../components/moves/UiComp/DexPanel";

import { createPokedexFilterEngine } from "../lib/pokedex/filterEngine";
import type { SortBy, SortDir } from "../lib/types/pokedexFilters";
import type { Learnset } from "../lib/types/learnset";
import type { Species } from "../lib/types/species";
import type { Move } from "../lib/types/moves";
import type { Ability } from "../lib/types/ability";

import speciesRaw from "../data/species.json";
import movesRaw from "../data/moves.json";
import abilitiesRaw from "../data/abilities.json";
import learnsetsRaw from "../data/learnsets.json";

import { BoxBaseMonIcon } from "../lib/boxManagement/uiBox/boxMonIcon";
import { BoxSelectionUi } from "../lib/boxManagement/uiBox/boxSelectionUi";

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
 * Layout:
 * - Left: FilterBar + DexPanel (browse + add)
 * - Right: Active box contents (icons)
 */
export default function BoxPage() {
  // === Filter State ===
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
  const { boxes, addMon, createBox, deleteBox, renameBox } = useBoxes();

  // === Active Box Selection ===
  const [activeBoxId, setActiveBoxId] = useState<string | null>(null);

  useEffect(() => {
    // If no boxes exist, create the first one
    if (boxes.length === 0) {
      const id = createBox("My Box");
      if (typeof id === "string") setActiveBoxId(id);
      return;
    }

    // If activeBoxId is missing or points to a deleted box, fall back to first
    const stillExists = activeBoxId && boxes.some((b) => b.id === activeBoxId);
    if (!stillExists) {
      setActiveBoxId(boxes[0].id);
    }
  }, [boxes, activeBoxId, createBox]);

  const activeBox = boxes.find((b) => b.id === activeBoxId) ?? null;

  // === UI Selection State ===
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // === Lookup maps (avoid repeated .find) ===
  const speciesMap = useMemo(() => {
    const map: Record<number, Species> = {};
    for (const s of allSpecies) map[s.ID] = s;
    return map;
  }, []);

  // === Filter Engine ===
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
  const handleAddToBox = useCallback(
    (speciesId: number) => {
      if (!activeBox) return;

      // IMPORTANT: Use a valid RarityTier value ("NORMAL" | "SUB_LEGENDARY" | "LEGENDARY")
      const boxMon = createBaseBoxMon(speciesId, "NORMAL");
      addMon(activeBox.id, boxMon);
    },
    [activeBox, addMon]
  );

  // === Derived State: species inside active box (BASE only for now) ===
  const boxSpecies = useMemo(() => {
    if (!activeBox) return [];
    return activeBox.mons
      .filter((m) => m.kind === "BASE")
      .map((m) => speciesMap[m.dexId])
      .filter((s): s is Species => !!s);
  }, [activeBox, speciesMap]);

  // === Apply filters ===
  const filteredPokemon = useMemo(() => {
    const source = filterTarget === "box" ? boxSpecies : allSpecies;

    return filterEngine.apply(source, {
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
        {/* Left: Dex */}
        <div style={{ flex: "0 0 300px", minWidth: 0, overflow: "hidden" }}>
          <DexPanel
            filtered={filteredPokemon}
            selectedId={selectedId}
            onSelectPokemon={setSelectedId}
            onAddToBox={handleAddToBox}
          />
        </div>

        {/* Right: Box */}
        <aside
          style={{
            flex: "0 1 700px",
            minWidth: 20,
            overflowY: "auto",
            paddingLeft: 20,
            borderLeft: "1px solid #ddd",
          }}
        >
          
          {/* Box selector */}
          <BoxSelectionUi
            boxes={boxes}
            activeBoxId={activeBoxId}
            setActiveBoxId={setActiveBoxId}
            createBox={createBox}
            deleteBox={deleteBox}
            renameBox={renameBox}
          />

          {/* Active Box Contents */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
              gap: "8px",
              padding: "8px",
            }}
          >
            {(activeBox?.mons ?? []).map((mon) => {
              if (mon.kind === "BASE") {
                const species = speciesMap[mon.dexId];
                if (!species) return null;

                // If filterTarget === "box": dim icons that don't match filters
                const matchesFilter =
                  filterTarget === "pokedex" || filteredPokemon.some((s) => s.ID === species.ID);

                return (
                  <BoxBaseMonIcon
                    key={mon.monId}
                    mon={mon}
                    species={{ InternalName: species.InternalName, Name: species.Name }}
                    types={[species.Type1, species.Type2]}
                    matchesFilter={matchesFilter}
                    onClick={() => setSelectedId(species.ID)}
                  />
                );
              }

              // Fusion mons: skip for now (you can add a fusion icon later)
              return null;
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

