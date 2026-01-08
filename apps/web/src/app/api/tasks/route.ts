import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: "1",
      title: "Learn Advanced Frontend",
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Build Senior Architecture",
      completed: true,
      createdAt: new Date().toISOString(),
    },
  ]);
}
