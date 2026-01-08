export async function getUserSummary() {
  await new Promise((r) => setTimeout(r, 1000));

  return {
    name: "Ismael",
    role: "Frontend Engineer",
  };
}
