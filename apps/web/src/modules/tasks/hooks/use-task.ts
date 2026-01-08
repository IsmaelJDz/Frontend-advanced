import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { getTasks } from "../api/queries";

export function useTasksClient() {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
    retryDelay: (attempt) => Math.min(1000 * attempt, 3000),
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos de caché
  });
}

export function useTasksServer() {
  return useSuspenseQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * attempt, 3000),
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos de caché
  });
}
