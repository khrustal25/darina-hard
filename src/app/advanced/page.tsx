import { InquiryBand } from "@/components/layout/InquiryBand";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getAdvanced } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

const content = getAdvanced();

export const metadata = pageMeta({
  title: content.page.title,
  description: content.page.description,
  path: "/advanced",
});

export default function AdvancedPage() {
  return (
    <>
      <PageHero {...content.page.hero} />
      <section className="border-b border-graphite/10">
        <Container className="grid gap-5 py-16 lg:grid-cols-2 lg:py-24">
          {content.programs.map((program) => (
            <article key={program.id} className="flex flex-col border border-graphite/10 bg-sand p-6 sm:p-8">
              <p className="font-display text-4xl font-light text-oak">{program.index}</p>
              <h2 className="mt-4 font-display text-4xl font-light text-graphite uppercase">{program.title}</h2>
              <p className="mt-4 text-sm leading-7 text-taupe">{program.summary}</p>
              <ul className="mt-6 space-y-2 border-t border-graphite/15 pt-6 text-sm leading-6">
                {program.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-taupe">{program.duration}</p>
              <p className="mt-2 font-display text-4xl font-light">{formatPrice(program.price)}</p>
              <ButtonLink href="/contacts?topic=advanced" className="mt-8 w-full sm:w-auto">
                Записаться
              </ButtonLink>
            </article>
          ))}
        </Container>
      </section>
      <section className="bg-beige">
        <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] lg:items-end lg:py-24">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">Две программы</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-light text-graphite uppercase">
              {content.bundle.title}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-graphite">{content.bundle.summary}</p>
            <p className="mt-6 text-sm text-taupe">{content.bundle.duration}</p>
            <p className="mt-2 font-display text-5xl font-light">{formatPrice(content.bundle.price)}</p>
            <p className="mt-6 text-sm leading-6">{content.bundle.installment.label}</p>
            <p className="mt-2 max-w-xl text-xs leading-5 text-taupe">{content.bundle.installment.disclaimer}</p>
          </div>
          <div className="border border-graphite/15 bg-ivory p-6">
            <p className="text-[11px] tracking-[0.18em] text-taupe uppercase">{content.bundle.bonusTitle}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6">
              {content.bundle.bonuses.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ButtonLink href="/contacts?topic=advanced" className="mt-8 w-full">
              Обсудить комплекс
            </ButtonLink>
          </div>
        </Container>
      </section>
      <InquiryBand
        title="Короткий формат"
        text="Один день или два. Направление и техника уточняются в переписке."
        href="/contacts?topic=advanced"
        label="Написать"
      />
    </>
  );
}
