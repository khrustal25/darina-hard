import { ComparisonTable } from "@/components/education/ComparisonTable";
import { TariffBoard } from "@/components/education/TariffBoard";
import { InquiryBand } from "@/components/layout/InquiryBand";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { getEducation } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const content = getEducation();

export const metadata = pageMeta({
  title: content.page.title,
  description: content.page.description,
  path: "/education",
});

export default function EducationPage() {
  return (
    <>
      <PageHero {...content.page.hero} />
      <section className="border-b border-graphite/10">
        <Container className="py-16 lg:py-24">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light text-graphite uppercase">Тарифы</h2>
          <div className="mt-10">
            <TariffBoard />
          </div>
        </Container>
      </section>
      <section>
        <Container className="py-16 lg:py-24">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light text-graphite uppercase">
            Сравнение тарифов
          </h2>
          <div className="mt-10">
            <ComparisonTable />
          </div>
        </Container>
      </section>
      <InquiryBand
        title="Выбрать программу"
        text="В письме укажите тариф. Рассрочка тарифа VIP публикуется как условие, которое ещё нужно подтвердить."
        href="/contacts?topic=master"
        label="Записаться на обучение"
      />
    </>
  );
}
