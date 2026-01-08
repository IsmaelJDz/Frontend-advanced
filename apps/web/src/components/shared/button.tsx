"use client";

import { cn } from "@/utils/cn";
import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "danger";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, ...props }: Props) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium transition",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variant === "primary" && "bg-black text-white hover:bg-gray-800",
        variant === "ghost" && "text-gray-700 hover:bg-gray-100",
        variant === "danger" && "text-red-500 hover:bg-red-50",
        className,
      )}
    />
  );
}
