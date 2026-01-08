import { getTaskStats } from "@/services/task-stats";

export async function TaskStatsSection() {
  const stats = await getTaskStats();

  return (
    <section className="mb-3 border p-4 rounded">
      <h2>Stats</h2>
      <p>Total: {stats.total}</p>
      <p>Completed: {stats.completed}</p>
    </section>
  );
}
