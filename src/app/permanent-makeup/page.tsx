import { InquiryBand } from "@/components/layout/InquiryBand";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { ProcedureCards } from "@/components/services/ProcedureCards";
import { ProcedureSteps } from "@/components/services/ProcedureSteps";
import { VipPermanent } from "@/components/services/VipPermanent";
import { FaqList } from "@/components/ui/FaqList";
import { Ledger } from "@/components/ui/Ledger";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { formatPrice } from "@/lib/format";
import {
  getPermanent,
  getPublishedCases,
  getPublishedPortfolio,
  getPublishedReviews,
  getPublishedVideos,
} from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const content = getPermanent();

export const metadata = pageMeta({
  title: content.page.title,
  description: content.page.description,
  path: "/permanent-makeup",
});

export default function PermanentMakeupPage() {
  const cases = getPublishedCases();
  const works = getPublishedPortfolio();
  const videos = getPublishedVideos().filter((item) => item.category !== "education" && item.category !== "vip");
  const reviews = getPublishedReviews();
  const secondStage = content.prices.find((item) => item.id === "second");

  return (
    <>
      <PageHero {...content.page.hero} />

      <section id="about" className="scroll-mt-24 border-b border-graphite/10">
        <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:py-28">
          <div className="border-l border-oak pl-6">
            <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">02 / Procedure</p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.92] font-light text-graphite uppercase">
              {content.page.intro.title}
            </h2>
          </div>
          <div className="space-y-8 lg:pt-16">
            {content.page.intro.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? "max-w-xl font-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-snug font-light text-graphite" : "max-w-xl text-[15px] leading-7 text-taupe"}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <ProcedureCards
        zones={content.zones}
        secondStage={secondStage}
        bookingHref="/contacts?topic=permanent"
        worksHref="#portfolio"
      />

      <section id="techniques" className="scroll-mt-24 border-b border-graphite/10 bg-sand">
        <Container className="py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">06 / Technique</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[0.95] font-light text-graphite uppercase">
            Авторские техники
          </h2>
          <ol className="mt-12">
            {content.techniques.map((technique, index) => (
              <li key={technique.id} className="grid gap-4 border-t border-graphite/15 py-8 md:grid-cols-[8rem_minmax(0,0.6fr)_minmax(0,1fr)] md:items-baseline">
                <span className="font-display text-4xl font-light text-oak">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-3xl font-light text-graphite">{technique.title}</h3>
                <p className="text-sm leading-7 text-taupe">{technique.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="portfolio" className="scroll-mt-24 border-b border-graphite/10">
        <Container className="py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">07 / Portfolio</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Портфолио</h2>
          <div className="mt-10">
            <PortfolioBoard cases={cases} works={works} videos={videos} />
          </div>
        </Container>
      </section>

      <ProcedureSteps id="process" kicker="09 / Visit" title={"Как проходит\nпроцедура"} steps={content.steps} />

      <section id="prices" className="scroll-mt-24 border-b border-graphite/10">
        <Container className="grid gap-12 py-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:py-24">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">10 / Price</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Стоимость</h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-taupe">
              Первый этап каждой зоны и второй визит через 1–2 месяца. Комплексы посчитаны отдельно.
            </p>
          </div>
          <Ledger items={content.prices} />
        </Container>
      </section>

      <section id="complexes" className="scroll-mt-24 border-b border-graphite/10 bg-sand">
        <Container className="py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">11 / Sets</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Комплексы</h2>
          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            {content.complexes.map((offer) => (
              <article key={offer.id} className="flex flex-col justify-between border border-graphite/10 bg-ivory p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-4xl font-light uppercase">{offer.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-taupe">{offer.description}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {offer.includes.map((item) => (
                      <li key={item} className="border-t border-graphite/10 py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <p className="font-display text-4xl font-light">{formatPrice(offer.price)}</p>
                  {offer.benefit ? <p className="mt-3 text-sm text-graphite">{offer.benefit}</p> : null}
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-between bg-espresso p-6 text-ivory sm:p-10">
              <div>
                <h3 className="font-display text-[clamp(2.4rem,4vw,3.4rem)] font-light uppercase">{content.fullFace.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-ivory/75">{content.fullFace.description}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {content.fullFace.includes.map((item) => (
                    <li key={item} className="border-t border-ivory/20 py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <p className="font-display text-5xl font-light">{formatPrice(content.fullFace.price)}</p>
                {content.fullFace.benefit ? <p className="mt-3 text-sm text-ivory/80">{content.fullFace.benefit}</p> : null}
              </div>
            </article>
          </div>
        </Container>
      </section>

      <VipPermanent />

      {reviews.length > 0 ? (
        <section id="reviews" className="scroll-mt-24 border-b border-graphite/10">
          <Container className="py-16 lg:py-24">
            <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">13 / Notes</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Отзывы</h2>
            <ul className="mt-12 grid gap-10 md:grid-cols-2">
              {reviews.map((review) => (
                <li key={review.id} className="border-t border-graphite/15 pt-6">
                  <blockquote className="font-display text-[clamp(1.5rem,2vw,2rem)] leading-snug font-light text-graphite">
                    {review.text}
                  </blockquote>
                  <p className="mt-5 text-[11px] tracking-[0.18em] text-taupe uppercase">
                    {review.author}
                    {review.service ? ` / ${review.service}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section id="faq" className="scroll-mt-24 border-b border-graphite/10">
        <Container className="grid gap-10 py-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:py-24">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.8rem)] font-light text-graphite uppercase">Вопросы</h2>
          <FaqList items={content.faq} />
        </Container>
      </section>

      <InquiryBand
        id="booking"
        title="Запись на процедуру"
        text="Напишите, какая зона интересует. Заявка уходит на почту студии — можно также написать в Telegram или позвонить."
        href="/contacts?topic=permanent"
        label="Перейти к контактам"
      />
    </>
  );
}
