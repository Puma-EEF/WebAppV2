/**
 * Pokedex Lookup Utilities
 * 
 * Fast O(1) lookup maps for moves and abilities by internal name.
 * Pre-built maps avoid repeated array searches during filtering.
 * 
 * @module lib/pokedex/lookups
 * 
 * ## Purpose
 * Instead of searching arrays with `.find()` for each lookup (O(n)),
 * creates Map structures for instant O(1) retrieval by internal name.
 * 
 * @example
 * const lookups = createPokedexLookups(allMoves, allAbilities);
 * const tackle = lookups.moveByInternal("TACKLE");
 * const overgrow = lookups.abilityByInternal("OVERGROW");
 */
import type { Move } from "../types/moves";
import type { Ability } from "../types/ability";

export type PokedexLookups = {
  /** Look up move by internal name, returns null if not found */
  moveByInternal: (internal: string) => Move | null;
  /** Look up ability by internal name, returns null if not found or undefined input */
  abilityByInternal: (internal?: string | null) => Ability | null;
};

/**
 * Create lookup functions for moves and abilities
 * 
 * Builds Map indices for O(1) lookups instead of O(n) array searches.
 * 
 * @param moves - Array of all move definitions
 * @param abilities - Array of all ability definitions
 * @returns Object with lookup functions
 */
export function createPokedexLookups(
  moves: Move[],
  abilities: Ability[]
): PokedexLookups {
  const moveMap = new Map<string, Move>();
  for (const m of moves) moveMap.set(m.InternalName, m);

  const abilityMap = new Map<string, Ability>();
  for (const a of abilities) abilityMap.set(a.InternalName, a);

  return {
    moveByInternal(internal: string) {
      return moveMap.get(internal) ?? null;
    },
    abilityByInternal(internal?: string | null) {
      if (!internal) return null;
      return abilityMap.get(internal) ?? null;
    },
  };
}
