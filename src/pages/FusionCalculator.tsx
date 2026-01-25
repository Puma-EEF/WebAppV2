/**
 * Fusion Calculator Page Component
 * 
 * Interactive Pokemon fusion simulator with detailed stat calculations and previews.
 * Allows users to select two Pokemon and see both fusion combinations side-by-side.
 * 
 * @module pages/FusionCalculator
 * 
 * ## Features
 * - **Pokemon Selection:**
 *   - Filter Pokemon using Pokedex filter bar
 *   - Select head Pokemon (A)
 *   - Select body Pokemon (B)
 *   - Visual sprite previews
 * 
 * - **Fusion Results:**
 *   - Two fusion cards: A→B and B→A
 *   - Custom fusion sprites from sprite sheets
 *   - Calculated fusion stats using official formulas
 *   - Type combinations based on head/body
 * 
 * - **Detailed Information:**
 *   - Complete stat breakdown (HP, ATK, DEF, SPA, SPD, SPE, BST)
 *   - Type effectiveness (weaknesses/resistances)
 *   - Combined abilities from both parents
 *   - Merged learnset from both parents
 * 
 * ## Fusion Formulas
 * - Physical stats (ATK, DEF, SPE): Favor body Pokemon
 * - Special stats (HP, SPA, SPD): Favor head Pokemon
 * - Types: Primary from head, secondary from body
 * - Abilities: Union of all abilities
 * - Learnset: Union with earliest level for shared moves
 * 
 * @see fusion.ts - Core fusion calculation engine
 * @see SpriteTile.tsx - Sprite sheet rendering
 */
import { useState, useMemo } from "react";
import PokedexFilterBar from "../components/moves/UiComp/PokedexFilterBar";
import { createPokedexFilterEngine } from "../lib/pokedex/filterEngine";
import type { SortBy, SortDir } from "../lib/types/pokedexFilters";
import DexPanel from "../components/moves/UiComp/DexPanel";
import { FusionCard } from "../components/moves/UiComp/FusionBox";

import speciesRaw from "../data/species.json";
import movesRaw from "../data/moves.json";
import abilitiesRaw from "../data/abilities.json";
import learnsetsRaw from "../data/learnsets.json";

import type { Species } from "../lib/types/species";
import type { Move } from "../lib/types/moves";
import type { Ability } from "../lib/types/ability";
import type { Learnset } from "../lib/types/learnset";
import { getBaseIconUrl } from "../utils/sprites";
import LearnsetViewer from "../components/moves/LearnsetViewer";
import { normalizedLearnset } from "../components/moves/UiComp/FusionBox";
import React from "react";
import EvolutionLine from "../components/EvolutionLine";

const allSpecies = speciesRaw as Species[];
const allMoves = movesRaw as Move[];
const allAbilities = abilitiesRaw as Ability[];
const allLearnsets = learnsetsRaw as Learnset[];

const abilitiesList = abilitiesRaw as Ability[];


const abilitiesByInternal = new Map<string, Ability>(
  abilitiesList.map((a) => [a.InternalName, a])
);
/**
 * Component to display ability information in a card format
 * 
 * Shows ability details including:
 * - Display name and internal name
 * - Ability description
 * 
 * Handles edge cases:
 * - Null/undefined values (shows placeholder)
 * - Missing ability data (shows error message with internal name)
 * 
 * @param internal - The internal name of the ability to display
 */
function AbilityCard({ internal }: { internal: string | null | undefined }) {
  const a = internal ? (abilitiesByInternal.get(internal) ?? null) : null;
  if (!internal) {
    return null;
  }
  if (!a) {
    return (
      <div style={{ 
        border: "1px solid #ddd", 
        borderRadius: 10, 
        padding: 10,
        background: "white"
      }}>
        <div style={{ fontWeight: 800 }}>{internal}</div>
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>Ability not found</div>
      </div>
    );
  }

  return (
    <div style={{ 
      border: "1px solid #ddd", 
      borderRadius: 10, 
      padding: 10,
      background: "white"
    }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
        <div style={{ fontWeight: 800 }}>{a.Name}</div>
        <div style={{ fontSize: 12, opacity: 0.75 }}>{a.InternalName}</div>
      </div>
      {a.Description ? (
        <div style={{ marginTop: 6, fontSize: 13, opacity: 0.85 }}>{a.Description}</div>
      ) : null}
    </div>
  );
}





/**
 * Collapsible section component using HTML details/summary elements
 */
function Section({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details 
      open={defaultOpen} 
      style={{ 
        border: "1px solid #ddd", 
        borderRadius: 10, 
        padding: 10,
        background: "white"
      }}
    >
      <summary style={{ 
        cursor: "pointer", 
        fontWeight: 800, 
        listStyle: "none",
        userSelect: "none"
      }}>
        {title}
      </summary>
      <div style={{ marginTop: 10 }}>{children}</div>
    </details>
  );
}


export default function FusionCalculator() {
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
  const [pokemonA, setPokemonA] = useState<number | null>(null);
  const [pokemonB, setPokemonB] = useState<number | null>(null);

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

  // Find selected Pokemon species
  const speciesA = pokemonA ? allSpecies.find(s => s.ID === pokemonA) : null;
  const speciesB = pokemonB ? allSpecies.find(s => s.ID === pokemonB) : null;

  // Create moves lookup
  const movesByInternal = useMemo(() => {
    const map = new Map<string, Move>();
    allMoves.forEach(m => map.set(m.InternalName, m));
    return map;
  }, []);

  // Handle selection from DexPanel
  const handleSelectPokemon = (id: number) => {
    setSelectedId(id);
    // Add to Pokemon A if empty, otherwise Pokemon B
    if (!pokemonA) {
      setPokemonA(id);
    } else if (!pokemonB) {
      setPokemonB(id);
    }
  };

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
        currentPage="pokedex"
      />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <div style={{ flex: "0 0 300px", minWidth: 0, overflow: "hidden" }}>
          <DexPanel
            filtered={filteredPokemon}
            selectedId={selectedId}
            onSelectPokemon={handleSelectPokemon}
          />
        </div>

        <aside
          style={{
            flex: 1,
            minWidth: 0,
            overflowY: "auto",
            marginTop: 20,
            paddingLeft: 20,
            borderLeft: "1px solid #ddd",
          }}
        >
          <div style={{ padding: "16px", backgroundColor: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "8px" }}>
                <strong>A:</strong>
                {speciesA ? (
                  <>
                    <span>{speciesA.Name} (#{speciesA.ID})</span>
                    <button
                      onClick={() => setPokemonA(null)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        display: "flex",
                        alignItems: "center"
                      }}
                      title="Deselect Pokemon A"
                    >
                      <img src={getBaseIconUrl(speciesA.InternalName)} alt={speciesA.Name} width="32" height="32" />
                    </button>
                  </>
                ) : (
                  "Not selected"
                )}
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "8px" }}>
                <strong>B:</strong>
                {speciesB ? (
                  <>
                    <span>{speciesB.Name} (#{speciesB.ID})</span>
                    <button
                      onClick={() => setPokemonB(null)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        display: "flex",
                        alignItems: "center"
                      }}
                      title="Deselect Pokemon B"
                    >
                      <img src={getBaseIconUrl(speciesB.InternalName)} alt={speciesB.Name} width="32" height="32" />
                    </button>
                  </>
                ) : (
                  "Not selected"
                )}
              </div>
            </div>
          </div>

          
          {speciesA && speciesB ? (
            <div>
            <Section title="Fusion Results" defaultOpen>
            
              <div style={{ display: "flex", flexDirection: "row", gap: "16px" }}>
                <div style={{ flex: 1 }}>
                  <FusionCard title="Fusion A → B" head={speciesA} body={speciesB} />
                </div>
                <div style={{ flex: 1 }}>
                  <FusionCard title="Fusion B → A" head={speciesB} body={speciesA} />
                </div>
              </div>
             </Section>
            <Section title="Fused Learnset" defaultOpen>
              <LearnsetViewer
                learnset={normalizedLearnset}
                movesByInternal={movesByInternal}
                defaultOpen={{ levelUp: true }}
              />
            </Section>
            <Section title="Fused abilities" defaultOpen>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div><strong>Fused Abilities:</strong></div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <AbilityCard internal={speciesA.Ability1} />
                  <AbilityCard internal={speciesA.Ability2} />
                  <AbilityCard internal={speciesB.Ability1} />
                  <AbilityCard internal={speciesB.Ability2} />
                </div>
                <div><strong>Fused Hidden Abilities:</strong></div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <AbilityCard internal={speciesA.HiddenAbility1} />
                  <AbilityCard internal={speciesB.HiddenAbility1} />
                </div>
              </div>
            </Section>
            <Section title="Evolution Lines" defaultOpen>
              <EvolutionLine speciesList={allSpecies} internalName={speciesA.InternalName} />
              <EvolutionLine speciesList={allSpecies} internalName={speciesB.InternalName} />
            </Section>
          </div>
          ) : (
            <div style={{ padding: "20px", textAlign: "center", opacity: 0.5 }}>
              <p>Select two Pokemon to see fusion results</p>
            </div>
          )
          }
        </aside>
      </div>
    </div>
  );
}