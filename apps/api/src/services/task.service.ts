import { Task } from "../types/task";

/**
 * "Base de datos" en memoria
 * (intencional para esta etapa)
 */
const tasks: Task[] = [];

/**
 * Obtener tareas
 */
export function getTasks(): Task[] {
  return tasks;
}

/**
 * Crear tarea
 */
export function createTask(title: string): Task {
  const task: Task = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.unshift(task);

  return task;
}

/**
 * Eliminar tarea
 */
export function deleteTask(taskId: string): void {
  const index = tasks.findIndex((t) => t.id === taskId);

  if (index === -1) {
    throw new Error("Task not found");
  }

  tasks.splice(index, 1);
}
