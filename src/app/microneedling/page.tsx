import { InquiryBand } from "@/components/layout/InquiryBand";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { ProgramBlock } from "@/components/microneedling/ProgramBlock";
import { ProcedureSteps } from "@/components/services/ProcedureSteps";
import { FaqList } from "@/components/ui/FaqList";
import { Ledger } from "@/components/ui/Ledger";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { getMicroneedling, getPublishedCases, getPublishedPortfolio, getPublishedVideos } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const content = getMicroneedling();

export const metadata = pageMeta({
  title: content.page.title,
  description: content.page.description,
  path: "/microneedling",
});

const courseTones = {
  single: "sand",
  "weeks-4": "ivory",
  "weeks-6": "beige",
  "weeks-8": "sand",
} as const;

const courseIndex = {
  single: "04",
  "weeks-4": "05",
  "weeks-6": "06",
  "weeks-8": "07",
} as const;

export default function MicroneedlingPage() {
  const cases = getPublishedCases();
  const works = getPublishedPortfolio();
  const videos = getPublishedVideos().filter((item) => item.category !== "education" && item.category !== "vip");
  const body = content.programs.find((program) => program.id === "body");
  const courses = content.programs.filter((program) => program.id !== "body");

  return (
    <>
      <PageHero {...content.page.hero} />

      <section id="about" className="scroll-mt-24 border-b border-graphite/10">
        <Container className="grid gap-8 py-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:py-28">
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.92] font-light text-graphite uppercase">
            {content.page.intro.title}
          </h2>
          <div className="space-y-6 lg:pt-6">
            {content.page.intro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-xl text-[15px] leading-7 text-taupe">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section id="zones" className="scroll-mt-24 border-b border-graphite/10 bg-sand">
        <Container className="grid gap-12 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-24">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">02 / Zones</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">
              Зоны проведения
            </h2>
            <ol className="mt-10">
              {content.zones.map((zone) => (
                <li key={zone.id} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-graphite/15 py-5">
                  <span className="font-display text-2xl font-light text-oak">{zone.index}</span>
                  <div>
                    <h3 className="font-display text-3xl font-light text-graphite">{zone.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-taupe">{zone.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          {body ? (
            <div className="bg-ivory p-6 sm:p-8">
              <h3 className="font-display text-4xl font-light text-graphite uppercase">{body.title}</h3>
              <p className="mt-3 text-sm leading-7 text-taupe">{body.description}</p>
              <div className="mt-6">
                <Ledger items={body.rows} />
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      <ProcedureSteps id="process" kicker="03 / Visit" title={"Как проходит\nпроцедура"} steps={content.steps} />

      <section id="portfolio" className="scroll-mt-24 border-b border-graphite/10">
        <Container className="py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">04 / Portfolio</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Портфолио</h2>
          <div className="mt-10">
            <PortfolioBoard cases={cases} works={works} videos={videos} initialCategory="microneedling" />
          </div>
        </Container>
      </section>

      {courses.map((program) => (
        <ProgramBlock
          key={program.id}
          program={program}
          index={courseIndex[program.id as keyof typeof courseIndex] ?? ""}
          tone={courseTones[program.id as keyof typeof courseTones] ?? "ivory"}
        />
      ))}

      <section id="faq" className="scroll-mt-24">
        <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:py-24">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Вопросы</h2>
          <FaqList items={content.faq} />
        </Container>
      </section>

      <InquiryBand
        id="booking"
        title="Запись на микронидлинг"
        text="Выберите формат в переписке: разовый визит, курс или тело. Медицинские обещания в переписке тоже не подменяются прайсом."
        href="/contacts?topic=microneedling"
        label="Обсудить формат"
      />
    </>
  );
}
