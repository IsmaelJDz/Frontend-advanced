import { fetcher } from "@/lib/fetcher";
import { TasksSchema } from "../schema";
import type { Task } from "../types";

export async function getTasks(): Promise<Task[]> {
  await new Promise((r) => setTimeout(r, 2000));

  // Nota: nextjs API routes se montan en /api
  // const data = await fetcher<unknown>("/api/tasks");
  const data = await fetcher<unknown>("/tasks");

  // Validación runtime
  const parsed = TasksSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error("Invalid tasks data shape");
  }

  return parsed.data;
}
