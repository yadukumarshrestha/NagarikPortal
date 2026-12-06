import NidNayaDartaView from "@/components/views/NidNayaDartaView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/naya-darta",
  title: "राष्ट्रिय परिचयपत्र नयाँ दर्ता: अनलाइन र A4 अफलाइन फारम — NagarikPortal",
  description:
    "राष्ट्रिय परिचयपत्र (NID) नयाँ दर्ताका लागि अनलाइन Pre-Enrollment भर्ने ९ चरणको गाइड तथा प्रिन्ट गर्न मिल्ने डिजिटल A4 अफलाइन निवेदन फाराम।",
  keywords: [...getTopicTags("nid-new-registration"), ...getTopicTags("nid-offline-form")],
});

export default function Page() {
  return <NidNayaDartaView lang="np" />;
}
