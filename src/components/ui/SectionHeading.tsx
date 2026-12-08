import { DisplayTitle } from "@/components/ui/DisplayTitle";

export function SectionHeading({
  index,
  title,
  text,
  tone = "light",
}: {
  index?: string;
  title: string;
  text?: string;
  tone?: "light" | "dark";
}) {
  const titleColor = tone === "dark" ? "text-ivory" : "text-graphite";
  const muted = tone === "dark" ? "text-ivory/70" : "text-taupe";

  return (
    <div className="@container max-w-3xl">
      {index ? (
        <p className={`text-[11px] tracking-[0.28em] uppercase ${muted}`}>{index}</p>
      ) : null}
      <DisplayTitle
        as="h2"
        title={title}
        className={`mt-4 font-display text-[clamp(1.45rem,5.2vw,4rem)] leading-[0.95] font-light tracking-[-0.03em] uppercase ${titleColor}`}
      />
      {text ? <p className={`mt-6 max-w-xl text-[15px] leading-7 ${muted}`}>{text}</p> : null}
    </div>
  );
}
