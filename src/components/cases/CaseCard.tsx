import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { caseCategoryLabel } from "@/data/cases";
import { caseCover } from "@/lib/media";
import type { CaseStudy } from "@/types/content";
import { cn } from "@/lib/cn";

const frames = [
  { span: "md:col-span-7", aspect: "aspect-[3/4]" },
  { span: "md:col-span-5 md:mt-20", aspect: "aspect-[4/5]" },
  { span: "md:col-span-4", aspect: "aspect-[5/4]" },
  { span: "md:col-span-8 md:-mt-12", aspect: "aspect-[16/10]" },
];

export function caseFrame(index: number) {
  return frames[index % frames.length];
}

export function CaseCard({ item }: { item: CaseStudy; index?: number }) {
  const cover = caseCover(item);

  return (
    <article className="min-w-0">
      <Link href={`/cases/${item.slug}`} className="group block">
        <div className="flex items-center justify-center bg-sand p-2 sm:p-3">
          <SiteImage
            src={cover?.src}
            alt={cover?.alt ?? item.title}
            tone="sand"
            fit="contain"
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="max-h-[72vh] transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <p className="mt-5 text-[11px] tracking-[0.22em] text-taupe uppercase">
          {caseCategoryLabel[item.category]}
          {item.resultStage ? ` / ${item.resultStage}` : ""}
        </p>
        <h3 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-light text-graphite">{item.title}</h3>
        {item.description ? <p className="mt-3 max-w-md text-sm leading-6 text-taupe">{item.description}</p> : null}
      </Link>
    </article>
  );
}
