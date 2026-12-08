import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseDetails } from "@/components/cases/CaseDetails";
import { InquiryBand } from "@/components/layout/InquiryBand";
import { Container } from "@/components/layout/Container";
import { getCaseBySlug, getCaseCategoryLabel, getPublishedCases } from "@/lib/content";
import { caseCover } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

const templateSlug = "__template__";

export function generateStaticParams() {
  const published = getPublishedCases().map((item) => ({ slug: item.slug }));
  return published.length > 0 ? published : [{ slug: templateSlug }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) {
    return { title: "Кейс", robots: { index: false, follow: false } };
  }
  const cover = caseCover(item);
  const meta = pageMeta({
    title: item.title,
    description: item.description || `${getCaseCategoryLabel(item.category)}. ${item.procedure}`.trim(),
    path: `/cases/${item.slug}`,
  });
  if (!cover?.src) return meta;
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [{ url: cover.src, alt: cover.alt }],
    },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === templateSlug) {
    return (
      <Container className="py-20 lg:py-28">
        <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">Cases</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-light text-graphite uppercase">
          Страница кейса готова
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-7 text-taupe">
          Опубликованных работ пока нет. Когда в данных появится кейс с согласием клиента, этот адрес откроет фотографии, сравнение и текст. Чужие и сгенерированные результаты сюда не подставляются.
        </p>
      </Container>
    );
  }

  const item = getCaseBySlug(slug);
  if (!item) notFound();

  const topic = item.category === "microneedling" ? "microneedling" : "permanent";

  return (
    <>
      <CaseDetails item={item} />
      <InquiryBand
        id="booking"
        title="Запись"
        text="Напишите, если хотите обсудить похожую процедуру. Заявка уходит на почту студии."
        href={`/contacts?topic=${topic}`}
        label="Перейти к контактам"
      />
    </>
  );
}
