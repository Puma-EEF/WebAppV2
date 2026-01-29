// boxState.ts
//
// Lightweight types describing how boxes and the saved state are shaped.
// The application stores a small `SaveState` object in localStorage.
import type { BoxMon } from "./BoxMonType";

export type Box = {
  id: string;
  name: string;
  mons: BoxMon[]; // list storage (no slots)
};

export type SaveState = {
  schemaVersion: 1;
  boxes: Box[];
};
