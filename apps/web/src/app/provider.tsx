"use client";

import { ReactQueryProvider } from "@/lib/react-query-provider";
import { initNetworkListener } from "@/lib/network";
import { OfflineBanner } from "@/components/feedback/offline-banner";
import { useEffect } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initNetworkListener();
  }, []);

  return (
    <ReactQueryProvider>
      {children}
      <OfflineBanner />
    </ReactQueryProvider>
  );
}
