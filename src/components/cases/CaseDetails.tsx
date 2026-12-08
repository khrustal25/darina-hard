import { BeforeAfterPair } from "@/components/cases/BeforeAfterPair";
import { SiteImage } from "@/components/ui/SiteImage";
import { VideoGallery } from "@/components/video/VideoGallery";
import { caseCategoryLabel } from "@/data/cases";
import { caseCover, caseVideo, hasBeforeAfter } from "@/lib/media";
import type { CaseStudy } from "@/types/content";

export function CaseDetails({ item }: { item: CaseStudy }) {
  const cover = caseCover(item);
  const video = caseVideo(item);
  const facts = [
    item.procedure ? { label: "Процедура", value: item.procedure } : null,
    item.resultStage ? { label: "Этап", value: item.resultStage } : null,
    item.procedureDate ? { label: "Дата", value: item.procedureDate } : null,
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  return (
    <article>
      <header className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">{caseCategoryLabel[item.category]}</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] font-light text-graphite uppercase">
          {item.title}
        </h1>
      </header>

      {cover ? (
        <div className="mx-auto flex max-w-[920px] items-center justify-center bg-sand px-5 py-6">
          <SiteImage src={cover.src} alt={cover.alt} tone="sand" fit="contain" sizes="(min-width: 1024px) 920px, 100vw" priority />
        </div>
      ) : null}

      <div className="mx-auto grid w-full max-w-[1440px] gap-16 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] lg:px-14 lg:py-24">
        {facts.length > 0 ? (
          <dl className="border-t border-graphite/15">
            {facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 border-b border-graphite/15 py-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-[11px] tracking-[0.18em] text-taupe uppercase">{fact.label}</dt>
                <dd className="text-[15px] leading-7 text-graphite">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <div />
        )}
        <div className="space-y-12">
          {item.clientRequest ? (
            <section>
              <h2 className="font-display text-3xl font-light text-graphite uppercase">Запрос клиента</h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-taupe">{item.clientRequest}</p>
            </section>
          ) : null}
          {item.description ? (
            <section>
              <h2 className="font-display text-3xl font-light text-graphite uppercase">Описание работы</h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-taupe">{item.description}</p>
            </section>
          ) : null}
          {item.technique ? (
            <section>
              <h2 className="font-display text-3xl font-light text-graphite uppercase">Техника</h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-taupe">{item.technique}</p>
            </section>
          ) : null}
        </div>
      </div>

      {hasBeforeAfter(item) && item.beforeImage && item.afterImage ? (
        <section className="border-y border-graphite/10 bg-sand">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
            <p className="text-[11px] tracking-[0.24em] text-taupe uppercase">Сравнение</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none font-light text-graphite uppercase">
              До и после
            </h2>
            <div className="mt-10 max-w-4xl">
              <BeforeAfterPair before={item.beforeImage} after={item.afterImage} />
            </div>
          </div>
        </section>
      ) : null}

      {item.resultDescription ? (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
          <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light text-graphite uppercase">Результат</h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-taupe">{item.resultDescription}</p>
        </section>
      ) : null}

      {video ? (
        <section className="border-t border-graphite/10">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light text-graphite uppercase">Видео</h2>
            <div className="mt-10">
              <VideoGallery videos={[video]} />
            </div>
          </div>
        </section>
      ) : null}

      {item.additionalImages.length > 0 ? (
        <ul className="mx-auto grid w-full max-w-[1440px] gap-4 px-5 pb-16 sm:px-8 md:grid-cols-12 lg:px-14">
          {item.additionalImages.map((image, index) => (
            <li
              key={image.src}
              className={index % 3 === 0 ? "flex items-center justify-center bg-sand p-2 md:col-span-7" : "flex items-center justify-center bg-sand p-2 md:col-span-5 md:mt-10"}
            >
              <SiteImage src={image.src} alt={image.alt} tone="sand" fit="contain" sizes="(min-width: 1024px) 40vw, 100vw" />
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
