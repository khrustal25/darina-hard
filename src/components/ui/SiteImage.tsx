"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ArchitecturalField } from "@/components/ui/ArchitecturalField";
import type { ImageTone } from "@/types/content";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";

type Props = {
  src?: string;
  alt: string;
  tone?: ImageTone;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
  objectPositionMobile?: string;
  /** cover — заполняет блок (герой). contain — фото целиком, без обрезки. */
  fit?: "cover" | "contain";
  className?: string;
};

export function SiteImage({
  src,
  alt,
  tone = "sand",
  sizes = "100vw",
  priority = false,
  objectPosition,
  objectPositionMobile,
  fit = "cover",
  className,
}: Props) {
  const [failed, setFailed] = useState(false);
  const imageSrc = src ? withBasePath(src) : undefined;
  const showImage = Boolean(imageSrc) && !failed;
  const positioned = Boolean(objectPosition || objectPositionMobile);

  if (fit === "contain") {
    if (!showImage) {
      return (
        <div className={cn("relative min-h-[40vh] w-full bg-sand", className)}>
          <ArchitecturalField tone={tone} />
          <span className="sr-only">{alt}. Фотография будет добавлена в папку public.</span>
        </div>
      );
    }

    return (
      <Image
        src={imageSrc as string}
        alt={alt}
        width={1600}
        height={2000}
        sizes={sizes}
        quality={90}
        priority={priority}
        className={cn("mx-auto h-auto max-h-[80vh] w-auto max-w-full", className)}
        style={{ width: "auto", height: "auto" }}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className="absolute inset-0"
      style={
        positioned
          ? ({
              "--pos-m": objectPositionMobile ?? objectPosition ?? "center center",
              "--pos-d": objectPosition ?? "center center",
            } as CSSProperties)
          : undefined
      }
    >
      {showImage ? (
        <Image
          src={imageSrc as string}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={90}
          className={cn(
            "object-cover",
            positioned ? "portrait-media" : "object-center",
            className,
          )}
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <ArchitecturalField tone={tone} />
          <span className="sr-only">{alt}. Фотография будет добавлена в папку public.</span>
        </>
      )}
    </div>
  );
}
