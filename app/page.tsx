"use client";

import React from "react";
import { useTaskApp } from "@/context/TaskAppContext";
import { LoginCard } from "@/components/LoginCard";
import { TaskForm } from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

export default function HomePage() {
  const { session, isHydrated, logout } = useTaskApp();

  if (!isHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
        <p className="text-sm text-zinc-500">Cargando aplicación...</p>
      </main>
    );
  }

  if (!session?.isAuthenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
        <LoginCard />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 shadow-sm">
          <div>
            <h1 className="text-lg font-semibold text-zinc-900">Mis tareas</h1>
            <p className="text-xs text-zinc-500">Sesión activa: {session.username}</p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Cerrar sesión
          </button>
        </header>

        <TaskForm />
        <TaskList />
      </div>
    </main>
  );
}


