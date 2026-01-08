"use client";

import Link from "next/link";
import { usePrefetchTasks } from "@/modules/tasks/hooks/use-prefetch-task";

export function TasksLink() {
  const prefetchTasks = usePrefetchTasks();

  return (
    <Link href="/tasks" onMouseEnter={prefetchTasks}>
      Go to Tasks
    </Link>
  );
}
