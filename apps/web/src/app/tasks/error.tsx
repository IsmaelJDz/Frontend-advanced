"use client";

import { useEffect } from "react";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function TasksError({ error, reset }: Props) {
  useEffect(() => {
    // Aquí más adelante conectaremos observabilidad (Sprint 2.2)
    console.error("Tasks error:", error);
  }, [error]);

  return (
    <div
      style={{
        padding: 24,
        borderRadius: 8,
        border: "1px solid #fca5a5",
        background: "#fff5f5",
      }}
    >
      <h2 style={{ fontSize: 18, marginBottom: 8 }}>
        Ocurrió un problema al cargar las tareas
      </h2>

      <p style={{ marginBottom: 16, color: "#7f1d1d" }}>
        No pudimos obtener la información. Intenta nuevamente.
      </p>

      <button
        onClick={reset}
        style={{
          padding: "8px 12px",
          borderRadius: 6,
          background: "#dc2626",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Reintentar
      </button>
    </div>
  );
}
