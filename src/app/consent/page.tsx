import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { getLegalDocument } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

const document = getLegalDocument("consent");

export const metadata = pageMeta({
  title: document.title,
  description: document.description,
  path: document.path,
});

export default function ConsentPage() {
  return <LegalDocumentView document={document} />;
}
