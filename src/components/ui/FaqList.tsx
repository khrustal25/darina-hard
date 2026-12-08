import type { FaqItem } from "@/types/content";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-graphite/15">
      {items.map((item) => (
        <details key={item.id} className="group border-b border-graphite/15">
          <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-left text-[15px] text-graphite">
            <span>{item.question}</span>
            <span className="font-display text-2xl leading-none text-graphite transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-sm leading-7 text-taupe">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
