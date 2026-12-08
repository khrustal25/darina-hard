import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const title = `${input.title} — ${site.name}`;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: {
      title,
      description: input.description,
      url: input.path,
      locale: site.locale,
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: input.description,
    },
  };
}
