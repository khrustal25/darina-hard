import type { CaseStudy, ImageAsset, VideoCategory, VideoItem, VideoType } from "@/types/content";

export function caseCover(item: CaseStudy): ImageAsset | undefined {
  return item.afterImage ?? item.beforeImage ?? item.additionalImages[0];
}

export function caseVideo(item: CaseStudy): VideoItem | null {
  if (!item.video?.trim()) return null;
  const category: VideoCategory = item.category === "microneedling" ? "microneedling" : item.category;
  return {
    id: `${item.id}-video`,
    title: item.title,
    category,
    description: item.procedure || item.description,
    thumbnail: caseCover(item)?.src,
    videoUrl: item.video,
    videoType: detectVideoType(item.video) ?? undefined,
    featured: false,
    published: true,
  };
}

export function hasBeforeAfter(item: CaseStudy) {
  return Boolean(item.beforeImage?.src && item.afterImage?.src);
}

export function detectVideoType(url: string): VideoType | null {
  const path = url.split("?")[0]?.toLowerCase() ?? "";
  if (path.endsWith(".webm")) return "webm";
  if (path.endsWith(".mp4")) return "mp4";
  if (/youtu\.be|youtube\.com/.test(url)) return "youtube";
  if (/vk\.com|vkvideo\.ru/.test(url)) return "vk";
  return null;
}

export function youtubeEmbed(url: string) {
  const direct = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  const id = direct?.[1] ?? readQuery(url, "v");
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=0`;
}

export function vkEmbed(url: string) {
  if (url.includes("video_ext.php")) {
    return url.includes("autoplay=") ? url.replace(/autoplay=\d/, "autoplay=0") : `${url}${url.includes("?") ? "&" : "?"}autoplay=0`;
  }
  const match = url.match(/video(-?\d+)_(\d+)/);
  if (!match) return null;
  return `https://vk.com/video_ext.php?oid=${match[1]}&id=${match[2]}&hd=2&autoplay=0`;
}

export function resolveVideo(item: Pick<VideoItem, "videoUrl" | "videoType">) {
  if (!item.videoUrl) return null;
  const type = item.videoType ?? detectVideoType(item.videoUrl);
  if (!type) return null;
  if (type === "youtube") {
    const src = youtubeEmbed(item.videoUrl);
    return src ? { kind: "iframe" as const, src } : null;
  }
  if (type === "vk") {
    const src = vkEmbed(item.videoUrl);
    return src ? { kind: "iframe" as const, src } : null;
  }
  return { kind: "file" as const, src: item.videoUrl, type };
}

function readQuery(url: string, key: string) {
  try {
    return new URL(url).searchParams.get(key);
  } catch {
    return null;
  }
}
