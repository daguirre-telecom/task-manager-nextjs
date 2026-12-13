import { Task, UserSession } from "@/types/index";

const SESSION_KEY = "task_manager_session_v1";
const TASKS_KEY = "task_manager_tasks_v1";

function canUseStorage(): boolean {
    return(
        typeof window !== "undefined" &&
        typeof window.localStorage !== "undefined"
    );
}

function getUserTasksKey (username: string): string {
    const normalizedUser = username.trim().toLowerCase();
    return `${TASKS_KEY}${normalizedUser}`;

}

// FUNCION PARA LEER LA CLAVE - VALOR DE LA SESION

export function loadSessionFromStorage(): UserSession | null {
    if (!canUseStorage()) return null;

    try {
        const raw = window.localStorage.getItem(SESSION_KEY);
        if (!raw) return null;

        const parsed = JSON.parse(raw) as UserSession;
        if (!parsed.username || !parsed.isAuthenticated) return null;

        return parsed;

        } catch {
        return null;
    }
}

// FUNCION PARA GUARDAR LA CLAVE - VALOR DE LA SESION

export function saveSessionToStorage(session: UserSession | null): void {
  if (!canUseStorage()) return;

  try {
    if (!session || !session.isAuthenticated) {
      window.localStorage.removeItem(SESSION_KEY);
      return;
    }

    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.warn("No se guardar la sesion", error);
    
  }
}

// FUNCION PARA LEER LAS CLAVES - VALORES DE LA TAREAS POR USUARIO

export function loadTasksFromStorage(username:string): Task[] {
    if (!canUseStorage()) return [];

    const cleanUser = username.trim().toLowerCase();
    if (!cleanUser) return [];

    try {
        const raw = window.localStorage.getItem(getUserTasksKey(cleanUser));
        if (!raw) return [];

        const parsed: unknown = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
         return parsed as Task[];

        } catch {
        return [];
    }
}

// FUNCION PARA GUARDAR LA CLAVE - VALOR DE LAS TAREAS POR USUARIO

export function saveTasksToStorage(username:string, tasks: Task[]): void {
  if (!canUseStorage()) return;

  const cleanUser = username.trim().toLowerCase();
  if (!cleanUser) return;

  try {  
    window.localStorage.setItem(getUserTasksKey(cleanUser), JSON.stringify(tasks));
  } catch (error) {
    console.warn("No se pudieron guardar las tareas", error);
      
  }
}
