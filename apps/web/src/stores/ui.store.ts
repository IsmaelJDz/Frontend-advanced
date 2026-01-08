import { create } from "zustand";

type ToastType = "success" | "error";

type Toast = {
  message: string;
  title: string;
  description?: string;
  variant?: ToastType;
  action?: ToastAction;
  autoHide?: boolean;
  duration?: number; // en milisegundos
};

type ToastAction = {
  label: string;
  onClick: () => void;
};

type UIState = {
  isNavigating: boolean;
  toast: Toast | null;

  startNavigation: () => void;
  endNavigation: () => void;

  showToast: (toast: Toast) => void;
  clearToast: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  isNavigating: false,
  toast: null,

  startNavigation: () => set({ isNavigating: true }),
  endNavigation: () => set({ isNavigating: false }),

  showToast: (toast) => set({ toast }),
  clearToast: () => set({ toast: null }),
}));
