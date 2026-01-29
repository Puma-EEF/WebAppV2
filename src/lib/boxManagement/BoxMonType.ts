// BoxMonType.ts
//
// Core types used to represent mons stored inside boxes. These types are
// intentionally small and serializable so they can be saved to localStorage.

export type BoxKind = "BASE" | "FUSION";
export type RarityTier = "LEGENDARY" | "SUB_LEGENDARY" | "NORMAL";
export type NatureId =
  | "HARDY" | "LONELY" | "BRAVE" | "ADAMANT" | "NAUGHTY"
  | "BOLD" | "DOCILE" | "RELAXED" | "IMPISH" | "LAX"
  | "TIMID" | "HASTY" | "SERIOUS" | "JOLLY" | "NAIVE"
  | "MODEST" | "MILD" | "QUIET" | "BASHFUL" | "RASH"
  | "CALM" | "GENTLE" | "SASSY" | "CAREFUL" | "QUIRKY";

export type IVs = {
  hp: number;
  atk: number;
  def: number;
  spa: number;
  spd: number;
  spe: number;
};

export const DEFAULT_NATURE: NatureId = "HARDY";
export const DEFAULT_IVS: IVs = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
export type Moveset = [string | null, string | null, string | null, string | null];
export const UNDEFINED_ABILITY = "UNDEFINED" as const;

// BaseBoxMon represents a non-fused single species stored in a box.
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

// FusionBoxMon represents a fused mon composed of two dex entries.
export type FusionBoxMon = {
  monId: string;
  kind: "FUSION";
  headDexId: number;
  bodyDexId: number;
  rarityTier: RarityTier;
  abilityId: string;
  moveset: Moveset;
  nature: NatureId;
  ivs: IVs;
};

export type BoxMon = BaseBoxMon | FusionBoxMon;
