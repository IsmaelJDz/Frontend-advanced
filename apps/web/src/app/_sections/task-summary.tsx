import { getUserSummary } from "@/services/task-summary";

export async function TaskSummarySection() {
  const user = await getUserSummary();

  return (
    <section className="mb-3 border p-4 rounded">
      <h2>User</h2>
      <p>{user.name}</p>
      <p>{user.role}</p>
    </section>
  );
}
