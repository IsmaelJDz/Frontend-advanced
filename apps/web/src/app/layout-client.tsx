"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUIStore } from "@/stores/ui.store";
import { NavigationLoader } from "@/components/shared/navigation-loader";

export function LayoutClient() {
  const pathname = usePathname();
  const endNavigation = useUIStore((s) => s.endNavigation);

  useEffect(() => {
    endNavigation();
  }, [pathname, endNavigation]);

  return (
    <>
      <NavigationLoader />
    </>
  );
}
