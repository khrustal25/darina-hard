import { Ledger } from "@/components/ui/Ledger";
import type { NeedleProgram } from "@/types/content";
import { cn } from "@/lib/cn";

const tones = {
  ivory: "bg-ivory",
  sand: "bg-sand",
  beige: "bg-beige",
} as const;

export function ProgramBlock({
  program,
  index,
  tone = "ivory",
}: {
  program: NeedleProgram;
  index: string;
  tone?: keyof typeof tones;
}) {
  return (
    <section id={program.id} className={cn("scroll-mt-24 border-b border-graphite/10", tones[tone])}>
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end lg:px-14 lg:py-24">
        <div>
          <p className="font-display text-5xl font-light text-oak">{index}</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[0.95] font-light text-graphite uppercase">
            {program.title}
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-taupe">{program.description}</p>
        </div>
        <Ledger items={program.rows} />
      </div>
    </section>
  );
}
