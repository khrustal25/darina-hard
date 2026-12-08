import Link from "next/link";
import { cn } from "@/lib/cn";

export function BrandMark({
  className,
  tone = "graphite",
}: {
  className?: string;
  tone?: "graphite" | "ivory";
}) {
  return (
    <Link
      href="/"
      className={cn(
        "text-[13px] font-medium tracking-[0.28em] uppercase sm:text-sm sm:tracking-[0.32em]",
        tone === "ivory" ? "text-ivory" : "text-graphite",
        className,
      )}
    >
      DARINA HARD
    </Link>
  );
}
