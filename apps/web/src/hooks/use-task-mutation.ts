import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask, deleteTask } from "@/services/task.api";
import { Task } from "@/types/task";
import { showToast } from "@/hooks/use-toast";
import { normalizeError } from "@/lib/errors";

/**
 * Mutations PRO con optimistic updates
 */
export function useTaskMutations() {
  const queryClient = useQueryClient();

  /**
   * ➕ CREATE TASK (Optimistic)
   */
  const createTaskMutation = useMutation({
    mutationFn: createTask,

    onMutate: async (title: string) => {
      // 1️⃣ Cancelar queries en vuelo
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      // 2️⃣ Snapshot del estado previo
      const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);

      // 3️⃣ Optimistic update
      const optimisticTask: Task = {
        id: `temp-${Date.now()}`,
        title,
        completed: false,
        createdAt: new Date().toISOString(),
      };

      queryClient.setQueryData<Task[]>(["tasks"], (old) =>
        old ? [optimisticTask, ...old] : [optimisticTask],
      );

      // 4️⃣ Retornamos contexto para rollback
      return { previousTasks };
    },

    onSuccess: (msj) => {
      // Invalidar inmediatamente después del éxito
      queryClient.invalidateQueries({ queryKey: ["tasks"] });

      showToast({
        title: "Successfully created task",
        variant: "success",
        description: `Created: ${msj.title}`,
        autoHide: true,
        duration: 3000,
      });
    },

    onError: (_error, _title, context) => {
      // 🔴 Rollback si falla
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }

      const err = normalizeError(_error);

      showToast({
        title: "Could not create task",
        variant: "error",
        description: err.message,
        actionLabel: "Retry",
        onAction: () => {
          // retry explícito
          createTask(context!.previousTasks![0].title);
        },
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  /**
   * ❌ DELETE TASK (Optimistic)
   */
  const deleteTaskMutation = useMutation({
    mutationFn: deleteTask,

    onMutate: async (taskId: string) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);

      queryClient.setQueryData<Task[]>(["tasks"], (old) =>
        old?.filter((task) => task.id !== taskId),
      );

      return { previousTasks };
    },

    onSuccess: () => {
      // Invalidar inmediatamente después del éxito
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (_error, _taskId, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(["tasks"], context.previousTasks);
      }

      const err = normalizeError(_error);

      showToast({
        title: "Could not delete task",
        variant: "error",
        description: err.message,
        actionLabel: "Retry",
        onAction: () => {
          // retry explícito
          deleteTask(context!.previousTasks![0].id);
        },
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  return {
    createTaskMutation,
    deleteTaskMutation,
  };
}
