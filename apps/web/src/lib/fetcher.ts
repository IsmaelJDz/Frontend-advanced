import { isOnline } from "./network";

/**
 * Opciones extendidas para el fetcher
 * Separamos auth, headers y config base
 */
type FetcherOptions = RequestInit & {
  token?: string;
  retry?: number;
};

/**
 * Fetcher centralizado para toda la app
 * - Maneja headers
 * - Maneja errores
 * - Sirve como punto único para métricas y observabilidad
 */
export async function fetcher<T>(url: string, options: FetcherOptions = {}): Promise<T> {
  if (typeof window !== "undefined" && !isOnline()) {
    throw {
      status: "OFFLINE",
      message: "No internet connection",
    };
  }

  const { token, headers, retry = 2, ...rest } = options;

  let fullUrl = url;

  // Si la URL ya es absoluta, usarla tal cual
  if (!url.startsWith("http")) {
    // Para rutas internas de Next.js (/api/*)
    if (url.startsWith("/api/")) {
      // En el servidor, necesitamos URL absoluta
      if (typeof window === "undefined") {
        const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
        const host = process.env.VERCEL_URL || "localhost:3000";
        fullUrl = `${protocol}://${host}${url}`;
      }
      // En el cliente, la ruta relativa funciona bien
      else {
        fullUrl = url;
      }
    }
    // Para otras rutas relativas, usar la URL base de la API externa
    else {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      fullUrl = `${baseUrl}${url}`;
    }
  }

  const res = await fetch(fullUrl, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
  });

  /**
   * Manejo de errores centralizado
   * Nunca devolvemos responses inconsistentes
   */
  if (!res.ok) {
    let errorMessage = "Unexpected error";

    try {
      const body = await res.json();
      errorMessage = body?.message ?? errorMessage;
    } catch (error) {
      if (retry > 0) {
        await new Promise((r) => setTimeout(r, 800));
        return fetcher(url, { ...options, retry: retry - 1 });
      }

      throw error;
    }

    throw {
      status: res.status,
      message: errorMessage,
    };
  }

  /**
   * Si la respuesta es 204 (No Content)
   * evitamos llamar res.json()
   */
  if (res.status === 204) {
    return null as T;
  }

  return res.json();
}
