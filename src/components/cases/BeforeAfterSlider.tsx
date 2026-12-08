"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { ImageAsset } from "@/types/content";
import { withBasePath } from "@/lib/paths";

export function BeforeAfterSlider({
  before,
  after,
}: {
  before: ImageAsset;
  after: ImageAsset;
}) {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const rangeId = useId();

  function moveTo(clientX: number) {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }

  if (!before.src || !after.src) return null;

  return (
    <div
      ref={frame}
      className="relative aspect-[3/4] touch-none overflow-hidden bg-sand select-none sm:aspect-[4/5]"
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        moveTo(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
        moveTo(event.clientX);
      }}
    >
      <Image
        src={withBasePath(after.src)}
        alt={after.alt}
        fill
        draggable={false}
        sizes="(min-width: 1024px) 42vw, 100vw"
        className="object-cover"
        style={{ objectPosition: after.objectPosition ?? "center center" }}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src={withBasePath(before.src)}
          alt=""
          fill
          draggable={false}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover"
          style={{ objectPosition: before.objectPosition ?? "center center" }}
        />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-ivory" style={{ left: `${position}%` }} />
      <div
        className="pointer-events-none absolute top-1/2 size-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory bg-espresso/35"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      />
      <span className="pointer-events-none absolute top-4 left-4 bg-ivory/90 px-3 py-2 text-[11px] tracking-[0.18em] text-graphite uppercase">
        До
      </span>
      <span className="pointer-events-none absolute top-4 right-4 bg-ivory/90 px-3 py-2 text-[11px] tracking-[0.18em] text-graphite uppercase">
        После
      </span>
      <label className="sr-only" htmlFor={rangeId}>
        Сравнение фотографий до и после. {before.alt}. {after.alt}.
      </label>
      <input
        id={rangeId}
        className="ba-range absolute inset-0 z-10 h-full w-full"
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`До ${Math.round(position)} процентов кадра, после ${Math.round(100 - position)} процентов`}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
    </div>
  );
}
