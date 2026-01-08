// "use client";

// import { Suspense } from "react";
// import { TaskList } from "@/modules/tasks/components/task-list";
// import { TaskSkeleton } from "@/modules/tasks/components/task-skeleton";

// export default function TasksPage() {
//   return (
//     <main style={{ padding: 24 }}>
//       <h1>Tasks</h1>

//       <Suspense fallback={<TaskSkeleton />}>
//         <TaskList />
//       </Suspense>
//     </main>
//   );
// }

import { Suspense } from "react";
import { TaskList } from "@/modules/tasks/components/task-list";

import { TaskListSection } from "../_sections/task-list";
import { TaskStatsSection } from "../_sections/task-stats";
import { TaskSummarySection } from "../_sections/task-summary";
import { TasksSkeleton } from "../_sections/task-skeleton";

import { TasksHeader } from "../_sections/task-header";

export default function TasksPage() {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>Tasks</h1>

      <TasksHeader />

      {/* Suspense a nivel de sección */}
      <Suspense fallback={<TasksSkeleton />}>
        <TaskList />
      </Suspense>

      {/* <Suspense fallback={<p>Cargando tareas...</p>}>
        <TaskListSection />
      </Suspense>

      <Suspense fallback={<p>Cargando estadísticas...</p>}>
        <TaskStatsSection />
      </Suspense>

      <Suspense fallback={<p>Cargando usuario...</p>}>
        <TaskSummarySection />
      </Suspense> */}
    </div>
  );
}
