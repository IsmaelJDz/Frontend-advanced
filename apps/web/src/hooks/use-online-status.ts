import { useEffect, useState } from "react";

export function useOnlineStatus() {
  // Estado inicial siempre true para evitar problemas de hidratación
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Sincronizar con el estado real del navegador
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
