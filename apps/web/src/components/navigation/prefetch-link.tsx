"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

type Props = {
  href: string;
  onPrefetch?: () => void;
  children: React.ReactNode;
};

export function PrefetchLink({ href, onPrefetch, children }: Props) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  return (
    <Link
      href={href}
      prefetch={false} // 👈 control total
      onMouseEnter={() => {
        onPrefetch?.();
      }}
      onClick={(e) => {
        e.preventDefault();

        startTransition(() => {
          router.push(href);
        });
      }}
    >
      {children}
    </Link>
  );
}
