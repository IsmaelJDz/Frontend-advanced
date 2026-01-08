"use client";

import { TransitionLink } from "./transition-link";
import { PrefetchLink } from "@/components/navigation/prefetch-link";
import { usePrefetchTasks } from "@/hooks/use-prefetch-tasks";

export function Header() {
  const prefetchTasks = usePrefetchTasks();

  return (
    <header
      style={{
        padding: 16,
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        gap: 16,
      }}
    >
      <PrefetchLink href="/tasks" onPrefetch={prefetchTasks}>
        Tasks
      </PrefetchLink>
      <TransitionLink href="/">Home</TransitionLink>
    </header>
  );
}
