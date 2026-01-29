// storage.ts
//
// Simple localStorage-backed persistence for the box save state.
// Exposes `loadSaveState` and `saveSaveState` helpers and validates
// the saved shape before returning it.
import type { SaveState } from "./boxState";

const KEY = "pif_saveState_v1";

const EMPTY: SaveState = { schemaVersion: 1, boxes: [] };

export function loadSaveState(): SaveState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as SaveState;
    // Basic validation to avoid returning malformed data
    if (parsed?.schemaVersion !== 1 || !Array.isArray(parsed.boxes)) return EMPTY;
    return parsed;
  } catch {
    return EMPTY;
  }
}

export function saveSaveState(state: SaveState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}
