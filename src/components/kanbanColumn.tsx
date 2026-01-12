import type { Column } from "../types/kanban";
import KanbanCard from "./Kanbancard";


interface Props {
  column: Column;
  onAddCard: (columnId: string, title: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onEditCard: (columnId: string, cardId: string, title: string) => void;
  onDropCard: (columnId: string, cardId: string) => void;
  onDragStart: (columnId: string, cardId: string) => void;
}

export default function KanbanColumn({
  column,
  onAddCard,
  onDeleteCard,
  onEditCard,
  onDropCard,
  onDragStart,
}: Props) {
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDropCard(column.id, "")}
      className="bg-gray-100 rounded p-4 w-full md:w-80 flex flex-col gap-3"
    >
      <h2 className="font-semibold text-sm flex justify-between">
        {column.title}
        <span className="text-xs text-gray-500">
          {column.cards.length}
        </span>
      </h2>

      <button
        onClick={() => {
          const title = prompt("Card title");
          if (title) onAddCard(column.id, title);
        }}
        className="text-xs bg-white p-2 rounded border"
      >
        + Add Card
      </button>

      {column.cards.map((card) => (
        <KanbanCard
          key={card.id}
          card={card}
          columnId={column.id}
          onDragStart={(e) => {
            e.dataTransfer.setData(
              "text/plain",
              JSON.stringify({ columnId: column.id, cardId: card.id })
            );
            onDragStart(column.id, card.id);
          }}
          onDelete={() => onDeleteCard(column.id, card.id)}
          onEdit={(title) => onEditCard(column.id, card.id, title)}
        />
      ))}
    </div>
  );
}
