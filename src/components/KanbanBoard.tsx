import { useState } from "react";
import type { Column } from "../types/kanban";
import KanbanColumn from "./kanbanColumn";
import { nanoid } from "nanoid";

const initialData: Column[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: nanoid(), title: "Create initial project plan" },
      { id: nanoid(), title: "Design landing page" },
    ],
  },
  {
    id: "inProgress",
    title: "In Progress",
    cards: [
      { id: nanoid(), title: "Implement authentication" },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [{ id: nanoid(), title: "Organize project repository" }],
  },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(initialData);

  const addCard = (columnId: string, title: string) =>
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId
          ? { ...c, cards: [...c.cards, { id: nanoid(), title }] }
          : c
      )
    );

  const deleteCard = (columnId: string, cardId: string) =>
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId
          ? { ...c, cards: c.cards.filter((card) => card.id !== cardId) }
          : c
      )
    );

  const editCard = (columnId: string, cardId: string, title: string) =>
    setColumns((prev) =>
      prev.map((c) =>
        c.id === columnId
          ? {
              ...c,
              cards: c.cards.map((card) =>
                card.id === cardId ? { ...card, title } : card
              ),
            }
          : c
      )
    );

  const dropCard = (columnId: string, cardId: string) => {
    setColumns((prev) => {
      const card = prev
        .find((c) => c.id === columnId)!
        .cards.find((c) => c.id === cardId)!;

      return prev.map((c) => {
        if (c.id === columnId)
          return { ...c, cards: c.cards.filter((c) => c.id !== cardId) };
        if (c.id !== columnId)
          return { ...c, cards: [...c.cards, card] };
        return c;
      });
    });
  };

  return (
    <div className="flex gap-4 flex-col md:flex-row">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          column={column}
          onAddCard={addCard}
          onDeleteCard={deleteCard}
          onEditCard={editCard}
          onDropCard={dropCard}
          onDragStart={() => {}}
        />
      ))}
    </div>
  );
}
