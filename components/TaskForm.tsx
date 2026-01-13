"use client";

import { useState } from "react";

type TaskFormProps = {
  onAddTask: (text: string) => void;
};

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = text.trim();

    if (!trimmed) {
      setError("Task-ul nu poate fi gol.");
      return;
    }

    if (trimmed.length > 100) {
      setError("Task-ul nu poate depăși 100 de caractere.");
      return;
    }

    onAddTask(trimmed);
    setText("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-md space-y-3">
      <div>
        <input
          type="text"
          placeholder="Introdu un task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-3 border rounded bg-white text-gray-900"
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Adaugă task
      </button>
    </form>
  );
}
