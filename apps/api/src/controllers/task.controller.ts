import { Request, Response } from "express";
import * as taskService from "../services/task.service";

/**
 * GET /tasks
 */
export function getTasksHandler(_req: Request, res: Response) {
  const tasks = taskService.getTasks();
  res.json(tasks);
}

/**
 * POST /tasks
 */
export function createTaskHandler(req: Request, res: Response) {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const task = taskService.createTask(title);

  res.status(201).json(task);
}

/**
 * DELETE /tasks/:taskId
 */
export function deleteTaskHandler(req: Request, res: Response) {
  const { taskId } = req.params;

  if (!taskId) {
    return res.status(400).json({
      message: "Task ID is required",
    });
  }

  try {
    taskService.deleteTask(taskId);
    res.status(204).send();
  } catch {
    res.status(404).json({
      message: "Task not found",
    });
  }
}
