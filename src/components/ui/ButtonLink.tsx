import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "border border-[#7a5134] bg-[#7a5134] text-ivory hover:border-[#684328] hover:bg-[#684328]",
  secondary:
    "border border-[#7a5134] bg-transparent text-[#7a5134] hover:border-[#7a5134] hover:bg-[#7a5134] hover:text-ivory",
  inverse:
    "border border-ivory bg-ivory text-espresso hover:border-[#7a5134] hover:bg-[#7a5134] hover:text-ivory",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center px-6 text-center text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function buttonClass(variant: keyof typeof variants = "primary", className?: string) {
  return cn(
    "inline-flex min-h-12 items-center justify-center px-6 text-center text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
}
