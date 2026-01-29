// Hook: useBoxes
//
// Provides a small persistent box management API backed by localStorage.
// The hook loads the saved `SaveState` on initialization and persists
// changes whenever the state updates.
import { useEffect, useMemo, useState } from "react";
import type { Box, SaveState } from "./boxState";
import { loadSaveState, saveSaveState } from "./storage";

// Generate a compact local id for boxes
function newId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

export function useBoxes() {
  // Initialize from persisted storage
  const [state, setState] = useState<SaveState>(() => loadSaveState());

  // Persist on any state change
  useEffect(() => {
    saveSaveState(state);
  }, [state]);

  const boxes = state.boxes;

  // Memoized API object so callers can destructure safely without
  // triggering re-renders when unrelated data changes.
  const api = useMemo(() => {
    return {
      boxes,

      // Create a new box and return its id
      createBox(name = "New Box") {
        const box: Box = { id: newId("box"), name, mons: [] };
        setState((s) => ({ ...s, boxes: [...s.boxes, box] }));
        return box.id;
      },

      // Rename an existing box
      renameBox(boxId: string, name: string) {
        setState((s) => ({
          ...s,
          boxes: s.boxes.map((b) => (b.id === boxId ? { ...b, name } : b)),
        }));
      },

      // Append a BoxMon to a box's mons array
      addMon(boxId: string, mon: Box["mons"][number]) {
        setState((s) => ({
          ...s,
          boxes: s.boxes.map((b) => (b.id === boxId ? { ...b, mons: [...b.mons, mon] } : b)),
        }));
      },

      // Remove a mon by its monId
      removeMon(boxId: string, monId: string) {
        setState((s) => ({
          ...s,
          boxes: s.boxes.map((b) =>
            b.id === boxId ? { ...b, mons: b.mons.filter((m) => m.monId !== monId) } : b
          ),
        }));
      },
    };
  }, [boxes]);

  return api;
}
