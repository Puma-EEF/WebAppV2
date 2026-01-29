/**
 * Box State Type Definitions
 * 
 * Defines the structure of the box storage system and save state.
 * 
 * @module lib/boxManagement/boxState
 * 
 * ## Save State Structure
 * The app maintains a single SaveState object in localStorage containing:
 * - Schema version for migration support
 * - Array of boxes, each containing Pokemon
 * 
 * ## Design Philosophy
 * - Minimal structure for fast serialization
 * - Version tracking for future schema migrations
 * - Boxes as flat arrays (no complex indexing)
 * - All IDs as strings for easy JSON serialization
 */
import type { BoxMon } from "./BoxMonType";

/**
 * Box - Container for Pokemon
 * 
 * A box is a named collection of Pokemon with a unique identifier.
 * Unlike traditional Pokemon boxes with 30 fixed slots, this uses
 * a flexible array that can grow dynamically.
 */
export type Box = {
  /** Unique identifier for this box */
  id: string;
  /** User-assigned name for the box */
  name: string;
  /** Array of Pokemon in this box (dynamic length, no fixed slots) */
  mons: BoxMon[];
};

/**
 * SaveState - Complete Persistent Storage Structure
 * 
 * Root object saved to localStorage containing all user data.
 * Includes schema version for future migration support.
 */
export type SaveState = {
  /** Schema version for handling future data migrations */
  schemaVersion: 1;
  /** All boxes owned by the user */
  boxes: Box[];
};
