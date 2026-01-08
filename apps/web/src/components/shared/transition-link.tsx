"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useUIStore } from "@/stores/ui.store";

type Props = {
  href: string;
  children: React.ReactNode;
};

export function TransitionLink({ href, children }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const startNav = useUIStore((s) => s.startNavigation);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault(); // ⬅️ IMPORTANTE: bloqueamos Link default

    startNav();

    startTransition(() => {
      router.push(href);
    });
  }

  return (
    <a href={href} onClick={handleClick} style={{ cursor: "pointer" }}>
      {children}
    </a>
  );
}
