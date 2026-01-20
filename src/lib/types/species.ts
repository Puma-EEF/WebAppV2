/**
 * Species Type Definitions
 * 
 * TypeScript type for Pokemon species data structure.
 * Represents the complete characteristics of a Pokemon including stats,
 * types, abilities, and Pokedex information.
 * 
 * @module lib/types/species
 * 
 * ## Data Source
 * Corresponds to species.json data file structure.
 * 
 * ## Usage
 * This type is used throughout the app for Pokemon data:
 * - Pokedex filtering and display
 * - Fusion calculations (provides base stats)
 * - Evolution chain lookups
 * - Type effectiveness calculations
 */

/**
 * Represents a Pokemon species with all its base stats and characteristics
 * 
 * Contains both game mechanics data (stats, types, abilities) and
 * presentation data (names, descriptions, categories).
 */
export type Species = {
  /** Unique National Pokedex number */
  ID: number;
  /** Internal name used in the game code */
  InternalName: string;
  /** Form variation number (0 for base form) */
  Name: string;
  /** Name of the specific form (e.g., "Alolan", "Mega"), null for base form */
  FormName: string | null;
  /** Pokemon category (e.g., "Seed Pokemon", "Flame Pokemon") */
  Category: string;
  /** Primary elemental type */
  Type1: string;
  /** Secondary elemental type, null if mono-type */
  Type2: string | null;

  /** Base Hit Points stat */
  BaseHP: number;
  /** Base Attack stat */
  BaseATK: number;
  /** Base Defense stat */
  BaseDEF: number;
  /** Base Special Attack stat */
  BaseSPA: number;
  /** Base Special Defense stat */
  BaseSPD: number;
  /** Base Speed stat */
  BaseSPE: number;
  /** Total of all base stats */
  BaseTS: number;

  /** First standard ability */
  Ability1: string;
  /** Second standard ability, null if only one */
  Ability2: string | null;
  /** First hidden ability, null if none */
  HiddenAbility1: string | null;

  /** Pokedex description text */
  PokedexEntry: string;
};
