import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { Reveal } from "@/components/ui/Reveal";
import { expertIntro, expertPoints } from "@/data/expert";

export function Expertise() {
  return (
    <section className="border-b border-graphite/10" aria-labelledby="expertise-title">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-end lg:gap-20 lg:px-14 lg:py-28">
        <Reveal>
          <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">{expertIntro.index} / Expert</p>
          <DisplayTitle
            as="h2"
            id="expertise-title"
            title={expertIntro.title}
            className="mt-5 font-display text-[clamp(1.55rem,4.8vw,4.2rem)] leading-[0.95] font-light tracking-[-0.03em] text-graphite uppercase"
          />
          <p className="mt-8 max-w-lg text-[15px] leading-7 text-taupe">{expertIntro.lead}</p>
        </Reveal>
        <Reveal>
          <ul className="border-t border-graphite/15">
            {expertPoints.map((point, index) => (
              <li key={point.id} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-b border-graphite/15 py-5">
                <span className="font-display text-lg text-oak">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[15px] leading-7 text-graphite">{point.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
