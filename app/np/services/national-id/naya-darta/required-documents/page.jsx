import NidRequiredDocsView from "@/components/views/NidRequiredDocsView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/naya-darta/required-documents",
  title: "राष्ट्रिय परिचयपत्र बनाउन आवश्यक कागजात (पूरा सूची) — NagarikPortal",
  description:
    "नयाँ राष्ट्रिय परिचयपत्र बनाउँदा अनलाइन Pre-Enrollment र अफलाइन फाराम दुवैका लागि अनिवार्य नागरिकता र अवस्था अनुसार चाहिने कागजातको पूर्ण सूची।",
  keywords: getTopicTags("nid-required-docs"),
});

export default function Page() {
  return <NidRequiredDocsView lang="np" />;
}
