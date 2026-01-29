/**
 * Box Storage Persistence Layer
 * 
 * localStorage-backed persistence for the box system with validation.
 * Provides safe load/save operations with error handling.
 * 
 * @module lib/boxManagement/storage
 * 
 * ## Storage Key
 * Data is stored in localStorage under key: `pif_saveState_v1`
 * The key includes version suffix for potential future migrations.
 * 
 * ## Validation
 * - Checks schema version matches expected value
 * - Validates boxes array structure
 * - Returns empty state on any parse/validation errors
 * - Never throws exceptions (fails gracefully)
 * 
 * ## Error Handling
 * All errors (missing data, parse errors, validation failures) result in
 * returning an empty SaveState rather than throwing exceptions.
 * This ensures the app always has valid state to work with.
 */
import type { SaveState } from "./boxState";

/** localStorage key for save state persistence */
const KEY = "pif_saveState_v1";

/** Empty save state returned when no data exists or validation fails */
const EMPTY: SaveState = { schemaVersion: 1, boxes: [] };

/**
 * Load save state from localStorage
 * 
 * Attempts to parse and validate saved data. Returns empty state if:
 * - No data exists in localStorage
 * - JSON parse fails
 * - Schema version doesn't match
 * - Boxes array is invalid
 * 
 * @returns Valid SaveState object (never throws)
 */
export function loadSaveState(): SaveState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as SaveState;
    
    // Validate schema version and structure before returning
    if (parsed?.schemaVersion !== 1 || !Array.isArray(parsed.boxes)) return EMPTY;
    return parsed;
  } catch {
    // Catch any JSON parse errors or localStorage access errors
    return EMPTY;
  }
}

/**
 * Save state to localStorage
 * 
 * Serializes and persists the complete save state.
 * Overwrites any existing data at the storage key.
 * 
 * @param state - Complete save state to persist
 */
export function saveSaveState(state: SaveState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}
