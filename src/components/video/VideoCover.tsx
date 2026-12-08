"use client";

import { useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import { detectVideoType } from "@/lib/media";
import { withBasePath } from "@/lib/paths";
import type { VideoItem } from "@/types/content";

export function VideoCover({ item }: { item: VideoItem }) {
  const frame = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const type = item.videoType ?? (item.videoUrl ? detectVideoType(item.videoUrl) : null);
  const file = type === "mp4" || type === "webm";

  useEffect(() => {
    if (item.thumbnail || !file) return;
    const node = frame.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setNear(true);
      },
      { rootMargin: "160px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [file, item.thumbnail]);

  useEffect(() => {
    const node = videoRef.current;
    if (!near || !node) return;
    const showFrame = () => {
      if (node.currentTime < 0.05) node.currentTime = 0.05;
    };
    node.addEventListener("loadeddata", showFrame);
    return () => node.removeEventListener("loadeddata", showFrame);
  }, [near]);

  if (item.thumbnail) {
    return <SiteImage src={item.thumbnail} alt="" tone="linen" sizes="(min-width: 1024px) 40vw, 100vw" />;
  }

  if (file && item.videoUrl) {
    return (
      <div ref={frame} className="absolute inset-0 bg-sand">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          muted
          playsInline
          preload={near ? "metadata" : "none"}
          src={near && item.videoUrl ? withBasePath(item.videoUrl) : undefined}
          aria-hidden="true"
        />
      </div>
    );
  }

  return <SiteImage alt="" tone="linen" sizes="(min-width: 1024px) 40vw, 100vw" />;
}
