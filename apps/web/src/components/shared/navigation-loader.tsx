"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useUIStore } from "@/stores/ui.store";

export function NavigationLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isNavigating = useUIStore((s) => s.isNavigating);
  const endNavigation = useUIStore((s) => s.endNavigation);

  // ⬅️ Cuando la ruta cambia, terminamos navegación
  useEffect(() => {
    endNavigation();
  }, [pathname, searchParams, endNavigation]);

  if (!isNavigating) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "#449ffb",
        zIndex: 50,
      }}
    />
  );
}
