import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/layout/Container";
import { vipPermanent } from "@/data/services";
import { formatPrice } from "@/lib/format";

export function VipPermanent() {
  return (
    <section id="vip" className="scroll-mt-24 bg-espresso text-ivory" aria-labelledby="vip-title">
      <Container className="grid gap-12 py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.7fr)] lg:items-end lg:py-28">
        <div>
          <p className="text-[11px] tracking-[0.28em] text-ivory/60 uppercase">Permanent</p>
          <h2
            id="vip-title"
            className="mt-5 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-light tracking-[-0.03em] uppercase"
          >
            {vipPermanent.title}
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-ivory/75">{vipPermanent.subtitle}</p>
          <ul className="mt-10 max-w-xl border-t border-ivory/20">
            {vipPermanent.includes.map((item) => (
              <li key={item} className="border-b border-ivory/20 py-4 text-sm leading-6 text-ivory/90">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex min-h-64 flex-col justify-between gap-10 border border-ivory/25 p-8">
          <p className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-light">
            {formatPrice(vipPermanent.price)}
          </p>
          <ButtonLink href={vipPermanent.href} variant="inverse" className="w-full">
            {vipPermanent.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
