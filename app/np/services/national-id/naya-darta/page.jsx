import NidNayaDartaView from "@/components/views/NidNayaDartaView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/naya-darta",
  title: "राष्ट्रिय परिचयपत्र नयाँ दर्ता: अनलाइन र अफलाइन फाराम",
  description:
    "पहिलो पटक राष्ट्रिय परिचयपत्र दर्ता गर्ने प्रक्रिया: DONIDCR Pre-Enrollment, आवश्यक कागजात, बायोमेट्रिक र प्रिन्ट गर्न मिल्ने A4 फाराम।",
  keywords: [...getTopicTags("nid-new-registration"), ...getTopicTags("nid-offline-form")],
});

export default function Page() {
  return <NidNayaDartaView lang="np" />;
}
