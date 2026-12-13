import NidRequiredDocsView from "@/components/views/NidRequiredDocsView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/required-documents",
  title: "राष्ट्रिय परिचयपत्र बनाउन आवश्यक कागजात (पूरा सूची)",
  description:
    "राष्ट्रिय परिचयपत्र दर्ताका लागि चाहिने नागरिकता, विवाह दर्ता, बसाइँसराइ र जन्ममिति प्रमाणका कागजातको सूची हेर्नुहोस्।",
  image: "/services/national-id/required-documents/og-image",
  modifiedTime: "2026-12-13T00:00:00.000Z",
  keywords: getTopicTags("nid-required-docs"),
});

export default function Page() {
  return <NidRequiredDocsView lang="np" />;
}
