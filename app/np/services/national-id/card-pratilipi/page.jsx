import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/card-pratilipi",
  title: "राष्ट्रिय परिचयपत्र हराएमा वा बिग्रिएमा: प्रतिलिपि",
  description:
    "राष्ट्रिय परिचयपत्र हराएमा वा बिग्रिएमा प्रतिलिपि लिने प्रक्रिया, रु. ५०० दस्तुर, आवश्यक कागजात र प्रिन्ट गर्न मिल्ने A4 फाराम।",
  keywords: getTopicTags("nid-lost-damaged"),
});

export default function Page() {
  return <NidCardReplacementView lang="np" variant="pratilipi" />;
}
