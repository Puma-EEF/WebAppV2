/**
 * Box Management React Hook
 * 
 * Provides a persistent box storage API with automatic localStorage sync.
 * Manages multiple boxes containing Pokemon with full CRUD operations.
 * 
 * @module lib/boxManagement/useBoxes
 * 
 * ## Features
 * - **Auto-persistence:** Changes automatically saved to localStorage
 * - **Multiple boxes:** Create and manage multiple storage boxes
 * - **CRUD operations:** Create boxes, add/remove Pokemon, rename boxes
 * - **Type-safe:** Full TypeScript support with proper types
 * 
 * ## Usage Pattern
 * ```tsx
 * const { boxes, createBox, addMon, removeMon, renameBox } = useBoxes();
 * 
 * // Create a new box
 * const boxId = createBox("My Team");
 * 
 * // Add a Pokemon
 * const bulbasaur = createBaseBoxMon(1, "NORMAL");
 * addMon(boxId, bulbasaur);
 * ```
 * 
 * ## Persistence
 * State is loaded from localStorage on mount and saved on every change.
 * No manual save/load calls needed - it's fully automatic.
 */
import { useEffect, useMemo, useState } from "react";
import type { Box, SaveState } from "./boxState";
import { loadSaveState, saveSaveState } from "./storage";

/**
 * Generate a unique ID for boxes
 * @param prefix - Prefix for the ID (typically "box")
 * @returns Unique string ID combining prefix, timestamp, and random hex
 */
function newId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/**
 * Box Management Hook
 * 
 * Returns box state and management functions.
 * Automatically persists all changes to localStorage.
 * 
 * @returns Object containing:
 * - `boxes`: Array of all boxes
 * - `createBox`: Function to create a new box
 * - `renameBox`: Function to rename an existing box
 * - `addMon`: Function to add a Pokemon to a box
 * - `removeMon`: Function to remove a Pokemon from a box
 */
export function useBoxes() {
  // Initialize state from localStorage (or empty if none exists)
  const [state, setState] = useState<SaveState>(() => loadSaveState());

  // Auto-save to localStorage whenever state changes
  useEffect(() => {
    saveSaveState(state);
  }, [state]);

  const boxes = state.boxes;

  /**
   * Memoized API object for stable references
   * 
   * Using useMemo prevents unnecessary re-renders when parent components
   * destructure the returned object. The API only changes when boxes array changes.
   */
  const api = useMemo(() => {
    return {
      boxes,

      /**
       * Create a new empty box
       * @param name - Display name for the box (default: "New Box")
       * @returns The newly created box's ID
       */
      createBox(name = "New Box") {
        const box: Box = { id: newId("box"), name, mons: [] };
        setState((s) => ({ ...s, boxes: [...s.boxes, box] }));
        return box.id;
      },

      /**
       * Rename an existing box
       * @param boxId - ID of the box to rename
       * @param name - New display name for the box
       */
      renameBox(boxId: string, name: string) {
        setState((s) => ({
          ...s,
          boxes: s.boxes.map((b) => (b.id === boxId ? { ...b, name } : b)),
        }));
      },

      /**
       * Delete a box by its ID
       * @param boxId - ID of the box to delete
       */  
      deleteBox(boxId: string) {
        setState((s) => ({
          ...s,
          boxes: s.boxes.filter((b) => b.id !== boxId),
        }));
      },

      /**
       * Add a Pokemon to a box
       * @param boxId - ID of the target box
       * @param mon - BoxMon object to add (BaseBoxMon or FusionBoxMon)
       */
      addMon(boxId: string, mon: Box["mons"][number]) {
        setState((s) => ({
          ...s,
          boxes: s.boxes.map((b) => (b.id === boxId ? { ...b, mons: [...b.mons, mon] } : b)),
        }));
      },

      /**
       * Remove a Pokemon from a box
       * @param boxId - ID of the box containing the Pokemon
       * @param monId - ID of the Pokemon to remove
       */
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

