export type TaskStatus = "pending" | "completed";

export interface LoginCredentials {
    username: string;
    password: string;
} 

export interface UserSession {
    username: string;
    isAuthenticated: boolean;
} 

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    createdAt: string;    
}

export type TaskFilter = "all" | TaskStatus;