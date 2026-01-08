import { useUIStore } from "@/stores/ui.store";

export function showToast(options: {
  message?: string;
  title: string;
  variant: "error" | "success";
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  autoHide?: boolean;
  duration?: number;
}) {
  const { showToast } = useUIStore.getState();

  showToast({
    message: options.title,
    title: options.title,
    description: options.description,
    variant: options.variant || "error",
    autoHide: options.autoHide,
    duration: options.duration,
    action: options.actionLabel
      ? {
          label: options.actionLabel,
          onClick: options.onAction!,
        }
      : undefined,
  });
}
