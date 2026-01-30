import { useCallback } from "react";
import { getBaseIconUrl } from "../../../utils/sprites";
import type { SaveState, Box } from "../boxState";
 
interface BoxSelectionUiProps {
  boxes: Box[];
  activeBoxId: string | null;
  setActiveBoxId: (id: string) => void;
  createBox: (name: string) => string | undefined;
  deleteBox: (id: string) => void;
  renameBox: (id: string, name: string) => void;
}

export function BoxSelectionUi({
  boxes,
  activeBoxId,
  setActiveBoxId,
  createBox,
  deleteBox,
  renameBox,
}: BoxSelectionUiProps) {
  const handleRenameBox = useCallback(
    (boxId: string, currentName: string) => {
      const next = window.prompt("Rename box:", currentName);
      if (!next) return; // cancel or empty
      renameBox(boxId, next.trim());
    },
    [renameBox]
  );

  const handleDeleteBox = useCallback(
    (boxId: string) => {
      const ok = window.confirm("Delete this box? This cannot be undone.");
      if (!ok) return;
      deleteBox(boxId);
    },
    [deleteBox]
  );

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        marginBottom: 12,
        marginTop: 12,
        flexWrap: "wrap",
      }}
    >
      {boxes.map((b) => (
        <div
          key={b.id}
          style={{
            display: "flex",
            alignItems: "stretch",
            border: "1px solid #ddd",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setActiveBoxId(b.id)}
            style={{
              padding: "6px 10px",
              border: "none",
              background: b.id === activeBoxId ? "#f3f3f3" : "white",
              cursor: "pointer",
              borderRight: "1px solid #ddd",
            }}
          >
            {b.name}
          </button>

          <button
            title="Rename"
            onClick={() => handleRenameBox(b.id, b.name)}
            style={{
              padding: "4px 6px",
              border: "none",
              background: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid #ddd",
            }}
          >
            <img
              src={getBaseIconUrl("UNOWN")}
              alt="Edit"
              style={{ width: 24, height: 24, display: "block" }}
            />
          </button>

          <button
            title="Delete"
            onClick={() => handleDeleteBox(b.id)}
            style={{
              padding: "4px 6px",
              border: "none",
              background: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src={getBaseIconUrl("TRUBBISH")}
              alt="Delete"
              style={{ width: 24, height: 24, display: "block" }}
            />
          </button>
        </div>
      ))}

      <button
        onClick={() => {
          const id = createBox(`Box ${boxes.length + 1}`);
          if (typeof id === "string") setActiveBoxId(id);
        }}
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px dashed #ddd",
          cursor: "pointer",
        }}
      >
        + New Box
      </button>
    </div>
  );
}
