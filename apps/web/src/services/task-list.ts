export async function getTasks() {
  await new Promise((r) => setTimeout(r, 2000));

  return [
    { id: "1", title: "Learn Streaming SSR" },
    { id: "2", title: "Avoid Waterfalls" },
  ];
}
