"use client"; /// Esta linea define que este archivo no va ejecutarse en el servidor, sino en el navegador porque tiene Localstorage que corre en el navegador

import React, { createContext, useContext, useEffect, useState } from "react";
import { Task, UserSession } from "@/types/index";
import {
  loadSessionFromStorage,
  loadTasksFromStorage,
  saveSessionToStorage,
  saveTasksToStorage,
} from "@/lib/storage";

export interface TaskAppContextValue {
  session: UserSession | null;
  tasks: Task[];
  isHydrated: boolean;
  login: (username: string) => void;
  logout: () => void;
  addTask: (title: string, description?: string) => void;
  editTask: (taskId: string, update: {title: string, description?: string}) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
}

const TaskAppContext = createContext<TaskAppContextValue | undefined>(undefined);

function generateId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

// Estados de memoria con react
export function TaskAppProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<UserSession | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // 1. Carga de sesion inicial desde localStorage cuando arranca todo
  useEffect(() => {
    const savedSession = loadSessionFromStorage();
    setSession(savedSession);
    setIsHydrated(true);
  }, []);

  // 2. Sincronizacion automatica cuando cambie la sesion
  useEffect(() => {
    if (!isHydrated) return;
    saveSessionToStorage(session);
  }, [session, isHydrated]);

  // 3. Cargar las tareas correspondientes al usuario activo
  useEffect(() => {
    if (!isHydrated) return;

    if (session?.isAuthenticated && session.username) {
      const userTasks = loadTasksFromStorage(session.username);
      setTasks(userTasks);
    } else {
      setTasks([]);
    }
  }, [session?.username, session?.isAuthenticated, isHydrated]);

  // 4. Sincronizacion automatica de tareas solo cuando hay sesion activa
  useEffect(() => {
    if (!isHydrated) return;
    if (!session?.isAuthenticated || !session.username) return;

    saveTasksToStorage(session.username, tasks);
  }, [tasks, session?.username, session?.isAuthenticated, isHydrated]);

  /// Acciones de sesion - login
  function login(username: string): void {
    const cleanUsername = username.trim();
    if (!cleanUsername) return;

    const newSession: UserSession = {
      username: cleanUsername,
      isAuthenticated: true,
    };

    setSession(newSession);
  }

  /// Acciones de sesion - logout
  function logout(): void {
    setSession(null);
  }

  /// Acciones de Tareas
  function addTask(title: string, description?: string): void {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const newTask: Task = {
      id: generateId(),
      title: cleanTitle,
      description: description?.trim() || undefined,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function toggleTask(taskId: string): void {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === "pending" ? "completed" : "pending",
            }
          : task
      )
    );
  }

  function editTask(
    taskId: string,
    updates: { title: string; description?: string }
  ): void {
    const cleanTitle = updates.title.trim();
    if (!cleanTitle) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: cleanTitle,
              description: updates.description?.trim() || undefined,
            }
          : task
      )
    );
  }

  function deleteTask(taskId: string): void {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }


  return (
    <TaskAppContext.Provider
      value={{
        session,
        tasks,
        isHydrated,
        login,
        logout,
        addTask,
        editTask,
        toggleTask,
        deleteTask,
      }}
    >
      {children}
    </TaskAppContext.Provider>
  );
}

/// Para consumir el Context de forma segura
export function useTaskApp(): TaskAppContextValue {
  const context = useContext(TaskAppContext);
  if (!context) {
    throw new Error("useTaskApp debe usarse dentro de un TaskAppProvider");
  }
  return context;
}