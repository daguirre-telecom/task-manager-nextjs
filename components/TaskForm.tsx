"use client";

import React, {useState} from "react";
import {useTaskApp} from "@/context/TaskAppContext"

export function TaskForm() {
    const {addTask} = useTaskApp();
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>): void {
        e.preventDefault();
        addTask(title, description);
        setTitle("");
        setDescription("");        
    }    
return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-xl border border-zinc-200 bg-white p-5 shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold text-zinc-900">Nueva tarea</h2>

      <div>
        <label
          htmlFor="task-title"
          className="block text-sm font-medium text-zinc-700"
        >
          Título
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej. Revisar rutas de la mañana"
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="task-description"
          className="block text-sm font-medium text-zinc-700"
        >
          Descripción (opcional)
        </label>
        <textarea
          id="task-description"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detalles adicionales..."
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
      >
        Agregar tarea
      </button>
    </form>
  );    
}