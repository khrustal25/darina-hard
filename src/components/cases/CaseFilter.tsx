"use client";

import { useMemo, useState } from "react";
import { caseCategoryLabel, caseCategoryOrder } from "@/data/cases";
import type { CaseCategory, CaseStudy } from "@/types/content";
import { cn } from "@/lib/cn";

export function CaseFilter({
  cases,
  value,
  onChange,
}: {
  cases: CaseStudy[];
  value: CaseCategory | "all";
  onChange: (value: CaseCategory | "all") => void;
}) {
  const categories = useMemo(
    () => caseCategoryOrder.filter((category) => cases.some((item) => item.category === category)),
    [cases],
  );

  if (categories.length < 2) return null;

  const options: Array<CaseCategory | "all"> = ["all", ...categories];

  return (
    <div role="toolbar" aria-label="Фильтр кейсов" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = option === value;
        const label = option === "all" ? "Все" : caseCategoryLabel[option];
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            className={cn(
              "min-h-11 border px-4 text-[11px] tracking-[0.16em] uppercase transition-colors",
              selected ? "border-[#7a5134] bg-[#7a5134] text-ivory" : "border-graphite/15 text-taupe hover:border-[#7a5134] hover:text-graphite",
            )}
            onClick={() => onChange(option)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function useCaseFilter(cases: CaseStudy[]) {
  const [value, setValue] = useState<CaseCategory | "all">("all");
  const visible = value === "all" ? cases : cases.filter((item) => item.category === value);
  return { value, setValue, visible };
}
