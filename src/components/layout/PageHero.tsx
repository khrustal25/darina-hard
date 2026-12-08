import { Container } from "@/components/layout/Container";
import { DisplayTitle } from "@/components/ui/DisplayTitle";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";

const titleClass =
  "mt-6 max-w-5xl font-display text-[clamp(1.45rem,5.6vw,4.4rem)] leading-[0.95] font-light tracking-[-0.03em] text-graphite uppercase";

export function PageHero({
  index,
  kicker,
  title,
  text,
  image,
}: {
  index: string;
  kicker: string;
  title: string;
  text: string;
  image?: {
    src: string;
    alt: string;
  };
}) {
  if (image) {
    return (
      <section className="border-b border-graphite/10">
        <div className="grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-2">
          <Container className="@container flex flex-col justify-end py-16 md:py-24 lg:max-w-none lg:py-28 lg:pr-12">
            <Reveal>
              <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">
                {index} / {kicker}
              </p>
              <DisplayTitle
                title={title}
                className={`${titleClass} lg:text-[clamp(1.5rem,8.5cqi,3.6rem)]`}
              />
              <p className="mt-8 max-w-xl text-[15px] leading-7 text-taupe">{text}</p>
            </Reveal>
          </Container>
          <div className="flex items-center justify-center bg-sand px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
            <SiteImage src={image.src} alt={image.alt} tone="sand" fit="contain" priority sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-graphite/10">
      <Container className="py-16 md:py-24 lg:py-28">
        <Reveal>
          <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">
            {index} / {kicker}
          </p>
          <DisplayTitle title={title} className={titleClass} />
          <p className="mt-8 max-w-xl text-[15px] leading-7 text-taupe">{text}</p>
        </Reveal>
      </Container>
    </section>
  );
}
