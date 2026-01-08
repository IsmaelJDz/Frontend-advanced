import { useQueryClient } from "@tanstack/react-query";
import { getTasks } from "../api/queries";

export function usePrefetchTasks() {
  const queryClient = useQueryClient();

  return () => {
    queryClient.prefetchQuery({
      queryKey: ["tasks"],
      queryFn: getTasks,
    });
  };
}
