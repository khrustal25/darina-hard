import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contacts } from "@/data/contacts";
import { legalNavigation, navigation } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  const mapHref = `https://yandex.ru/maps/?text=${encodeURIComponent(contacts.mapQuery)}`;

  return (
    <footer className="border-t border-graphite/10 bg-ivory">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <BrandMark />
          <p className="mt-6 font-display text-3xl leading-none font-light text-graphite">
            Beauty.
            <br />
            Education.
            <br />
            Innovation.
          </p>
        </div>
        <nav className="lg:col-span-3" aria-label="Страницы в подвале">
          <p className="text-[11px] tracking-[0.22em] text-taupe uppercase">Страницы</p>
          <ul className="mt-5 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-graphite hover:text-oak">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.22em] text-taupe uppercase">Студия</p>
          <p className="mt-5 text-sm leading-7 text-graphite">
            {site.legalName}
            <br />
            ИНН {site.inn}
            <br />
            {contacts.city}, {contacts.street}
          </p>
          <p className="mt-4 text-sm">
            <a className="text-graphite hover:text-oak" href={`mailto:${contacts.email}`}>
              {contacts.email}
            </a>
          </p>
          <SocialLinks className="mt-6" />
          <p className="mt-4 text-sm">
            <a className="text-graphite hover:text-oak" href={mapHref} target="_blank" rel="noreferrer">
              Открыть адрес на карте
            </a>
          </p>
        </div>
      </Container>
      <Container className="flex flex-col gap-4 border-t border-graphite/10 py-6 md:flex-row md:items-end md:justify-between">
        <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {legalNavigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-xs text-taupe hover:text-graphite">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="max-w-md space-y-2 text-xs leading-5 text-taupe">
          <p>© 2026 {site.name}</p>
          <p>Юридические тексты на сайте — черновики для проверки, а не утверждённые документы.</p>
        </div>
      </Container>
    </footer>
  );
}
