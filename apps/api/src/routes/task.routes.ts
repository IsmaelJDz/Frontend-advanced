import { Router } from "express";
import {
  getTasksHandler,
  createTaskHandler,
  deleteTaskHandler,
} from "../controllers/task.controller";

const router = Router();

router.get("/", getTasksHandler);
router.post("/", createTaskHandler);
router.delete("/:taskId", deleteTaskHandler);

export { router as taskRoutes };
