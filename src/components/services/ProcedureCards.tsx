import { ButtonLink } from "@/components/ui/ButtonLink";
import { SiteImage } from "@/components/ui/SiteImage";
import { formatPrice } from "@/lib/format";
import type { PriceLine, Zone } from "@/types/content";
import { cn } from "@/lib/cn";

export function ProcedureCards({
  zones,
  secondStage,
  bookingHref,
  worksHref,
}: {
  zones: Zone[];
  secondStage?: PriceLine;
  bookingHref: string;
  worksHref?: string;
}) {
  return (
    <div>
      {zones.map((zone, index) => (
        <article
          id={zone.id}
          key={zone.id}
          className={cn("scroll-mt-24 border-b border-graphite/10", index === 1 && "bg-sand")}
        >
          <div
            className={cn(
              "grid lg:min-h-[78vh] lg:grid-cols-2",
              index === 2 && "lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-center bg-sand px-5 py-10 sm:px-8 lg:min-h-full",
                index === 1 && "lg:order-2",
              )}
            >
              <SiteImage
                src={zone.image.src}
                alt={zone.image.alt}
                tone="sand"
                fit="contain"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className={cn("flex flex-col justify-end px-5 py-14 sm:px-8 lg:px-14 lg:py-20", index === 1 && "lg:order-1")}>
              <p className="font-display text-5xl font-light text-oak">{String(index + 3).padStart(2, "0")}</p>
              <h2 className="mt-4 font-display text-[clamp(3rem,6vw,5.4rem)] leading-[0.9] font-light text-graphite uppercase">
                {zone.title}
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-7 text-taupe">{zone.text}</p>
              <dl className="mt-10 max-w-md border-t border-graphite/15">
                <div className="flex items-baseline justify-between gap-4 border-b border-graphite/15 py-4">
                  <dt className="text-sm text-taupe">Первый этап</dt>
                  <dd className="font-display text-3xl font-light text-graphite">{formatPrice(zone.price)}</dd>
                </div>
                {secondStage ? (
                  <div className="flex items-baseline justify-between gap-4 border-b border-graphite/15 py-4">
                    <dt className="text-sm text-taupe">Второй этап</dt>
                    <dd className="text-right">
                      <span className="block font-display text-3xl font-light text-graphite">{formatPrice(secondStage.price)}</span>
                      <span className="mt-1 block text-sm text-taupe">через 1–2 месяца</span>
                    </dd>
                  </div>
                ) : null}
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {worksHref ? (
                  <ButtonLink href={worksHref} variant="secondary" className="w-full sm:w-auto">
                    Смотреть работы
                  </ButtonLink>
                ) : null}
                <ButtonLink href={bookingHref} className="w-full sm:w-auto">
                  Записаться
                </ButtonLink>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
