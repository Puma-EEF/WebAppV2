/**
 * Box Storage Type Definitions
 * 
 * TypeScript types for Pokemon box storage system.
 * Supports storing both base Pokemon and fusions with customization options.
 * 
 * @module lib/types/box
 * 
 * ## Box System
 * The box storage allows users to save Pokemon with custom properties:
 * - Nature (affects stat growth)
 * - IVs (Individual Values for each stat)
 * - Chosen ability (from available options)
 * - Custom moveset (up to 4 moves)
 * 
 * ## Base vs Fusion
 * - **BASE:** Single Pokemon (requires dexId)
 * - **FUSION:** Combined Pokemon (requires headDexId + bodyDexId)
 * 
 * ## Rarity Tiers
 * Used for filtering and sorting:
 * - LEGENDARY: Unique powerful Pokemon
 * - SUB_LEGENDARY: Powerful but not unique
 * - NORMAL: Regular Pokemon
 * 
 * ## Natures
 * 25 natures affecting stat growth:
 * - Neutral natures (e.g., HARDY, DOCILE): No stat changes
 * - Beneficial natures (e.g., ADAMANT, MODEST): +10% one stat, -10% another
 * 
 * @see effectiveStats.ts - For stat calculations with IVs and natures
 */

/** Pokemon type: base species or fusion */
export type BoxKind = "BASE" | "FUSION";

/** Rarity classification for filtering */
export type RarityTier = "LEGENDARY" | "SUB_LEGENDARY" | "NORMAL";

/**
 * Nature IDs - All 25 Pokemon natures
 * 
 * Neutral natures (5): HARDY, DOCILE, SERIOUS, BASHFUL, QUIRKY
 * Stat-modifying natures (20): Each boosts one stat and lowers another
 */
export type NatureId =
  | "HARDY" | "LONELY" | "BRAVE" | "ADAMANT" | "NAUGHTY"
  | "BOLD" | "DOCILE" | "RELAXED" | "IMPISH" | "LAX"
  | "TIMID" | "HASTY" | "SERIOUS" | "JOLLY" | "NAIVE"
  | "MODEST" | "MILD" | "QUIET" | "BASHFUL" | "RASH"
  | "CALM" | "GENTLE" | "SASSY" | "CAREFUL" | "QUIRKY";

/**
 * Individual Values (IVs) for all stats
 * 
 * IVs range from 0-31 and add to calculated stats.
 * Higher IVs result in higher final stats at a given level.
 */
export type IVs = {
  hp: number;
  atk: number;
  def: number;
  spa: number;
  spd: number;
  spe: number;
};

/** Default nature (neutral - no stat modifiers) */
export const DEFAULT_NATURE: NatureId = "HARDY";

/** Default IVs (all zeros - minimum values) */
export const DEFAULT_IVS: IVs = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };

/**
 * Stored Pokemon data (discriminated union)
 * 
 * Uses discriminated union pattern with `kind` field to distinguish
 * between base Pokemon and fusions. TypeScript can narrow the type
 * based on the `kind` field.
 * 
 * @example
 * // Base Pokemon
 * const bulbasaur: BoxMon = {
 *   boxId: "uuid-123",
 *   kind: "BASE",
 *   dexId: 1,
 *   rarityTier: "NORMAL",
 *   abilityId: "OVERGROW",
 *   nature: "ADAMANT",
 *   ivs: DEFAULT_IVS
 * };
 * 
 * // Fusion Pokemon
 * const bulbamander: BoxMon = {
 *   boxId: "uuid-456",
 *   kind: "FUSION",
 *   headDexId: 1,
 *   bodyDexId: 4,
 *   rarityTier: "NORMAL",
 *   abilityId: "OVERGROW",
 *   nature: "MODEST",
 *   ivs: { hp: 31, atk: 0, def: 31, spa: 31, spd: 31, spe: 31 }
 * };
 */
export type BoxMon =
  | {
      boxId: string;
      kind: "BASE";
      dexId: number;
      rarityTier: RarityTier;
      abilityId: string; // "UNDEFINED" if not chosen
      moveset?: string[]; // up to 4 internal move IDs
      nature: NatureId;
      ivs: IVs;
    }
  | {
      boxId: string;
      kind: "FUSION";
      headDexId: number;
      bodyDexId: number;
      rarityTier: RarityTier;
      abilityId: string;
      moveset?: string[];
      nature: NatureId;
      ivs: IVs;
    };

/**
 * Placeholder ability ID for Pokemon without a selected ability
 * Used when ability hasn't been chosen yet or is invalid
 */
export const UNDEFINED_ABILITY = "UNDEFINED" as const;
