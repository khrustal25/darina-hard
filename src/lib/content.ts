import { advancedBundle, advancedPage, advancedPrograms } from "@/data/advanced";
import { aiDirections, aiGallery, aiPage, aiVideos } from "@/data/ai";
import { caseCategoryLabel, cases } from "@/data/cases";
import { contactPage, contacts, formCopy, inquiryTopics } from "@/data/contacts";
import { bonusNote, comparison, educationPage, tariffs } from "@/data/courses";
import { aboutPortrait, expertIntro, expertPoints, portrait } from "@/data/expert";
import { legalDocuments } from "@/data/legal";
import { legalNavigation, navigation } from "@/data/navigation";
import { portfolioWorks } from "@/data/portfolio";
import { reviews } from "@/data/reviews";
import {
  authorTechniques,
  directions,
  fullFace,
  mediaNotes,
  microneedlingPage,
  needleFaq,
  needlePrograms,
  needleSteps,
  needleZones,
  permanentComplexes,
  permanentFaq,
  permanentPage,
  permanentPrices,
  permanentSteps,
  permanentZones,
  vipPermanent,
} from "@/data/services";
import { installmentDisclaimer, site } from "@/data/site";
import { videoCategoryLabel, videos } from "@/data/videos";
import type { CaseCategory, VideoCategory } from "@/types/content";

export function getSite() {
  return site;
}

export function getNavigation() {
  return navigation;
}

export function getLegalNavigation() {
  return legalNavigation;
}

export function getPortrait() {
  return portrait;
}

export function getAboutPortrait() {
  return aboutPortrait;
}

export function getExpert() {
  return { intro: expertIntro, points: expertPoints };
}

export function getDirections() {
  return directions;
}

export function getPermanent() {
  return {
    page: permanentPage,
    zones: permanentZones,
    techniques: authorTechniques,
    prices: permanentPrices,
    complexes: permanentComplexes,
    fullFace,
    vip: vipPermanent,
    faq: permanentFaq,
    steps: permanentSteps,
    media: mediaNotes,
    categoryLabel: caseCategoryLabel,
  };
}

export function getMicroneedling() {
  return {
    page: microneedlingPage,
    programs: needlePrograms,
    zones: needleZones,
    steps: needleSteps,
    faq: needleFaq,
  };
}

export function getEducation() {
  return { page: educationPage, tariffs, comparison, bonusNote };
}

export function getAdvanced() {
  return {
    page: advancedPage,
    programs: advancedPrograms,
    bundle: advancedBundle,
    installmentDisclaimer,
  };
}

export function getAi() {
  return { page: aiPage, directions: aiDirections, gallery: aiGallery, videos: aiVideos };
}

export function getContacts() {
  return { page: contactPage, contacts, topics: inquiryTopics, form: formCopy };
}

export function getPublishedCases() {
  return cases.filter((item) => item.published && item.slug.trim() && item.title.trim());
}

export function getPublishedCasesByCategory(categories: CaseCategory[]) {
  const allowed = new Set(categories);
  return getPublishedCases().filter((item) => allowed.has(item.category));
}

export function getFeaturedCases(limit = 4) {
  return getPublishedCases()
    .filter((item) => item.featured)
    .slice(0, limit);
}

export function getCaseBySlug(slug: string) {
  return getPublishedCases().find((item) => item.slug === slug);
}

export function getCaseCategoryLabel(category: CaseCategory) {
  return caseCategoryLabel[category];
}

export function getPublishedPortfolio() {
  return portfolioWorks.filter(
    (item) => item.published && item.slug.trim() && item.title.trim() && Boolean(item.image.src?.trim()),
  );
}

export function getPublishedPortfolioByCategory(categories: CaseCategory[]) {
  const allowed = new Set(categories);
  return getPublishedPortfolio().filter((item) => allowed.has(item.category));
}

export function getPortfolioBySlug(slug: string) {
  return getPublishedPortfolio().find((item) => item.slug === slug);
}

export function getPublishedVideos() {
  return videos.filter((item) => item.published && item.title.trim() && item.videoUrl?.trim());
}

export function getPublishedVideosByCategory(categories: VideoCategory[]) {
  const allowed = new Set(categories);
  return getPublishedVideos().filter((item) => allowed.has(item.category));
}

export function getFeaturedVideos(limit = 3) {
  return getPublishedVideos()
    .filter((item) => item.featured)
    .slice(0, limit);
}

export function getVideoCategoryLabel(category: VideoCategory) {
  return videoCategoryLabel[category];
}

export function getPublishedReviews() {
  return reviews.filter((item) => item.published);
}

export function getLegalDocument(key: "privacy" | "personal-data" | "consent") {
  return legalDocuments[key];
}

export function getInquiryTopic(id: string | undefined) {
  if (!id) return "";
  return inquiryTopics.some((topic) => topic.id === id) ? id : "";
}
