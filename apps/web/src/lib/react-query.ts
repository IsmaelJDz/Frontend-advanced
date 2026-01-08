import { QueryClient } from "@tanstack/react-query";

/**
 * Crea una instancia global de QueryClient
 * Esta es la "cerebro" del server-state
 */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Tiempo en el que los datos se consideran "fresh"
        staleTime: 1000 * 60, // 1 minuto

        // Evita refetch innecesario al cambiar de tab
        refetchOnWindowFocus: false,

        // Reintentos controlados (UX + resiliencia)
        retry: 2,
        retryDelay: (attempt) => Math.min(1000 * attempt, 3000),
      },
    },
  });
}
