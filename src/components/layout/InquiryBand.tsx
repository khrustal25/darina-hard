import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/layout/Container";

export function InquiryBand({
  title,
  text,
  href,
  label,
  id,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-graphite/10">
      <Container className="flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-24">
        <div className="max-w-xl">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] font-light text-graphite uppercase">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-taupe">{text}</p>
        </div>
        <ButtonLink href={href} className="w-full shrink-0 sm:w-auto">
          {label}
        </ButtonLink>
      </Container>
    </section>
  );
}
