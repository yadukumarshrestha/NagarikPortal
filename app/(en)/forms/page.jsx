import FormsIndexView from "@/components/views/FormsIndexView";
import { pageMetadata } from "@/lib/seo";
import { forms } from "@/data/forms";

export async function generateMetadata() {
  return pageMetadata({
    lang: "en",
    path: "/forms",
    title: "Printable Government Forms Nepal (A4 PDF) — NagarikPortal",
    description:
      "Fill and download official Nepal government A4 application forms in Romanized Nepali: NID Replacement Form, Offline Registration Form, Card Rejection Form, and Schedule-8 Update Form.",
    keywords: [
      "nepal government forms pdf",
      "nid replacement form",
      "nid offline form pdf",
      "nid card rejection form",
      "nid schedule 8 form",
      ...forms.flatMap((f) => f.keywords),
    ],
  });
}

export default function FormsIndexPage() {
  return <FormsIndexView lang="en" />;
}
