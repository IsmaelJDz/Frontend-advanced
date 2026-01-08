let online = true;

export function initNetworkListener() {
  if (typeof window === "undefined") return;

  online = navigator.onLine;

  window.addEventListener("online", () => {
    online = true;
  });

  window.addEventListener("offline", () => {
    online = false;
  });
}

export function isOnline() {
  return online;
}
