import { Suspense } from "react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { getContacts } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const content = getContacts();

export const metadata = pageMeta({
  title: content.page.title,
  description: content.page.description,
  path: "/contacts",
});

export default function ContactsPage() {
  const { contacts } = content;
  const mapHref = `https://yandex.ru/maps/?text=${encodeURIComponent(contacts.mapQuery)}`;

  return (
    <section>
      <Container className="grid gap-16 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <h1 className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.92] font-light text-graphite uppercase">
            Студия
          </h1>
          <p className="mt-8 text-[15px] leading-7 text-graphite">
            {contacts.city}
            <br />
            {contacts.street}
          </p>
          <p className="mt-6">
            <a
              className="text-[15px] text-graphite underline decoration-oak/50 underline-offset-4"
              href={`mailto:${contacts.email}`}
            >
              {contacts.email}
            </a>
          </p>
          <SocialLinks className="mt-8" />
          <p className="mt-8">
            <a className="text-sm text-taupe hover:text-graphite" href={mapHref} target="_blank" rel="noreferrer">
              Открыть адрес на карте
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-[0.95] font-light text-graphite uppercase">
            Запись
          </h2>
          <p className="mt-4 mb-8 text-[15px] leading-7 text-taupe">
            Выберите услугу и оставьте контакты — ответим по телефону или в мессенджере.
          </p>
          <Suspense fallback={<div className="min-h-80 border border-graphite/10 bg-sand" aria-hidden />}>
            <InquiryForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
