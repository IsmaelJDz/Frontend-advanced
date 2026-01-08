"use client";

import { useUIStore } from "@/stores/ui.store";

export function NavigationProgress() {
  const isNavigating = useUIStore((s) => s.isNavigating);

  if (!isNavigating) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: 2,
        width: "100%",
        background: "linear-gradient(90deg, #000, #999)",
        animation: "loading 1.2s linear infinite",
        zIndex: 1000,
      }}
    />
  );
}
