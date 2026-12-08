import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { portrait } from "@/data/expert";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="grid border-b border-graphite/10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.72fr)]">
      <div className="flex flex-col justify-end px-5 py-14 sm:px-8 lg:py-20 lg:pr-12 lg:pl-[max(2rem,calc((100vw-min(100vw,1440px))/2+3.5rem))]">
        <Reveal>
          <div className="flex gap-5">
            <span className="mt-1 hidden h-14 w-px bg-oak sm:block" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.26em] text-taupe uppercase">{site.kicker}</p>
          </div>
          <h1 className="mt-8 text-graphite uppercase">
            <span className="block font-display text-[clamp(3.4rem,12vw,8.2rem)] leading-[0.84] font-light tracking-[-0.04em]">
              Дарина
            </span>
            <span className="mt-2 block font-display text-[clamp(1.7rem,6.6vw,4rem)] leading-[0.9] font-light tracking-[-0.03em]">
              Линкина-Хард
            </span>
          </h1>
          <p className="mt-7 text-[12px] tracking-[0.2em] text-graphite uppercase sm:tracking-[0.32em] lg:tracking-[0.42em]">
            DARINA HARD
          </p>
          <p className="mt-10 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight font-light text-graphite">
            Эстетика.
            <br />
            Мастерство.
            <br />
            Технологии.
          </p>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-taupe">
            Перманентный макияж, косметический микронидлинг, профессиональное обучение и современные
            инструменты искусственного интеллекта.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/#directions" className="w-full sm:w-auto">
              Услуги и процедуры
            </ButtonLink>
            <ButtonLink href="/education" variant="secondary" className="w-full sm:w-auto">
              Программы обучения
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      <div className="relative mx-auto aspect-[9/16] w-full max-w-[34rem] overflow-hidden lg:mx-0 lg:aspect-auto lg:max-w-none lg:min-h-full">
        <SiteImage
          src={portrait.src}
          alt={portrait.alt}
          tone="wood"
          priority
          sizes="(min-width: 1024px) 42vw, 80vw"
          objectPosition={portrait.objectPosition}
          objectPositionMobile={portrait.objectPositionMobile}
        />
      </div>
    </section>
  );
}
