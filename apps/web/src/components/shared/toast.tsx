"use client";

import { useEffect, useState } from "react";
import { useUIStore } from "@/stores/ui.store";

export function Toast() {
  const [mounted, setMounted] = useState(false);
  const toast = useUIStore((s) => s.toast);
  const clearToast = useUIStore((s) => s.clearToast);

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  useEffect(() => {
    if (!toast || !toast.autoHide) return;

    const duration = toast.duration || 3000; // 3 segundos por defecto
    const timer = setTimeout(() => {
      clearToast();
    }, duration);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!mounted || !toast) return null;

  const { title, description, variant = "error", action } = toast;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        maxWidth: 320,
        padding: "16px",
        borderRadius: 8,
        background: variant === "success" ? "#16a34a" : "#dc2626",
        color: "white",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      }}
    >
      <strong style={{ display: "block", marginBottom: 4 }}>{title}</strong>

      {description && <p style={{ fontSize: 14, opacity: 0.9 }}>{description}</p>}

      {action && (
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button
            onClick={() => {
              action.onClick();
              clearToast();
            }}
            style={{
              background: "white",
              color: "#111",
              borderRadius: 4,
              padding: "4px 8px",
              fontSize: 13,
            }}
          >
            {action.label}
          </button>

          <button
            onClick={clearToast}
            style={{
              background: "transparent",
              color: "white",
              fontSize: 13,
              opacity: 0.8,
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
