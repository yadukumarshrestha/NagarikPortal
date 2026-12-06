import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/card-aayapachhi-ferbadal",
  title: "कार्ड आइसकेपछि विवरण फेरबदल वा प्रतिलिपि (रु. ५०० र A4 फाराम) — NagarikPortal",
  description:
    "राष्ट्रिय परिचयपत्र कार्ड आएपछि विवरण सच्याउने, रु. ५०० दस्तुर तिर्ने तरिका, आवश्यक सक्कल कागजात र प्रिन्ट गर्न मिल्ने A4 दरखास्त फाराम।",
  keywords: getTopicTags("nid-update-after-card"),
});

export default function Page() {
  return <NidCardReplacementView lang="np" />;
}
