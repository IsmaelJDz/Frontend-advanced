import { RetryButton } from "./retry-button";

export function ErrorState({
  message,
  onRetry,
  isRetrying = false,
}: {
  message: string;
  onRetry?: () => void;
  isRetrying?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-10">
      <p className="text-red-500">{message}</p>

      {onRetry && <RetryButton onRetry={onRetry} isLoading={isRetrying} />}
    </div>
  );
}
