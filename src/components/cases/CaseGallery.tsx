"use client";

import { CaseCard, caseFrame } from "@/components/cases/CaseCard";
import { CaseFilter, useCaseFilter } from "@/components/cases/CaseFilter";
import type { CaseStudy } from "@/types/content";
import { cn } from "@/lib/cn";

export function CaseGallery({ cases, label = "Кейсы" }: { cases: CaseStudy[]; label?: string }) {
  const filter = useCaseFilter(cases);
  if (cases.length === 0) return null;

  return (
    <div>
      <CaseFilter cases={cases} value={filter.value} onChange={filter.setValue} />
      {filter.visible.length === 0 ? (
        <p className="mt-8 text-sm leading-7 text-taupe">В этой категории работ пока нет.</p>
      ) : (
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 md:items-start" aria-label={label}>
          {filter.visible.map((item, index) => (
            <li key={item.id} className={cn("min-w-0", caseFrame(index).span)}>
              <CaseCard item={item} index={index} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
