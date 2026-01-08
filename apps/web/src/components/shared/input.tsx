"use client";

import { InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-md border px-3 py-2 text-sm outline-none",
        "border-gray-300 focus:border-black focus:ring-1 focus:ring-black",
        "placeholder:text-gray-400",
        className,
      )}
    />
  );
}
