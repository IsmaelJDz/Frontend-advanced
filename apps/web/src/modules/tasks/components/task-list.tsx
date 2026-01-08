// "use client";

// import { useTasksServer } from "../hooks/use-task";
// import { useUIStore } from "@/stores/ui.store";

// export function TaskList() {
//   const { data } = useTasksServer();

//   const showToast = useUIStore((s) => s.showToast);

//   // ejemplo
//   showToast({
//     type: "success",
//     message: "Tasks loaded successfully",
//   });

//   return (
//     <ul>
//       {data!.map((task) => (
//         <li key={task.id}>{task.title}</li>
//       ))}
//     </ul>
//   );
// }

"use client";

import { TaskSkeleton } from "@/modules/tasks/components/task-skeleton";
import TaskLoading from "@/app/tasks/loading";
import { useTasksServer, useTasksClient } from "../hooks/use-task";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export function TaskList() {
  //const [mounted, setMounted] = useState(false);
  //const { reset } = useQueryErrorResetBoundary();

  const { data, isLoading, isError } = useTasksClient();

  // useEffect(() => {
  //   queueMicrotask(() => setMounted(true));
  // }, []);

  if (isLoading) {
    return <TaskLoading />;
  }

  if (isError) {
    return (
      <div style={{ padding: 24 }}>
        <h3>We couldn’t load your tasks</h3>
        <p style={{ opacity: 0.7 }}>Please check your connection or try again.</p>
      </div>
    );
  }

  // Si hay error PERO tenemos datos cacheados (offline)
  return (
    <div className="space-y-4">
      {" "}
      {data && data.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No hay tareas</p>
      ) : (
        <ul className="space-y-2 border-t border-b pt-4 pb-4 mt-3.5">
          <p>Tareas</p>
          {data?.map((task) => (
            <li key={task.id} className="border rounded p-3">
              {task.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
