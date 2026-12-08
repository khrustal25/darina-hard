import type { LegalDocument } from "@/types/content";
import { Container } from "@/components/layout/Container";

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  return (
    <article>
      <Container className="py-16 md:py-24">
        <p className="text-[11px] tracking-[0.28em] text-taupe uppercase">Черновик / {document.updated}</p>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.92] font-light text-graphite uppercase">
          {document.title}
        </h1>
        <p className="mt-8 max-w-2xl border border-oak/30 bg-sand px-5 py-4 text-sm leading-7 text-espresso">
          {document.disclaimer}
        </p>
        <div className="mt-14 max-w-3xl space-y-10">
          {document.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-3xl font-light text-graphite">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-7 text-taupe">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
