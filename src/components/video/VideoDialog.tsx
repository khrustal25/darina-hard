"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { resolveVideo } from "@/lib/media";
import { withBasePath } from "@/lib/paths";
import type { VideoItem } from "@/types/content";
import { cn } from "@/lib/cn";

export function VideoDialog({
  item,
  onClose,
}: {
  item: VideoItem | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const playback = item ? resolveVideo(item) : null;
  const portrait = item?.orientation === "portrait";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !item) return;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
  }, [item]);

  function requestClose() {
    videoRef.current?.pause();
    if (dialogRef.current?.open) dialogRef.current.close();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="video-dialog"
      aria-labelledby={item ? titleId : undefined}
      onClose={() => {
        videoRef.current?.pause();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) requestClose();
      }}
    >
      {item ? (
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <h2 id={titleId} className="font-display text-2xl font-light text-graphite">
                {item.title}
              </h2>
              {item.description ? <p className="mt-1 text-sm leading-6 text-taupe">{item.description}</p> : null}
            </div>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center border border-graphite/15 text-graphite"
              onClick={requestClose}
            >
              <X aria-hidden="true" size={18} />
              <span className="sr-only">Закрыть видео</span>
            </button>
          </div>
          <div className={cn("bg-espresso", portrait ? "mx-auto aspect-[9/16] w-full max-w-[24rem]" : "aspect-video w-full")}>
            {playback?.kind === "file" ? (
              <video
                ref={videoRef}
                key={item.id}
                className={cn("h-full w-full", portrait ? "object-contain bg-espresso" : "object-cover")}
                controls
                playsInline
                preload="metadata"
                poster={item.thumbnail ? withBasePath(item.thumbnail) : undefined}
              >
                <source src={withBasePath(playback.src)} type={playback.type === "webm" ? "video/webm" : "video/mp4"} />
              </video>
            ) : null}
            {playback?.kind === "iframe" ? (
              <iframe
                key={playback.src}
                className="h-full w-full"
                src={playback.src}
                title={item.title}
                loading="lazy"
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : null}
            {!playback ? (
              <p className="flex h-full items-center justify-center px-6 text-center text-sm text-ivory">
                Ссылку на видео не удалось открыть во встроенном плеере.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
