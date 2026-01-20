/**
 * Pokedex Filter Type Definitions
 * 
 * TypeScript types for Pokedex filtering and sorting state management.
 * Defines the complete filter criteria and control structure.
 * 
 * @module lib/types/pokedexFilters
 * 
 * ## Filter System
 * Two-stage filtering approach:
 * 
 * **Stage 1: Criteria Filters**
 * - Name search
 * - Type combinations
 * - Ability matching
 * - Move matching
 * - Rarity exclusions
 * 
 * **Stage 2: Result Processing**
 * - Sorting by stat or Dex number
 * - Sort direction (ascending/descending)
 * 
 * ## State Management
 * Uses individual state setters for each filter to enable
 * granular updates without re-rendering entire filter UI.
 */

/** Sorting criteria for Pokemon (DEX=Pokedex number, stats, or BST=Base Stat Total) */
export type SortBy = "DEX" | "HP" | "ATK" | "DEF" | "SPA" | "SPD" | "SPE" | "BST";

/** Sort direction: ascending or descending */
export type SortDir = "asc" | "desc";

/**
 * Complete state structure for Pokedex filtering and sorting
 * 
 * Manages all filter criteria with getter/setter pairs.
 * Designed for use with React state management (e.g., useState hooks).
 * 
 * ## Structure Pattern
 * Each filter follows the pattern:
 * - `filterName`: Current value
 * - `setFilterName`: Setter function
 * 
 * This enables direct binding to React state and clean component props.
 * 
 * @example
 * const [nameQuery, setNameQuery] = useState("");
 * const [sortBy, setSortBy] = useState<SortBy>("DEX");
 * // ... etc
 * 
 * const filterState: PokedexFiltersState = {
 *   nameQuery, setNameQuery,
 *   sortBy, setSortBy,
 *   // ... all other filters
 * };
 */
export type PokedexFiltersState = {
  // === Stage 1: Basic Filters ===
  /** Text query to search Pokemon by name */
  nameQuery: string;
  setNameQuery: (v: string) => void;

  /** Target to apply filters to: full pokedex or user's box */
  filterTarget: "pokedex" | "box";
  setFilterTarget: (t: "pokedex" | "box") => void;

  /** Filter by primary or secondary type (first type selector) */
  typeA: string;
  setTypeA: (v: string) => void;

  /** Filter by primary or secondary type (second type selector) */
  typeB: string;
  setTypeB: (v: string) => void;

  /** Text query to search Pokemon by ability name */
  abilityText: string;
  setAbilityText: (v: string) => void;

  /** Text query to search Pokemon by move name */
  moveText: string;
  setMoveText: (v: string) => void;

  // === Stage 2: Sorting and Advanced Filters ===
  /** Which stat or attribute to sort results by */
  sortBy: SortBy;
  setSortBy: (v: SortBy) => void;

  /** Direction to sort results */
  sortDir: SortDir;
  setSortDir: (v: SortDir) => void;

  /** Whether to exclude legendary Pokemon from results */
  excludeLegendary: boolean;
  setExcludeLegendary: (v: boolean) => void;

  /** Whether to exclude sub-legendary Pokemon from results */
  excludeSubLegendary: boolean;
  setExcludeSubLegendary: (v: boolean) => void;
};
