"use client";

import React, { useState } from "react";
import { Task } from "@/types/index";
import { useTaskApp } from "@/context/TaskAppContext";

type FilterStatus = "all" | "pending" | "completed";

export default function TaskList() {
  const { tasks, toggleTask, editTask, deleteTask } = useTaskApp();

  const [filter, setFilter] = useState<FilterStatus>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState<string>("");
  const [editDescription, setEditDescription] = useState<string>("");

  // Contadores en tiempo real
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((task) => task.status === "pending").length;
  const completedCount = tasks.filter((task) => task.status === "completed").length;

  // Tareas filtradas según pestaña activa
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return task.status === "pending";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  function startEditing(task: Task): void {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");
  }

  function cancelEditing(): void {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  }

  function handleSaveEdit(e: React.FormEvent, taskId: string): void {
    e.preventDefault();
    if (!editTitle.trim()) return;

    editTask(taskId, {
      title: editTitle,
      description: editDescription,
    });
    cancelEditing();
  }

  return (
    <section className="space-y-4">
      {/* Contadores en tiempo real */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3 text-center">
          <p className="text-xs text-slate-400">Total</p>
          <p className="text-xl font-bold text-white">{totalCount}</p>
        </div>
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center">
          <p className="text-xs text-amber-300">Pendientes</p>
          <p className="text-xl font-bold text-amber-200">{pendingCount}</p>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
          <p className="text-xs text-emerald-300">Completadas</p>
          <p className="text-xl font-bold text-emerald-200">{completedCount}</p>
        </div>
      </div>

      {/* Filtros por estado */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
            filter === "all"
              ? "bg-indigo-600 text-white"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          Todas ({totalCount})
        </button>
        <button
          type="button"
          onClick={() => setFilter("pending")}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
            filter === "pending"
              ? "bg-amber-600 text-white"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          Pendientes ({pendingCount})
        </button>
        <button
          type="button"
          onClick={() => setFilter("completed")}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
            filter === "completed"
              ? "bg-emerald-600 text-white"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          Completadas ({completedCount})
        </button>
      </div>

      {/* Listado de tareas */}
      {filteredTasks.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-700 p-6 text-center text-sm text-slate-400">
          No hay tareas en esta vista.
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredTasks.map((task) => {
            const isCompleted = task.status === "completed";
            const isEditing = editingId === task.id;

            return (
              <li
                key={task.id}
                className={`rounded-lg border p-4 transition ${
                  isCompleted
                    ? "border-emerald-500/20 bg-slate-900/40"
                    : "border-slate-700 bg-slate-900/80"
                }`}
              >
                {isEditing ? (
                  <form onSubmit={(e) => handleSaveEdit(e, task.id)} className="space-y-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Título de la tarea"
                      className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      placeholder="Descripción opcional"
                      rows={2}
                      className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={cancelEditing}
                        className="rounded-md bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-600"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
                      >
                        Guardar cambios
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleTask(task.id)}
                        aria-label={`Marcar ${task.title} como ${
                          isCompleted ? "pendiente" : "completada"
                        }`}
                        className="mt-1 h-4 w-4 cursor-pointer rounded border-slate-500 accent-emerald-500"
                      />
                      <div>
                        <h3
                          className={`text-base font-medium ${
                            isCompleted ? "text-slate-400 line-through" : "text-white"
                          }`}
                        >
                          {task.title}
                        </h3>
                        {task.description && (
                          <p
                            className={`mt-1 text-sm ${
                              isCompleted ? "text-slate-500 line-through" : "text-slate-300"
                            }`}
                          >
                            {task.description}
                          </p>
                        )}
                        <span className="mt-2 inline-block text-xs text-slate-500">
                          Estado: {isCompleted ? "Completada" : "Pendiente"} ·{" "}
                          {new Date(task.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => startEditing(task)}
                        className="rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        className="rounded-md bg-rose-600/20 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-600/30"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}