import { useQueryClient } from "@tanstack/react-query";
import { getTasks } from "@/modules/tasks/api/queries";

export function usePrefetchTasks() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.prefetchQuery({
      queryKey: ["tasks"],
      queryFn: getTasks,
      staleTime: 1000 * 60 * 5, // 5 minutos (igual que useTasksClient)
    });
  };
}
