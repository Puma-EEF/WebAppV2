/**
 * Evolution Map - Pokemon Evolution Chain System
 * 
 * Query and navigate Pokemon evolution chains with conditions.
 * Provides both forward evolution lookup (what this evolves into)
 * and reverse evolution index (what this evolved from).
 * 
 * @module lib/evolutionMap
 * 
 * ## Evolution Data Structure
 * The evolution map is a directed graph where:
 * - **Key:** Pokemon InternalName (e.g., "CHARMANDER")
 * - **Value:** Array of possible evolutions with conditions
 * 
 * ## Evolution Conditions
 * Text descriptions include:
 * - Level requirements (e.g., "Level 16")
 * - Item evolutions (e.g., "Use Fire Stone")
 * - Trade evolutions (e.g., "Trade")
 * - Special conditions (e.g., "Level 20, Knows Ancient Power")
 * - Friendship (e.g., "Level up with high friendship")
 * 
 * ## Branching Evolutions
 * Pokemon can have multiple evolution paths (e.g., Eevee → Vaporeon/Jolteon/etc.)
 * Each branch is stored as a separate edge in the evolution array.
 * 
 * @example
 * // Get evolutions for Charmander
 * const evos = getForwardEvos("CHARMANDER");
 * // Returns: [{ to: "CHARMELEON", text: "Level 16" }]
 * 
 * // Find what evolved into Charizard
 * const reverseIndex = buildReverseIndex();
 * const preEvos = reverseIndex.get("CHARIZARD");
 * // Returns: [{ from: "CHARMELEON", text: "Level 36" }]
 */

import evolutionsRaw from "../data/evolutions_if.json";

/**
 * Evolution Edge - Represents a single evolution path
 * 
 * Describes one possible evolution from the current Pokemon.
 */
export type EvoEdge = {
  /** Internal name of the evolved form */
  to: string;
  /** Human-readable evolution condition/method */
  text: string;
};

/**
 * Evolution Map - All Pokemon evolution chains
 * 
 * Maps each Pokemon to its possible evolutions.
 * Missing keys indicate Pokemon with no evolutions (final forms).
 */
export type EvoMap = Record<string, EvoEdge[]>;

const evoMap = evolutionsRaw as EvoMap;

/**
 * Get forward evolutions for a Pokemon
 * 
 * Retrieves all possible evolutions from the specified Pokemon.
 * Returns empty array if Pokemon has no evolutions (final form).
 * 
 * @param internalName - Pokemon's internal name (e.g., "BULBASAUR")
 * @returns Array of evolution edges, or empty array if none exist
 * 
 * @example
 * getForwardEvos("EEVEE")
 * // Returns: [
 * //   { to: "VAPOREON", text: "Use Water Stone" },
 * //   { to: "JOLTEON", text: "Use Thunder Stone" },
 * //   { to: "FLAREON", text: "Use Fire Stone" },
 * //   ... (all 8 Eeveelutions)
 * // ]
 * 
 * getForwardEvos("CHARIZARD")
 * // Returns: [] (final evolution, no further evolutions)
 */
export function getForwardEvos(internalName: string): EvoEdge[] {
  return evoMap[internalName] ?? [];
}

/**
 * Build a reverse evolution index (what each Pokemon evolved from)
 * 
 * Creates an inverted map showing pre-evolutions for each Pokemon.
 * Useful for displaying complete evolution chains or finding base forms.
 * 
 * @returns Map where:
 *   - Key: Evolved Pokemon InternalName
 *   - Value: Array of pre-evolution sources with their evolution methods
 * 
 * @example
 * const reverseIndex = buildReverseIndex();
 * reverseIndex.get("CHARIZARD")
 * // Returns: [{ from: "CHARMELEON", text: "Level 36" }]
 * 
 * reverseIndex.get("VAPOREON")
 * // Returns: [{ from: "EEVEE", text: "Use Water Stone" }]
 * 
 * @note For Pokemon with multiple pre-evolutions (rare but possible),
 * returns all possible pre-evolution paths
 */
export function buildReverseIndex(): Map<string, { from: string; text: string }[]> {
  const rev = new Map<string, { from: string; text: string }[]>();
  
  // Iterate through all Pokemon and their evolution edges
  for (const [from, edges] of Object.entries(evoMap)) {
    for (const e of edges) {
      // For each evolution target, record where it came from
      const arr = rev.get(e.to) ?? [];
      arr.push({ from, text: e.text });
      rev.set(e.to, arr);
    }
  }
  
  return rev;
}
