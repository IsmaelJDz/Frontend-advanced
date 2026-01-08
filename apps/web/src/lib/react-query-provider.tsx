"use client";

import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import { createQueryClient } from "./react-query";

export function ReactQueryProvider({ children }: { children: React.ReactNode }) {
  // useState para mantener UNA sola instancia en el cliente
  const [queryClient] = useState(() => createQueryClient());

  const [persister] = useState(() =>
    typeof window !== "undefined"
      ? createSyncStoragePersister({
          storage: window.localStorage,
          key: "TASKFLOW_CACHE",
        })
      : undefined,
  );

  // Si no hay persister (SSR), usar provider normal
  if (!persister) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  }

  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{
        persister,
        maxAge: 1000 * 60 * 60 * 24, // 24 horas
      }}
    >
      {children}
    </PersistQueryClientProvider>
  );
}
