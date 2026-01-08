import { Task } from "@/types/task";

//task.service.ts

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

/**
 * Crear tarea
 */
export async function createTask(title: string): Promise<Task> {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Error creating task");
  }

  return res.json();
}

/**
 * Eliminar tarea
 */
export async function deleteTask(taskId: string): Promise<void> {
  const res = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Error deleting task");
  }
}
