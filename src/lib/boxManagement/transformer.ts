// transformer.ts
//
// Small helpers to construct `BoxMon` objects with sensible defaults.
// These functions are used when adding new mons to a box so callers do
// not need to provide every field manually.
import {
  BoxMon,
  IVs,
  NatureId,
  RarityTier,
  UNDEFINED_ABILITY,
  DEFAULT_IVS,
  DEFAULT_NATURE,
} from "./BoxMonType";

type Defaults = { nature: NatureId; ivs: IVs };

// Empty 4-slot moveset representation
const emptyMoveset = (): [null, null, null, null] => [null, null, null, null];

// Generate a stable ID for a mon. Prefer crypto.randomUUID when available.
export function newMonId() {
  return crypto?.randomUUID?.() ?? `mon_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

// Merge provided defaults with global defaults
const withDefaults = (defaults?: Partial<Defaults>): Defaults => ({
  nature: defaults?.nature ?? DEFAULT_NATURE,
  ivs: defaults?.ivs ?? DEFAULT_IVS,
});

// Create a minimal BaseBoxMon for a given dexId and rarity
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

// Create a minimal FusionBoxMon for a head/body dex pair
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
