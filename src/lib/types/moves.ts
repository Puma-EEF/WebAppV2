/**
 * Move Type Definitions
 * 
 * TypeScript type for Pokemon move data structure.
 * Represents complete move information including battle properties and descriptions.
 * 
 * @module lib/types/moves
 * 
 * ## Data Source
 * Corresponds to moves.json data file structure.
 * 
 * ## Move Categories
 * - **Physical:** Uses Attack and Defense stats
 * - **Special:** Uses Special Attack and Special Defense stats  
 * - **Status:** Non-damaging moves (power = 0)
 * 
 * ## Usage
 * - Learnset displays
 * - Move filtering in Pokedex
 * - Fusion learnset merging
 * - Battle calculations (when implemented)
 */

/**
 * Represents a Pokemon move with all its battle properties
 * 
 * Contains both mechanical data (power, accuracy, PP) and
 * descriptive information (name, type, effect description).
 */
export type Move = {
  /** Unique identifier for the move */
  ID: number;
  /** Internal name used in the game code */
  InternalName: string;
  /** Display name of the move */
  Name: string;
  /** Elemental type of the move (e.g., Fire, Water, Grass) */
  Type: string;
  /** Category of the move: Physical, Special, or Status */
  Category: string;
  /** Base power of the move (0 for status moves) */
  Power: number;
  /** Accuracy percentage (0-100, or special values for always-hit moves) */
  Accuracy: number;
  /** Power Points - number of times the move can be used */
  PP: number;
  /** Description of what the move does */
  Description: string;
};
