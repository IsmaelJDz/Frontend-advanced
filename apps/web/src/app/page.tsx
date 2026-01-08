/**
 * Home page (Server Component)
 * No usa "use client", se renderiza en el servidor
 */

// import { redirect } from "next/navigation";

// export default function HomePage() {
//   redirect("/tasks");
// }

// "use client";

// import { useTasksClient } from "@/modules/tasks/hooks/use-task";
// import { useTaskMutations } from "@/hooks/use-task-mutation";
// import { useState } from "react";

// export default function TasksPage() {
//   const { data: tasks } = useTasksClient();
//   const { createTaskMutation, deleteTaskMutation } = useTaskMutations();

//   const [title, setTitle] = useState("");

//   return (
//     <div className="space-y-4">
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           createTaskMutation.mutate(title);
//           setTitle("");
//         }}
//       >
//         <input
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           placeholder="Nueva tarea"
//           className="border px-3 py-2"
//         />
//       </form>

//       <ul className="space-y-2">
//         {tasks?.map((task) => (
//           <li key={task.id} className="flex justify-between items-center">
//             <span>{task.title}</span>

//             <button
//               onClick={() => deleteTaskMutation.mutate(task.id)}
//               className="text-red-500"
//             >
//               Eliminar
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

"use client";

import { useTasksClient } from "@/modules/tasks/hooks/use-task";
import { useTaskMutations } from "@/hooks/use-task-mutation";
import { TaskCreateForm } from "@/modules/tasks/components/task-create-form";

export default function TasksPage() {
  const { data: tasks, isLoading } = useTasksClient();
  const { deleteTaskMutation } = useTaskMutations();

  return (
    <div className="space-y-6 p-5">
      <TaskCreateForm />

      {isLoading ? (
        <p className="text-center text-gray-500">Cargando tareas...</p>
      ) : tasks && tasks.length === 0 ? (
        <p className="text-center text-gray-500">No hay tareas</p>
      ) : (
        <ul className="space-y-2">
          {tasks?.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between rounded-md border px-3 py-2 transition-all duration-200"
            >
              <span className="text-sm">{task.title}</span>

              <button
                onClick={() => deleteTaskMutation.mutate(task.id)}
                disabled={deleteTaskMutation.isPending}
                className="text-sm text-red-500 transition hover:underline disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleteTaskMutation.isPending ? "Eliminando…" : "Eliminar"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
