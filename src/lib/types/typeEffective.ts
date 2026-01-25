/**
 * Type Effectiveness System
 * 
 * Pokemon type matchup chart and effectiveness calculations.
 * Handles single and dual-type interactions for damage calculations
 * and weakness/resistance analysis.
 * 
 * @module lib/types/typeEffective
 */

import type { Species } from "./species";

/** All Pokemon types */
export type PokemonType =
  | "NORMAL" | "FIRE" | "WATER" | "ELECTRIC" | "GRASS" | "ICE"
  | "FIGHTING" | "POISON" | "GROUND" | "FLYING" | "PSYCHIC" | "BUG"
  | "ROCK" | "GHOST" | "DRAGON" | "DARK" | "STEEL" | "FAIRY";

/** Type effectiveness multiplier values */
export type Effectiveness = 0 | 0.25 | 0.5 | 1 | 2 | 4;

/**
 * Type chart: attacking type → defending type → effectiveness multiplier
 * 
 * Base effectiveness is 1x (normal damage)
 * - 2x = Super effective
 * - 0.5x = Not very effective
 * - 0x = Immune/No effect
 * - Dual types multiply (e.g., 2x × 2x = 4x, 2x × 0.5x = 1x)
 */
const TYPE_CHART: Record<PokemonType, Partial<Record<PokemonType, number>>> = {
  NORMAL: {
    ROCK: 0.5,
    GHOST: 0,
    STEEL: 0.5,
  },
  FIRE: {
    FIRE: 0.5,
    WATER: 0.5,
    GRASS: 2,
    ICE: 2,
    BUG: 2,
    ROCK: 0.5,
    DRAGON: 0.5,
    STEEL: 2,
  },
  WATER: {
    FIRE: 2,
    WATER: 0.5,
    GRASS: 0.5,
    GROUND: 2,
    ROCK: 2,
    DRAGON: 0.5,
  },
  ELECTRIC: {
    WATER: 2,
    ELECTRIC: 0.5,
    GRASS: 0.5,
    GROUND: 0,
    FLYING: 2,
    DRAGON: 0.5,
  },
  GRASS: {
    FIRE: 0.5,
    WATER: 2,
    GRASS: 0.5,
    POISON: 0.5,
    GROUND: 2,
    FLYING: 0.5,
    BUG: 0.5,
    ROCK: 2,
    DRAGON: 0.5,
    STEEL: 0.5,
  },
  ICE: {
    FIRE: 0.5,
    WATER: 0.5,
    GRASS: 2,
    ICE: 0.5,
    GROUND: 2,
    FLYING: 2,
    DRAGON: 2,
    STEEL: 0.5,
  },
  FIGHTING: {
    NORMAL: 2,
    ICE: 2,
    POISON: 0.5,
    FLYING: 0.5,
    PSYCHIC: 0.5,
    BUG: 0.5,
    ROCK: 2,
    GHOST: 0,
    DARK: 2,
    STEEL: 2,
    FAIRY: 0.5,
  },
  POISON: {
    GRASS: 2,
    POISON: 0.5,
    GROUND: 0.5,
    ROCK: 0.5,
    GHOST: 0.5,
    STEEL: 0,
    FAIRY: 2,
  },
  GROUND: {
    FIRE: 2,
    ELECTRIC: 2,
    GRASS: 0.5,
    POISON: 2,
    FLYING: 0,
    BUG: 0.5,
    ROCK: 2,
    STEEL: 2,
  },
  FLYING: {
    ELECTRIC: 0.5,
    GRASS: 2,
    FIGHTING: 2,
    BUG: 2,
    ROCK: 0.5,
    STEEL: 0.5,
  },
  PSYCHIC: {
    FIGHTING: 2,
    POISON: 2,
    PSYCHIC: 0.5,
    DARK: 0,
    STEEL: 0.5,
  },
  BUG: {
    FIRE: 0.5,
    GRASS: 2,
    FIGHTING: 0.5,
    POISON: 0.5,
    FLYING: 0.5,
    PSYCHIC: 2,
    GHOST: 0.5,
    DARK: 2,
    STEEL: 0.5,
    FAIRY: 0.5,
  },
  ROCK: {
    FIRE: 2,
    ICE: 2,
    FIGHTING: 0.5,
    GROUND: 0.5,
    FLYING: 2,
    BUG: 2,
    STEEL: 0.5,
  },
  GHOST: {
    NORMAL: 0,
    PSYCHIC: 2,
    GHOST: 2,
    DARK: 0.5,
  },
  DRAGON: {
    DRAGON: 2,
    STEEL: 0.5,
    FAIRY: 0,
  },
  DARK: {
    FIGHTING: 0.5,
    PSYCHIC: 2,
    GHOST: 2,
    DARK: 0.5,
    FAIRY: 0.5,
  },
  STEEL: {
    FIRE: 0.5,
    WATER: 0.5,
    ELECTRIC: 0.5,
    ICE: 2,
    ROCK: 2,
    STEEL: 0.5,
    FAIRY: 2,
  },
  FAIRY: {
    FIRE: 0.5,
    FIGHTING: 2,
    POISON: 0.5,
    DRAGON: 2,
    DARK: 2,
    STEEL: 0.5,
  },
};

/**
 * Get effectiveness multiplier of an attacking type against a single defending type
 * @param attackType - The type of the attacking move
 * @param defendType - The defending Pokemon's type
 * @returns Effectiveness multiplier (0, 0.5, 1, or 2)
 */
export function getEffectiveness(
  attackType: PokemonType,
  defendType: PokemonType
): number {
  return TYPE_CHART[attackType]?.[defendType] ?? 1;
}

/**
 * Calculate combined type effectiveness against a Pokemon (handles dual types)
 * @param attackType - The type of the attacking move
 * @param defendType1 - Primary defending type
 * @param defendType2 - Secondary defending type (optional)
 * @returns Combined effectiveness multiplier (0, 0.25, 0.5, 1, 2, or 4)
 */
export function getCombinedEffectiveness(
  attackType: PokemonType,
  defendType1: PokemonType,
  defendType2: PokemonType | null
): number {
  const eff1 = getEffectiveness(attackType, defendType1);
  const eff2 = defendType2 ? getEffectiveness(attackType, defendType2) : 1;
  return eff1 * eff2;
}

/**
 * Calculate type effectiveness against a Species
 * @param attackType - The type of the attacking move
 * @param species - The defending Pokemon species
 * @returns Combined effectiveness multiplier
 */
export function getSpeciesEffectiveness(
  attackType: PokemonType,
  species: Species
): number {
  return getCombinedEffectiveness(
    attackType,
    species.Type1 as PokemonType,
    species.Type2 as PokemonType | null
  );
}

/**
 * Type effectiveness classification for analysis
 */
export interface TypeMatchup {
  type: PokemonType;
  effectiveness: number;
}

/**
 * Categorized weaknesses and resistances
 */
export interface TypeDefenses {
  /** Types that deal 4x damage */
  ultraWeaknesses: TypeMatchup[];
  /** Types that deal 2x damage */
  weaknesses: TypeMatchup[];
  /** Types that deal 1x damage (neutral) */
  neutral: TypeMatchup[];
  /** Types that deal 0.5x damage */
  resistances: TypeMatchup[];
  /** Types that deal 0.25x damage */
  ultraResistances: TypeMatchup[];
  /** Types that deal 0x damage (immune) */
  immunities: TypeMatchup[];
}

/**
 * Calculate all type matchups for a Pokemon's defensive typing
 * @param type1 - Primary type
 * @param type2 - Secondary type (optional)
 * @returns Categorized defensive matchups
 */
export function getTypeDefenses(
  type1: PokemonType,
  type2: PokemonType | null
): TypeDefenses {
  const allTypes: PokemonType[] = [
    "NORMAL", "FIRE", "WATER", "ELECTRIC", "GRASS", "ICE",
    "FIGHTING", "POISON", "GROUND", "FLYING", "PSYCHIC", "BUG",
    "ROCK", "GHOST", "DRAGON", "DARK", "STEEL", "FAIRY",
  ];

  const defenses: TypeDefenses = {
    ultraWeaknesses: [],
    weaknesses: [],
    neutral: [],
    resistances: [],
    ultraResistances: [],
    immunities: [],
  };

  for (const attackType of allTypes) {
    const effectiveness = getCombinedEffectiveness(attackType, type1, type2);
    const matchup: TypeMatchup = { type: attackType, effectiveness };

    if (effectiveness === 0) {
      defenses.immunities.push(matchup);
    } else if (effectiveness === 0.25) {
      defenses.ultraResistances.push(matchup);
    } else if (effectiveness === 0.5) {
      defenses.resistances.push(matchup);
    } else if (effectiveness === 1) {
      defenses.neutral.push(matchup);
    } else if (effectiveness === 2) {
      defenses.weaknesses.push(matchup);
    } else if (effectiveness === 4) {
      defenses.ultraWeaknesses.push(matchup);
    }
  }

  return defenses;
}

/**
 * Calculate defensive type matchups for a Species
 * @param species - The Pokemon species to analyze
 * @returns Categorized defensive matchups
 */
export function getSpeciesDefenses({ species }: { species: Species }): TypeDefenses {
  return getTypeDefenses(
    species.Type1 as PokemonType,
    species.Type2 as PokemonType | null
  );
}

/**
 * Get a human-readable effectiveness description
 * @param effectiveness - The effectiveness multiplier
 * @returns Description string
 */
export function getEffectivenessLabel(effectiveness: number): string {
  if (effectiveness === 0) return "Immune";
  if (effectiveness === 0.25) return "4× Resist";
  if (effectiveness === 0.5) return "Resist";
  if (effectiveness === 1) return "Neutral";
  if (effectiveness === 2) return "Weak";
  if (effectiveness === 4) return "4× Weak";
  return "???";
}
