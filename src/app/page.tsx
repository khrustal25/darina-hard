import type { Metadata } from "next";
import { AtelierStrip } from "@/components/home/AtelierStrip";
import { Directions } from "@/components/home/Directions";
import { Expertise } from "@/components/home/Expertise";
import { Hero } from "@/components/home/Hero";
import { ProcessFilms } from "@/components/home/ProcessFilms";
import { JsonLd } from "@/components/seo/JsonLd";
import { contacts } from "@/data/contacts";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: site.title,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    locale: site.locale,
    type: "website",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: contacts.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contacts.street,
      addressLocality: contacts.city,
      addressCountry: "RU",
    },
    founder: {
      "@type": "Person",
      name: site.personName,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <Expertise />
      <Directions />
      <ProcessFilms />
      <AtelierStrip />
    </>
  );
}
