export default function TasksLoading() {
  return (
    <div>
      <ul style={{ display: "grid", gap: 12 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className="skeleton" />
        ))}
      </ul>
    </div>
  );
}
