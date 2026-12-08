import type { MetadataRoute } from "next";
import { getPublishedCases, getPublishedPortfolio } from "@/lib/content";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/permanent-makeup",
    "/microneedling",
    "/education",
    "/advanced",
    "/ai",
    "/contacts",
    "/privacy",
    "/personal-data",
    "/consent",
  ];

  const pages = paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: "2026-10-12",
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const casePages = getPublishedCases().map((item) => ({
    url: `${site.url}/cases/${item.slug}`,
    lastModified: "2026-10-12",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const portfolioPages = getPublishedPortfolio().map((item) => ({
    url: `${site.url}/portfolio/${item.slug}`,
    lastModified: "2026-10-12",
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...pages, ...casePages, ...portfolioPages];
}
