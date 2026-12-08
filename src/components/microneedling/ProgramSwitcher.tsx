"use client";

import { useState, type KeyboardEvent } from "react";
import { Ledger } from "@/components/ui/Ledger";
import type { NeedleProgram } from "@/types/content";
import { cn } from "@/lib/cn";

export function ProgramSwitcher({ programs }: { programs: NeedleProgram[] }) {
  const [activeId, setActiveId] = useState(programs[0]?.id ?? "");
  const active = programs.find((item) => item.id === activeId) ?? programs[0];

  if (!active) return null;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = programs.findIndex((item) => item.id === activeId);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = programs[(current + direction + programs.length) % programs.length];
    setActiveId(next.id);
    document.getElementById(`needle-tab-${next.id}`)?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Форматы микронидлинга"
        className="flex flex-wrap gap-x-1 border-b border-graphite/15"
        onKeyDown={onKeyDown}
      >
        {programs.map((program) => {
          const selected = program.id === active.id;
          return (
            <button
              key={program.id}
              id={`needle-tab-${program.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`needle-panel-${program.id}`}
              tabIndex={selected ? 0 : -1}
              className={cn(
                "min-h-12 shrink-0 border-b px-3 text-[12px] tracking-[0.14em] uppercase transition-colors",
                selected ? "border-oak text-graphite" : "border-transparent text-taupe hover:text-graphite",
              )}
              onClick={() => setActiveId(program.id)}
            >
              {program.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`needle-panel-${active.id}`}
        aria-labelledby={`needle-tab-${active.id}`}
        className="pt-8"
      >
        <h3 className="font-display text-4xl font-light text-graphite uppercase">{active.title}</h3>
        <p className="mt-3 text-sm text-taupe">{active.description}</p>
        <div className="mt-8">
          <Ledger items={active.rows} />
        </div>
      </div>
    </div>
  );
}
