"use client";

type RetryButtonProps = {
  onRetry: () => void;
  label?: string;
  isLoading?: boolean;
};

export function RetryButton({
  onRetry,
  label = "Reintentar",
  isLoading = false,
}: RetryButtonProps) {
  return (
    <button
      onClick={onRetry}
      disabled={isLoading}
      className="
        px-4 py-2 rounded
        bg-black text-white
        disabled:opacity-50
        disabled:cursor-not-allowed
      "
    >
      {isLoading ? "Reintentando..." : label}
    </button>
  );
}
