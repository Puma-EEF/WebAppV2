/**
 * Ability Type Definitions
 * 
 * TypeScript type for Pokemon ability data structure.
 * Represents ability information including names and effect descriptions.
 * 
 * @module lib/types/ability
 * 
 * ## Data Source
 * Corresponds to abilities.json data file structure.
 * 
 * ## Ability Types
 * - **Standard Abilities:** Available in Ability1 and Ability2 slots
 * - **Hidden Abilities:** Rarer abilities in HiddenAbility1 slot
 * 
 * ## Usage
 * - Displaying Pokemon abilities in info panels
 * - Ability filtering in Pokedex
 * - Fusion ability merging (unions all abilities)
 */

/**
 * Represents a Pokemon ability with its properties
 * 
 * Simple structure containing identifying information and
 * a description of the ability's effect.
 */
export type Ability = {
  /** Unique identifier for the ability */
  ID: number;
  /** Internal name used in the game code */
  InternalName: string;
  /** Display name of the ability */
  Name: string;
  /** Description of what the ability does */
  Description: string;
};
