import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InquiryBand } from "@/components/layout/InquiryBand";
import { Container } from "@/components/layout/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { caseCategoryLabel } from "@/data/cases";
import { getPortfolioBySlug, getPublishedPortfolio } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const templateSlug = "__template__";

export function generateStaticParams() {
  const published = getPublishedPortfolio().map((item) => ({ slug: item.slug }));
  return published.length > 0 ? published : [{ slug: templateSlug }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);
  if (!item) return { title: "Работа", robots: { index: false, follow: false } };
  const meta = pageMeta({
    title: item.title,
    description: item.description || caseCategoryLabel[item.category],
    path: `/portfolio/${item.slug}`,
  });
  if (!item.image.src) return meta;
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [{ url: item.image.src, alt: item.image.alt }],
    },
  };
}

export default async function PortfolioWorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === templateSlug) {
    return (
      <Container className="py-20 lg:py-28">
        <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">Portfolio</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.92] font-light text-graphite uppercase">
          Страница работы готова
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-7 text-taupe">
          Опубликованных готовых работ пока нет. Фотографии результата добавляются в public/images/portfolio и в src/data/portfolio.ts.
        </p>
      </Container>
    );
  }

  const item = getPortfolioBySlug(slug);
  if (!item) notFound();
  const topic = item.category === "microneedling" ? "microneedling" : "permanent";

  return (
    <>
      <article>
        <header className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">{caseCategoryLabel[item.category]}</p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] font-light text-graphite uppercase">
            {item.title}
          </h1>
          {item.description ? <p className="mt-6 max-w-2xl text-[15px] leading-7 text-taupe">{item.description}</p> : null}
        </header>
        <div className="mx-auto flex max-w-[920px] items-center justify-center bg-sand px-5 py-6">
          <SiteImage src={item.image.src} alt={item.image.alt} tone="sand" fit="contain" sizes="(min-width: 1024px) 920px, 100vw" priority />
        </div>
        {item.gallery.length > 0 ? (
          <ul className="mx-auto grid w-full max-w-[1440px] gap-4 px-5 py-16 sm:px-8 md:grid-cols-12 lg:px-14">
            {item.gallery.map((image, index) => (
              <li key={image.src} className={index % 2 === 0 ? "flex items-center justify-center bg-sand p-2 md:col-span-7" : "flex items-center justify-center bg-sand p-2 md:col-span-5 md:mt-10"}>
                <SiteImage src={image.src} alt={image.alt} tone="sand" fit="contain" sizes="(min-width: 1024px) 40vw, 100vw" />
              </li>
            ))}
          </ul>
        ) : null}
      </article>
      <InquiryBand
        title="Запись"
        text="Напишите, если хотите обсудить похожую процедуру. Заявка уходит на почту студии."
        href={`/contacts?topic=${topic}`}
        label="Перейти к контактам"
      />
    </>
  );
}
