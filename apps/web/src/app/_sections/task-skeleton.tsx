export function TasksSkeleton() {
  return (
    <ul className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <li key={i} className="h-16 rounded-lg bg-muted animate-pulse" />
      ))}
    </ul>
  );
}
