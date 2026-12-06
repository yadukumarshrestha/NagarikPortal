import NidUpdateBeforePrintView from "@/components/views/NidUpdateBeforePrintView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/chhapinu-aghi-ferbadal",
  title: "कार्ड नछापिँदै विवरण फेरबदल वा अद्यावधिक (अनुसूची–८ A4 फाराम) — NagarikPortal",
  description:
    "राष्ट्रिय परिचयपत्र छापिनुअघि नै विवरण सच्याउने वा अद्यावधिक गर्ने तरिका, आवश्यक सक्कल कागजात र प्रिन्ट गर्न मिल्ने अनुसूची–८ A4 फाराम।",
  keywords: getTopicTags("nid-update-before-print"),
});

export default function Page() {
  return <NidUpdateBeforePrintView lang="np" />;
}
