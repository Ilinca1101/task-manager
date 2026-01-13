"use client";

import { useMemo, useState } from "react";
import { useEffect } from "react"; // dacă nu e deja
import { saveTasksToLocalStorage, getTasksFromLocalStorage } from "@/utils/localStorage";

import TaskForm from "@/components/TaskForm";
import TaskList, { Task } from "@/components/TaskList";

type Filter = "all" | "pending" | "completed";
type Sort = "newest" | "oldest";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

// La montare, încărcăm task-urile din LocalStorage
useEffect(() => {
  setTasks(getTasksFromLocalStorage());
}, []);

// Salvăm task-urile ori de câte ori se modifică lista
useEffect(() => {
  saveTasksToLocalStorage(tasks);
}, [tasks]);

  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("newest");

  const addTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleCompleted = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const visibleTasks = useMemo(() => {
    let result = [...tasks];

    if (filter === "pending") result = result.filter((t) => !t.completed);
    if (filter === "completed") result = result.filter((t) => t.completed);

    result.sort((a, b) =>
      sort === "newest" ? b.createdAt - a.createdAt : a.createdAt - b.createdAt
    );

    return result;
  }, [tasks, filter, sort]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
        <p className="mt-2 text-gray-700">
          Proiect Dezvoltare Sisteme Web – Project 4
        </p>

        <TaskForm onAddTask={addTask} />

        <div className="mt-6 text-sm text-gray-700">
          Total: <b>{stats.total}</b> • Pending: <b>{stats.pending}</b> • Completed:{" "}
          <b>{stats.completed}</b>
        </div>

        <div className="mt-3 flex gap-3 flex-wrap">
          <label className="text-sm text-gray-700">
            Filtru:
            <select
              className="ml-2 border rounded p-1 bg-white"
              value={filter}
              onChange={(e) => setFilter(e.target.value as Filter)}
            >
              <option value="all">Toate</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          <label className="text-sm text-gray-700">
            Sortare:
            <select
              className="ml-2 border rounded p-1 bg-white"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="newest">Cele mai noi</option>
              <option value="oldest">Cele mai vechi</option>
            </select>
          </label>
        </div>

        <TaskList
          tasks={visibleTasks}
          onToggleCompleted={toggleCompleted}
          onDelete={deleteTask}
        />
      </div>
    </main>
  );
}
