export async function getTaskStats() {
  await new Promise((r) => setTimeout(r, 1500));

  return {
    total: 2,
    completed: 1,
  };
}
