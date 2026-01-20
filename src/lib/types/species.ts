/**
 * Represents a Pokemon species with all its base stats and characteristics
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
