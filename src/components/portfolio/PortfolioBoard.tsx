"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { BeforeAfterPair } from "@/components/cases/BeforeAfterPair";
import { SiteImage } from "@/components/ui/SiteImage";
import { VideoGallery } from "@/components/video/VideoGallery";
import { caseCategoryLabel, caseCategoryOrder } from "@/data/cases";
import { hasBeforeAfter } from "@/lib/media";
import type { CaseCategory, CaseStudy, PortfolioWork, VideoItem } from "@/types/content";
import { cn } from "@/lib/cn";

const tabs = [
  { id: "compare", label: "До / После" },
  { id: "works", label: "Готовые работы" },
  { id: "videos", label: "Видео процедур" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const frames = [
  { span: "md:col-span-7", aspect: "aspect-[3/4]" },
  { span: "md:col-span-5 md:mt-16", aspect: "aspect-[4/5]" },
  { span: "md:col-span-5", aspect: "aspect-[5/4]" },
  { span: "md:col-span-7 md:-mt-8", aspect: "aspect-[16/10]" },
];

function firstTabWithContent(cases: CaseStudy[], works: PortfolioWork[], videos: VideoItem[], category: CaseCategory | "all"): TabId {
  const match = (itemCategory: CaseCategory) => category === "all" || itemCategory === category;
  if (cases.some((item) => hasBeforeAfter(item) && match(item.category))) return "compare";
  if (works.some((item) => match(item.category))) return "works";
  if (videos.some((item) => match(item.category as CaseCategory))) return "videos";
  return "works";
}

export function PortfolioBoard({
  cases,
  works,
  videos,
  initialCategory = "all",
}: {
  cases: CaseStudy[];
  works: PortfolioWork[];
  videos: VideoItem[];
  initialCategory?: CaseCategory | "all";
}) {
  const [category, setCategory] = useState<CaseCategory | "all">(initialCategory);
  const [tab, setTab] = useState<TabId>(() => firstTabWithContent(cases, works, videos, initialCategory));
  const comparisons = cases.filter(hasBeforeAfter);
  const visibleCases = comparisons.filter((item) => category === "all" || item.category === category);
  const visibleWorks = works.filter((item) => category === "all" || item.category === category);
  const visibleVideos = videos.filter((item) => category === "all" || item.category === category);

  function changeCategory(next: CaseCategory | "all") {
    setCategory(next);
    setTab(firstTabWithContent(cases, works, videos, next));
  }

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = tabs.findIndex((item) => item.id === tab);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    setTab(next.id);
    document.getElementById(`portfolio-tab-${next.id}`)?.focus();
  }

  return (
    <div>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div role="tablist" aria-label="Разделы портфолио" className="flex flex-wrap gap-x-1 border-b border-graphite/15" onKeyDown={onTabKey}>
          {tabs.map((item) => {
            const selected = tab === item.id;
            return (
              <button
                key={item.id}
                id={`portfolio-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`portfolio-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                className={cn(
                  "min-h-12 border-b px-3 text-[12px] tracking-[0.14em] uppercase transition-colors",
                  selected ? "border-[#7a5134] text-graphite" : "border-transparent text-taupe hover:text-graphite",
                )}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div role="toolbar" aria-label="Фильтр по категории" className="flex flex-wrap gap-2">
          {(["all", ...caseCategoryOrder] as const).map((option) => {
            const selected = category === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                className={cn(
                  "min-h-11 border px-4 text-[11px] tracking-[0.16em] uppercase transition-colors",
                  selected ? "border-[#7a5134] bg-[#7a5134] text-ivory" : "border-graphite/15 text-taupe hover:border-[#7a5134] hover:text-graphite",
                )}
                onClick={() => changeCategory(option)}
              >
                {option === "all" ? "Все" : caseCategoryLabel[option]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-10" role="tabpanel" id={`portfolio-panel-${tab}`} aria-labelledby={`portfolio-tab-${tab}`}>
        {tab === "compare" ? <CompareList items={visibleCases} /> : null}
        {tab === "works" ? <WorkList items={visibleWorks} /> : null}
        {tab === "videos" ? <VideoList items={visibleVideos} /> : null}
      </div>
    </div>
  );
}

function CompareList({ items }: { items: CaseStudy[] }) {
  if (items.length === 0) {
    return <p className="max-w-xl text-[15px] leading-7 text-taupe">Сравнений «до / после» в этой категории пока нет. Откройте вкладку «Готовые работы» или «Видео процедур».</p>;
  }

  return (
    <ul className="space-y-16">
      {items.map((item, index) => {
        const flipped = index % 2 === 1;
        return (
          <li key={item.id} className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className={cn(flipped && "lg:order-2")}>
              {item.beforeImage && item.afterImage ? <BeforeAfterPair before={item.beforeImage} after={item.afterImage} /> : null}
            </div>
            <div className={cn(flipped && "lg:order-1")}>
              <p className="text-[11px] tracking-[0.22em] text-taupe uppercase">
                {caseCategoryLabel[item.category]}
                {item.resultStage ? ` / ${item.resultStage}` : ""}
              </p>
              <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-light text-graphite">{item.title}</h3>
              {item.description ? <p className="mt-4 max-w-md text-sm leading-7 text-taupe">{item.description}</p> : null}
              <Link href={`/cases/${item.slug}`} className="mt-6 inline-flex min-h-11 items-center text-[11px] tracking-[0.16em] text-graphite uppercase">
                Смотреть кейс
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function WorkList({ items }: { items: PortfolioWork[] }) {
  if (items.length === 0) {
    return <p className="max-w-xl text-[15px] leading-7 text-taupe">Готовых работ в этой категории пока нет.</p>;
  }

  return (
    <ul className="grid items-start gap-x-6 gap-y-12 md:grid-cols-12">
      {items.map((item, index) => (
        <li key={item.id} className={cn("min-w-0", frames[index % frames.length].span)}>
          <Link href={`/portfolio/${item.slug}`} className="group block">
            <span className="flex items-center justify-center bg-sand p-2 sm:p-3">
              <SiteImage
                src={item.image.src}
                alt={item.image.alt}
                tone="sand"
                fit="contain"
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="max-h-[72vh] transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </span>
            <span className="mt-5 block text-[11px] tracking-[0.22em] text-taupe uppercase">{caseCategoryLabel[item.category]}</span>
            <span className="mt-2 block font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-light text-graphite">{item.title}</span>
            {item.description ? <span className="mt-3 block max-w-md text-sm leading-6 text-taupe">{item.description}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function VideoList({ items }: { items: VideoItem[] }) {
  if (items.length === 0) {
    return <p className="max-w-xl text-[15px] leading-7 text-taupe">Видео процедур в этой категории пока нет.</p>;
  }
  return <VideoGallery videos={items} />;
}
