"use client";

import Link from "next/link";
import { useTransition } from "react";
import { useUIStore } from "@/stores/ui.store";

type Props = {
  href: string;
  children: React.ReactNode;
};

export function TransitionLink({ href, children }: Props) {
  const [, startTransition] = useTransition();
  const startNavigation = useUIStore((s) => s.startNavigation);

  return (
    <Link
      href={href}
      onClick={(e) => {
        e.preventDefault();

        startTransition(() => {
          startNavigation();
          window.location.href = href;
        });
      }}
    >
      {children}
    </Link>
  );
}
