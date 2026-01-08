import { getTasks } from "@/services/task-list";

export async function TaskListSection() {
  const tasks = await getTasks();

  return (
    <section className="mb-3 border p-4 rounded">
      <h2>Tasks</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </section>
  );
}
