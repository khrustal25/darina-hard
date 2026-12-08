import { InquiryBand } from "@/components/layout/InquiryBand";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SiteImage } from "@/components/ui/SiteImage";
import { VideoGallery } from "@/components/video/VideoGallery";
import { getAi } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const content = getAi();

export const metadata = pageMeta({
  title: content.page.title,
  description: content.page.description,
  path: "/ai",
});

export default function AiPage() {
  return (
    <>
      <PageHero {...content.page.hero} />
      <section className="border-b border-graphite/10">
        <Container className="py-12 lg:py-16">
          <p className="max-w-2xl text-[15px] leading-7 text-taupe">{content.page.note}</p>
        </Container>
      </section>

      <section className="border-b border-graphite/10 bg-sand" aria-labelledby="ai-media-title">
        <Container className="py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">Media</p>
          <h2
            id="ai-media-title"
            className="mt-4 max-w-3xl font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[0.95] font-light text-graphite uppercase"
          >
            Визуалы направления
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {content.gallery.map((image) => (
              <li key={image.src} className="flex items-center justify-center bg-ivory p-4 sm:p-6">
                <SiteImage src={image.src} alt={image.alt} tone="sand" fit="contain" sizes="(min-width: 640px) 45vw, 100vw" />
              </li>
            ))}
          </ul>
          {content.videos.length > 0 ? (
            <div className="mt-16">
              <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">Video</p>
              <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.8rem)] font-light text-graphite uppercase">
                Видео
              </h3>
              <div className="mt-8">
                <VideoGallery videos={content.videos} />
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      <section>
        {content.directions.map((item) => (
          <article key={item.id} className="border-b border-graphite/10">
            <Container className="grid gap-6 py-12 md:grid-cols-[6rem_minmax(0,0.7fr)_minmax(0,1fr)] md:py-16">
              <p className="font-display text-3xl font-light text-oak">{item.index}</p>
              <h2 className="font-display text-3xl leading-tight font-light text-graphite">{item.title}</h2>
              <p className="text-[15px] leading-7 text-taupe">{item.text}</p>
            </Container>
          </article>
        ))}
      </section>
      <InquiryBand
        title={content.page.name}
        text="Программу, стоимость и состав курса можно запросить. На сайте они намеренно не указаны."
        href="/contacts?topic=ai"
        label="Узнать о программе"
      />
    </>
  );
}
