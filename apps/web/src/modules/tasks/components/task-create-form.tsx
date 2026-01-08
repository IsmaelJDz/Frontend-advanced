"use client";

import { useState } from "react";
import { useTaskMutations } from "@/hooks/use-task-mutation";
import { Input } from "@/components/shared/input";
import { Button } from "@/components/shared/button";

export function TaskCreateForm() {
  const [title, setTitle] = useState("");
  const { createTaskMutation } = useTaskMutations();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) return;

    createTaskMutation.mutate(title);
    setTitle("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-lg border bg-white p-3 shadow-sm"
    >
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Escribe una nueva tarea…"
        disabled={createTaskMutation.isPending}
      />
      {/* <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Escribe una nueva tarea…"
        disabled={isLoading}
        name="task-title"
        className="
          flex-1
          bg-transparent
          outline-none
          text-sm
          placeholder:text-gray-400
        "
      /> */}

      {/* <button
        type="submit"
        disabled={isLoading}
        className="
          rounded-md
          bg-black
          px-3
          py-1.5
          text-sm
          text-white
          transition
          hover:bg-gray-800
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
      >
        {isLoading ? "Agregando…" : "Agregar"}
      </button> */}
      <Button type="submit" disabled={createTaskMutation.isPending}>
        {createTaskMutation.isPending ? "Agregando…" : "Agregar"}
      </Button>
    </form>
  );
}
