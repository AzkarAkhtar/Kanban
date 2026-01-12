import { useState } from "react";
import type { Card } from "../types/kanban";

interface Props {
  card: Card;
  columnId: string;
  onDelete: () => void;
  onEdit: (title: string) => void;
  onDragStart: (e: React.DragEvent) => void;
}

export default function KanbanCard({
  card,
  onDelete,
  onEdit,
  onDragStart,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="bg-white p-3 rounded shadow text-sm flex justify-between gap-2"
    >
      {editing ? (
        <input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => {
            onEdit(value);
            setEditing(false);
          }}
          className="border px-1 w-full"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className="flex-1 cursor-pointer"
        >
          {card.title}
        </span>
      )}

      <button
        onClick={onDelete}
        className="text-red-500 text-xs"
      >
        ✕
      </button>
    </div>
  );
}
