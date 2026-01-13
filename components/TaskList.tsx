"use client";

export type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

type TaskListProps = {
  tasks: Task[];
  onToggleCompleted: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskList({ tasks, onToggleCompleted, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="mt-6 max-w-md text-sm text-gray-600">
        Nu ai niciun task încă. Adaugă primul task mai sus.
      </p>
    );
  }

  return (
    <ul className="mt-6 max-w-md space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="p-3 border rounded bg-white flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-1"
            checked={task.completed}
            onChange={() => onToggleCompleted(task.id)}
            aria-label="Marchează ca finalizat"
          />

          <div className="flex-1">
            <div className={task.completed ? "line-through text-gray-500" : "text-gray-900"}>
              {task.text}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {new Date(task.createdAt).toLocaleString()}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="px-3 py-1 rounded border hover:bg-gray-50"
          >
            Șterge
          </button>
        </li>
      ))}
    </ul>
  );
}
