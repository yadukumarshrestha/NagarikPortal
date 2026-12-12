import FormsIndexView from "@/components/views/FormsIndexView";
import { pageMetadata } from "@/lib/seo";
import { forms } from "@/data/forms";

export async function generateMetadata() {
  return pageMetadata({
    lang: "np",
    path: "/forms",
    title: "प्रिन्ट गर्न मिल्ने सरकारी A4 फारामहरू (PDF) — NagarikPortal",
    description:
      "नेपालका सरकारी सेवाका रोमन नेपालीमा भरेर प्रिन्ट गर्न मिल्ने A4 फारामहरू: राष्ट्रिय परिचयपत्र प्रतिलिपि फाराम, अफलाइन दर्ता फाराम, कार्ड परिवर्तन र अनुसूची–८ फाराम।",
    keywords: [
      "नेपाली सरकारी फाराम डाउनलोड",
      "राष्ट्रिय परिचयपत्र प्रतिलिपि फाराम",
      "nid replacement form",
      "nid offline form",
      ...forms.flatMap((f) => f.keywords),
    ],
  });
}

export default function NepaliFormsIndexPage() {
  return <FormsIndexView lang="np" />;
}
