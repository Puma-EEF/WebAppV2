/**
 * Learnset Type Definitions
 * 
 * TypeScript type for Pokemon learnset data structure.
 * Represents all moves a Pokemon can learn through various methods.
 * 
 * @module lib/types/learnset
 * 
 * ## Data Source
 * Corresponds to learnsets.json data file structure.
 * 
 * ## Learning Methods
 * - **LevelUp:** Natural progression moves with level requirements
 * - **TMMoves:** Technical Machine compatibility
 * - **HMMoves:** Hidden Machine compatibility
 * - **TutorMoves:** Move Tutor exclusive moves
 * - **EggMoves:** Breeding-only moves
 * 
 * ## Encoding Format
 * All move lists are pipe-delimited strings:
 * - Level-up: "level:MOVE|level:MOVE|..." (e.g., "1:TACKLE|5:GROWL")
 * - Others: "MOVE|MOVE|..." (e.g., "FLAMETHROWER|FIRESPIN")
 * 
 * This encoding saves space compared to JSON arrays and is easy to parse.
 * 
 * ## Usage
 * - Complete learnset display in Pokemon info panels
 * - Move filtering ("show Pokemon that can learn X")
 * - Fusion learnset merging
 */

/**
 * Represents the moves a Pokemon can learn through various methods
 * 
 * Each field contains an encoded string that must be parsed to extract
 * individual move names. See module documentation for encoding formats.
 */
export type Learnset = {
  /** Unique identifier for the Pokemon */
  ID: number;
  /** Internal name used in the game code */
  InternalName: string;
  /** Display name of the Pokemon */
  Name: string;
  /** Form variation number (0 for base form) */
  Form: number;

  /** 
   * Encoded string of level-up moves
   * Format: "1:MOVE|4:MOVE|..." where number is the level required
   */
  LevelUp: string;
  /** 
   * Encoded string of tutor moves
   * Format: "MOVE|MOVE|..."
   */
  TutorMoves: string;
    /** 
   * Encoded string of TM moves
   * Format: "MOVE|MOVE|..."
   */
  TMMoves: string;
    /** 
   * Encoded string of HM moves
   * Format: "MOVE|MOVE|..."
   */
  HMMoves: string;
  /** 
   * Encoded string of egg moves (moves learned through breeding)
   * Format: "MOVE|MOVE|..."
   */
  EggMoves: string;
};
