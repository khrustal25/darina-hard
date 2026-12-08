import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { directions } from "@/data/services";
import { cn } from "@/lib/cn";

const titleClass =
  "mt-4 font-display text-[clamp(1.05rem,5.2cqi,2.1rem)] leading-tight font-light tracking-[-0.03em] uppercase sm:leading-[0.95]";

export function Directions() {
  return (
    <section id="directions" className="border-t border-graphite/10" aria-labelledby="directions-title">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">02 / Practice</p>
        <h2
          id="directions-title"
          className="mt-5 max-w-4xl font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[0.92] font-light tracking-[-0.03em] text-graphite uppercase"
        >
          Четыре направления.
          <br />
          Один подход к качеству.
        </h2>
      </div>

      <div className="border-t border-graphite/10">
        {directions.map((item) => {
          const dark = item.tone === "graphite";
          const hasPhoto = Boolean(item.image.src);

          if (!hasPhoto) {
            return (
              <article key={item.id} className={cn("border-b border-graphite/10", dark && "bg-espresso text-ivory")}>
                <Link
                  href={item.href}
                  className="group grid min-w-0 gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[7rem_minmax(0,1fr)_auto] lg:items-end lg:gap-14 lg:px-14 lg:py-16"
                >
                  <p className={cn("font-display text-5xl font-light", dark ? "text-ivory/80" : "text-oak")}>
                    {item.index}
                  </p>
                  <div className="@container min-w-0">
                    <p className={cn("text-[11px] tracking-[0.24em] uppercase", dark ? "text-ivory/60" : "text-taupe")}>
                      {item.kicker}
                    </p>
                    <h3 className={titleClass}>
                      <span className="block whitespace-nowrap">{item.title}</span>
                    </h3>
                    <p className={cn("mt-5 max-w-md text-[15px] leading-7", dark ? "text-ivory/75" : "text-taupe")}>
                      {item.description}
                    </p>
                    <ul className={cn("mt-8 space-y-2 text-sm", dark ? "text-ivory/80" : "text-graphite")}>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="justify-self-end transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
                    strokeWidth={1}
                  />
                </Link>
              </article>
            );
          }

          return (
            <article key={item.id} className={cn("border-b border-graphite/10", dark && "bg-espresso text-ivory")}>
              <Link href={item.href} className="group grid min-w-0 lg:min-h-[85vh] lg:grid-cols-2">
                <div className="@container flex min-w-0 flex-col justify-between px-5 py-10 sm:px-8 lg:order-1 lg:px-14 lg:py-16">
                  <div className="flex items-start justify-between gap-6">
                    <p className={cn("font-display text-5xl font-light", dark ? "text-ivory/80" : "text-oak")}>
                      {item.index}
                    </p>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
                      strokeWidth={1}
                    />
                  </div>
                  <div className="mt-16">
                    <p className={cn("text-[11px] tracking-[0.24em] uppercase", dark ? "text-ivory/60" : "text-taupe")}>
                      {item.kicker}
                    </p>
                    <h3 className={titleClass}>
                      <span className="block whitespace-nowrap">{item.title}</span>
                    </h3>
                    <p className={cn("mt-5 max-w-sm text-[15px] leading-7", dark ? "text-ivory/75" : "text-taupe")}>
                      {item.description}
                    </p>
                    <ul className={cn("mt-8 space-y-2 text-sm", dark ? "text-ivory/80" : "text-graphite")}>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-center justify-center bg-sand px-5 py-10 sm:px-8 lg:order-2 lg:min-h-full lg:px-10">
                  <SiteImage
                    src={item.image.src}
                    alt={item.image.alt}
                    tone="sand"
                    fit="contain"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
