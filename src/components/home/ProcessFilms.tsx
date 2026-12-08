import { VideoGallery } from "@/components/video/VideoGallery";
import { getFeaturedVideos } from "@/lib/content";

export function ProcessFilms() {
  const videos = getFeaturedVideos(3);
  if (videos.length === 0) return null;

  return (
    <section className="border-b border-graphite/10 bg-sand" aria-labelledby="process-films-title">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">Behind the process</p>
        <h2
          id="process-films-title"
          className="mt-4 max-w-none font-display text-[clamp(0.9rem,3.4vw,3.6rem)] leading-tight font-light tracking-[-0.03em] text-graphite uppercase whitespace-nowrap"
        >
          За кадром профессиональной работы
        </h2>
        <div className="mt-12">
          <VideoGallery videos={videos} />
        </div>
      </div>
    </section>
  );
}
