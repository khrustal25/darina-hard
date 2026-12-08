import { SiteImage } from "@/components/ui/SiteImage";
import type { ImageAsset } from "@/types/content";

export function BeforeAfterPair({
  before,
  after,
}: {
  before: ImageAsset;
  after: ImageAsset;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      <figure className="min-w-0">
        <div className="flex items-center justify-center bg-sand p-2 sm:p-3">
          <SiteImage
            src={before.src}
            alt={before.alt}
            tone="sand"
            fit="contain"
            sizes="(min-width: 640px) 40vw, 100vw"
            className="max-h-[70vh]"
          />
        </div>
        <figcaption className="mt-3 text-[11px] tracking-[0.22em] text-taupe uppercase">До</figcaption>
      </figure>
      <figure className="min-w-0">
        <div className="flex items-center justify-center bg-sand p-2 sm:p-3">
          <SiteImage
            src={after.src}
            alt={after.alt}
            tone="sand"
            fit="contain"
            sizes="(min-width: 640px) 40vw, 100vw"
            className="max-h-[70vh]"
          />
        </div>
        <figcaption className="mt-3 text-[11px] tracking-[0.22em] text-taupe uppercase">После</figcaption>
      </figure>
    </div>
  );
}
