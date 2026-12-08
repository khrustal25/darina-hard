import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/layout/Container";
import { contacts } from "@/data/contacts";
import { site } from "@/data/site";

export function AtelierStrip() {
  return (
    <section className="border-t border-graphite/10">
      <Container className="grid gap-10 py-16 md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end lg:py-24">
        <div>
          <p className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-tight font-light text-graphite">
            {site.motto.join(" ")}
          </p>
          <p className="mt-6 text-sm leading-7 text-taupe">
            {contacts.city}, {contacts.street}
            <br />
            <a className="text-graphite hover:text-oak" href={`mailto:${contacts.email}`}>
              {contacts.email}
            </a>
          </p>
        </div>
        <ButtonLink href="/contacts" className="w-full shrink-0 sm:w-auto">
          Записаться
        </ButtonLink>
      </Container>
    </section>
  );
}
