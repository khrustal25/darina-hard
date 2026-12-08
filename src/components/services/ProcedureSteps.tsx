import { DisplayTitle } from "@/components/ui/DisplayTitle";
import type { ProcessStep } from "@/types/content";

export function ProcedureSteps({
  id,
  kicker,
  title,
  steps,
  tone = "ivory",
}: {
  id?: string;
  kicker: string;
  title: string;
  steps: ProcessStep[];
  tone?: "ivory" | "sand";
}) {
  return (
    <section id={id} className={tone === "sand" ? "scroll-mt-24 border-b border-graphite/10 bg-sand" : "scroll-mt-24 border-b border-graphite/10"}>
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:px-14 lg:py-24">
        <div>
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">{kicker}</p>
          <DisplayTitle
            as="h2"
            title={title}
            className="mt-4 font-display text-[clamp(1.45rem,4vw,3.4rem)] leading-[0.95] font-light text-graphite uppercase"
          />
        </div>
        <ol>
          {steps.map((step) => (
            <li key={step.id} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-graphite/15 py-6">
              <span className="font-display text-2xl font-light text-oak">{step.index}</span>
              <div>
                <h3 className="font-display text-3xl font-light text-graphite">{step.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-taupe">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
