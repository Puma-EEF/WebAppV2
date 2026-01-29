/**
 * Box Monster Type Definitions
 * 
 * Core types for Pokemon stored in the box system.
 * All types are intentionally small and JSON-serializable for localStorage persistence.
 * 
 * @module lib/boxManagement/BoxMonType
 * 
 * ## Box System Architecture
 * The box system supports two kinds of Pokemon:
 * - **BaseBoxMon:** Single, non-fused Pokemon
 * - **FusionBoxMon:** Fused Pokemon combining two species
 * 
 * ## Storage Design
 * Types are designed for efficient serialization:
 * - IDs instead of full objects (lightweight references)
 * - Fixed-size arrays where possible (moveset always length 4)
 * - String enums for readability in saved data
 * - No computed properties (calculated on-the-fly when needed)
 * 
 * ## Individual Values (IVs)
 * IVs range from 0-31 for each stat, affecting final calculated stats.
 * Higher IVs result in higher stats at a given level.
 * 
 * ## Nature System
 * Natures provide a 10% boost to one stat and 10% penalty to another.
 * Neutral natures (Hardy, Docile, etc.) have no stat modifiers.
 */

/** Pokemon storage type discriminator - determines which box mon structure to use */
export type BoxKind = "BASE" | "FUSION";

/** Rarity classification for filtering and organization */
export type RarityTier = "LEGENDARY" | "SUB_LEGENDARY" | "NORMAL";
export type NatureId =
  | "HARDY" | "LONELY" | "BRAVE" | "ADAMANT" | "NAUGHTY"
  | "BOLD" | "DOCILE" | "RELAXED" | "IMPISH" | "LAX"
  | "TIMID" | "HASTY" | "SERIOUS" | "JOLLY" | "NAIVE"
  | "MODEST" | "MILD" | "QUIET" | "BASHFUL" | "RASH"
  | "CALM" | "GENTLE" | "SASSY" | "CAREFUL" | "QUIRKY";

/**
 * Individual Values (IVs) for all six stats
 * 
 * IVs are hidden values from 0-31 that affect a Pokemon's final stats.
 * Higher IVs result in higher calculated stats at any given level.
 * 
 * In competitive play, perfect IVs (31 in all stats) are typically desired,
 * though some builds may intentionally use 0 IV in specific stats.
 */
export type IVs = {
  /** HP Individual Value (0-31) */
  hp: number;
  /** Attack Individual Value (0-31) */
  atk: number;
  /** Defense Individual Value (0-31) */
  def: number;
  /** Special Attack Individual Value (0-31) */
  spa: number;
  /** Special Defense Individual Value (0-31) */
  spd: number;
  /** Speed Individual Value (0-31) */
  spe: number;
};

/** Default nature for newly created Pokemon (Hardy is neutral with no stat modifiers) */
export const DEFAULT_NATURE: NatureId = "HARDY";

/** Default IVs for newly created Pokemon (all zeros - minimum possible values) */
export const DEFAULT_IVs: IVs = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };

/**
 * Pokemon moveset with exactly 4 move slots
 * 
 * Each slot can contain:
 * - string: Internal move name (e.g., "TACKLE", "FLAMETHROWER")
 * - null: Empty slot
 * 
 * The fixed length of 4 matches the Pokemon games' standard moveset size.
 */
export type Moveset = [string | null, string | null, string | null, string | null];

/** Sentinel value indicating ability has not been chosen yet */
export const UNDEFINED_ABILITY = "UNDEFINED" as const;

/**
 * BaseBoxMon - Single Species Pokemon
 * 
 * Represents a standard, non-fused Pokemon stored in a box.
 * References a single Pokedex entry by ID.
 */
export type BaseBoxMon = {
  monId: string;
  kind: "BASE";
  dexId: number;
  rarityTier: RarityTier;
  abilityId: string;     // "UNDEFINED" if not chosen
  moveset: Moveset;      // always 4
  nature: NatureId;
  ivs: IVs;
};

/**
 * FusionBoxMon - Fused Pokemon
 * 
 * Represents a fusion of two Pokemon species.
 * References two Pokedex entries (head and body) that are combined
 * using fusion formulas to calculate stats and abilities.
 */
export type FusionBoxMon = {
  /** Unique identifier for this specific Pokemon instance */
  monId: string;
  /** Discriminator indicating this is a fusion Pokemon */
  kind: "FUSION";
  /** Pokedex number of head Pokemon (contributes primary type, special stats) */
  headDexId: number;
  /** Pokedex number of body Pokemon (contributes physical stats, secondary type) */
  bodyDexId: number;
  /** Rarity classification (typically highest rarity of either parent) */
  rarityTier: RarityTier;
  /** Internal ability name chosen from combined ability pool */
  abilityId: string;
  /** Four move slots from merged learnset */
  moveset: Moveset;
  /** Nature affecting stat modifiers */
  nature: NatureId;
  /** Individual Values for each stat (applied to fusion's base stats) */
  ivs: IVs;
};

export type BoxMon = BaseBoxMon | FusionBoxMon;
