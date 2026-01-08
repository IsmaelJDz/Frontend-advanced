"use client";

import { useEffect, useState } from "react";
import { useOnlineStatus } from "@/hooks/use-online-status";

export function OfflineBanner() {
  const [mounted, setMounted] = useState(false);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    // Diferir el setState para evitar renders en cascada
    queueMicrotask(() => setMounted(true));
  }, []);

  // No renderizar nada hasta que esté montado en el cliente
  if (!mounted || isOnline) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-yellow-500 text-black text-center py-2 text-sm border-t border-yellow-700">
      ⚠️ Sin conexión. Mostrando información guardada.
    </div>
  );
}
