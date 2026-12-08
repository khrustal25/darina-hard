import { formatPrice } from "@/lib/format";
import type { PriceLine } from "@/types/content";

export function Ledger({
  items,
  tone = "light",
}: {
  items: PriceLine[];
  tone?: "light" | "dark";
}) {
  const line = tone === "dark" ? "border-ivory/20" : "border-graphite/15";
  const title = tone === "dark" ? "text-ivory" : "text-graphite";
  const note = tone === "dark" ? "text-ivory/65" : "text-taupe";

  return (
    <dl className={`border-t ${line}`}>
      {items.map((item) => (
        <div
          key={item.id}
          className={`grid gap-2 border-b py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8 ${line}`}
        >
          <dt className="min-w-0">
            <span className={`block text-[15px] leading-6 ${title}`}>{item.title}</span>
            {item.note ? <span className={`mt-1 block text-sm leading-6 ${note}`}>{item.note}</span> : null}
          </dt>
          <dd className={`font-display text-[2rem] leading-none font-light ${title}`}>
            {formatPrice(item.price)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
