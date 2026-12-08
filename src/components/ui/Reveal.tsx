"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/cn";

function subscribe() {
  return () => {};
}

function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

/**
 * Лёгкое появление блока без Framer Motion —
 * без рассинхрона SSR/клиента, который ломал клики в мобильном меню.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const isClient = useIsClient();

  return (
    <div
      className={cn(
        className,
        isClient && "motion-safe:animate-[reveal-up_0.7s_cubic-bezier(0.22,1,0.36,1)_both]",
      )}
      style={isClient && delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
