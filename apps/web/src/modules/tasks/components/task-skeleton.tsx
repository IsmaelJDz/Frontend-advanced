export function TaskSkeleton() {
  return (
    <ul>
      {Array.from({ length: 3 }).map((_, i) => (
        <li
          key={i}
          style={{
            height: 20,
            marginBottom: 12,
            background: "#e5e7eb",
            borderRadius: 4,
            animation: "pulse 1.5s infinite",
          }}
        />
      ))}
    </ul>
  );
}
