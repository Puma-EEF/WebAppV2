/**
 * Box Mon Factory Functions
 * 
 * Helper functions to construct BoxMon objects with sensible defaults.
 * Simplifies adding Pokemon to boxes by auto-generating required fields.
 * 
 * @module lib/boxManagement/transformer
 * 
 * ## Purpose
 * Creating a BoxMon requires many fields (IVs, nature, moveset, etc.).
 * These factory functions provide sensible defaults so callers only need
 * to specify the essential information (species ID, rarity).
 * 
 * ## Default Values
 * - **Nature:** Hardy (neutral, no stat modifiers)
 * - **IVs:** All zeros (minimum possible)
 * - **Ability:** UNDEFINED (user must choose later)
 * - **Moveset:** Four empty slots
 * - **ID:** Auto-generated UUID or timestamp-based
 * 
 * Callers can override defaults by passing a `defaults` object.
 */
import {
  BoxMon,
  IVs,
  NatureId,
  RarityTier,
  UNDEFINED_ABILITY,
  DEFAULT_IVs,
  DEFAULT_NATURE,
} from "./BoxMonType";

/** Override defaults for newly created Pokemon */
type Defaults = { nature: NatureId; ivs: IVs };

/**
 * Create an empty 4-slot moveset
 * @returns Tuple of four null values representing empty move slots
 */
const emptyMoveset = (): [null, null, null, null] => [null, null, null, null];

/**
 * Generate a unique identifier for a Pokemon instance
 * 
 * Prefers crypto.randomUUID() for standards-compliant UUIDs.
 * Falls back to timestamp + random string if crypto API unavailable.
 * 
 * @returns Unique string ID for the Pokemon
 */
export function newMonId() {
  return crypto?.randomUUID?.() ?? `mon_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/**
 * Merge caller-provided defaults with global defaults
 * @param defaults - Optional overrides for nature and/or IVs
 * @returns Complete Defaults object with all required fields
 */
const withDefaults = (defaults?: Partial<Defaults>): Defaults => ({
  nature: defaults?.nature ?? DEFAULT_NATURE,
  ivs: defaults?.ivs ?? DEFAULT_IVs,
});

/**
 * Create a BaseBoxMon for a single species
 * 
 * Factory function for non-fused Pokemon. Generates a minimal Pokemon
 * with default stats that can be customized later.
 * 
 * @param dexId - National Pokedex number of the species
 * @param rarityTier - Rarity classification (for filtering/organization)
 * @param defaults - Optional overrides for nature and/or IVs
 * @returns Complete BaseBoxMon ready to add to a box
 * 
 * @example
 * const bulbasaur = createBaseBoxMon(1, "NORMAL");
 * const shinyCha rmander = createBaseBoxMon(4, "NORMAL", { ivs: perfectIVs });
 */
export function createBaseBoxMon(
  dexId: number,
  rarityTier: RarityTier,
  defaults?: Partial<Defaults>
): BoxMon {
  const d = withDefaults(defaults);
  return {
    monId: newMonId(),
    kind: "BASE",
    dexId,
    rarityTier,
    abilityId: UNDEFINED_ABILITY,
    moveset: emptyMoveset(),
    nature: d.nature,
    ivs: { ...d.ivs },
  };
}

/**
 * Create a FusionBoxMon for a Pokemon fusion
 * 
 * Factory function for fused Pokemon combining two species.
 * Generates a minimal fusion that can be customized later.
 * 
 * @param headDexId - Pokedex number of head Pokemon (primary type, special stats)
 * @param bodyDexId - Pokedex number of body Pokemon (physical stats, secondary type)
 * @param rarityTier - Rarity classification (typically highest of either parent)
 * @param defaults - Optional overrides for nature and/or IVs
 * @returns Complete FusionBoxMon ready to add to a box
 * 
 * @example
 * const bulbaChar = createFusionBoxMon(1, 4, "NORMAL");
 * const competitiveFusion = createFusionBoxMon(25, 6, "NORMAL", { 
 *   nature: "ADAMANT",
 *   ivs: { hp: 31, atk: 31, def: 31, spa: 0, spd: 31, spe: 31 }
 * });
 */
export function createFusionBoxMon(
  headDexId: number,
  bodyDexId: number,
  rarityTier: RarityTier,
  defaults?: Partial<Defaults>
): BoxMon {
  const d = withDefaults(defaults);
  return {
    monId: newMonId(),
    kind: "FUSION",
    headDexId,
    bodyDexId,
    rarityTier,
    abilityId: UNDEFINED_ABILITY,
    moveset: emptyMoveset(),
    nature: d.nature,
    ivs: { ...d.ivs },
  };
}
