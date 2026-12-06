import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/card-pratilipi",
  title: "कार्ड हरायो, बिग्रियो वा नष्ट भयो? प्रतिलिपि कार्ड प्रक्रिया — NagarikPortal",
  description:
    "राष्ट्रिय परिचयपत्र हराएमा, बिग्रिएमा, नष्ट भएमा वा प्रयोग गर्न नमिल्ने भएमा रु. ५०० दस्तुर तिरेर प्रतिलिपि कार्ड लिने प्रक्रिया र डिजिटल A4 फाराम।",
  keywords: getTopicTags("nid-lost-damaged"),
});

export default function Page() {
  return <NidCardReplacementView lang="np" variant="pratilipi" />;
}
