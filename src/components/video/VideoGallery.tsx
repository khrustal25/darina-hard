"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { VideoCover } from "@/components/video/VideoCover";
import { VideoDialog } from "@/components/video/VideoDialog";
import { videoCategoryLabel } from "@/data/videos";
import type { VideoItem } from "@/types/content";
import { cn } from "@/lib/cn";

function frameClass(item: VideoItem, index: number) {
  if (item.orientation === "portrait") return "md:col-span-4";
  return index % 2 === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-16";
}

export function VideoGallery({ videos }: { videos: VideoItem[] }) {
  const [active, setActive] = useState<VideoItem | null>(null);
  if (videos.length === 0) return null;

  return (
    <>
      <ul className="grid items-start gap-x-6 gap-y-12 md:grid-cols-12">
        {videos.map((item, index) => (
          <li key={item.id} className={cn("min-w-0", frameClass(item, index))}>
            <button type="button" className="group block w-full text-left" onClick={() => setActive(item)}>
              <span
                className={cn(
                  "relative block overflow-hidden bg-sand",
                  item.orientation === "portrait" ? "aspect-[9/16]" : "aspect-video",
                )}
              >
                <span className="absolute inset-0 block transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <VideoCover item={item} />
                </span>
                <span className="absolute top-1/2 left-1/2 inline-flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/80 bg-ivory/80 text-graphite transition-colors group-hover:bg-ivory">
                  <Play aria-hidden="true" size={18} />
                </span>
              </span>
              <span className="mt-5 block text-[11px] tracking-[0.22em] text-taupe uppercase">
                {videoCategoryLabel[item.category]}
                {item.duration ? ` / ${item.duration}` : ""}
              </span>
              <span className="mt-2 block font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-none font-light text-graphite">
                {item.title}
              </span>
              {item.description ? <span className="mt-3 block max-w-md text-sm leading-6 text-taupe">{item.description}</span> : null}
              <span className="sr-only">Смотреть видео</span>
            </button>
          </li>
        ))}
      </ul>
      <VideoDialog item={active} onClose={() => setActive(null)} />
    </>
  );
}
