import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/card-aayapachhi-ferbadal",
  title: "राष्ट्रिय परिचयपत्र कार्ड आएपछि विवरण सच्याउने (रु. ५००)",
  description:
    "कार्ड प्राप्त भएपछि NID विवरण सच्याउने प्रक्रिया, रु. ५०० दस्तुर, भुक्तानी विधि, आवश्यक प्रमाण र A4 दरखास्त फाराम।",
  keywords: getTopicTags("nid-update-after-card"),
});

export default function Page() {
  return <NidCardReplacementView lang="np" />;
}
