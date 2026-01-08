"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useUIStore } from "@/stores/ui.store";

/**
 * Hook que detecta cambios de navegación en Next.js App Router
 * y actualiza el estado de navegación en el UI store
 */
export function useNavigationEvents() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { startNavigation, endNavigation } = useUIStore();

  useEffect(() => {
    // Al cambiar la ruta, finalizar la navegación
    endNavigation();
  }, [pathname, searchParams, endNavigation]);

  useEffect(() => {
    // Interceptar clics en links para iniciar el loader
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (anchor && anchor.href && anchor.target !== "_blank") {
        const url = new URL(anchor.href);

        // Solo activar si es navegación interna y diferente a la ruta actual
        if (url.origin === window.location.origin && url.pathname !== pathname) {
          startNavigation();
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname, startNavigation]);
}
