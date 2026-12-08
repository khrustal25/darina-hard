import type { ImageTone } from "@/types/content";

const fills: Record<ImageTone, string> = {
  wood: "#EAE2D8",
  sand: "#F7F4EF",
  linen: "#F4EFE8",
  graphite: "#343438",
};

export function ArchitecturalField({
  tone = "sand",
  label,
}: {
  tone?: ImageTone;
  label?: string;
}) {
  return (
    <div
      className="absolute inset-0"
      style={{ backgroundColor: fills[tone] }}
      aria-hidden={label ? undefined : true}
    >
      {label ? (
        <p className="absolute bottom-5 left-5 right-5 text-[11px] tracking-[0.18em] text-espresso/70 uppercase">
          {label}
        </p>
      ) : null}
    </div>
  );
}
