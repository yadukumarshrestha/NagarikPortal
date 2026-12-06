import NidCardLinePrakriyaView from "@/components/views/NidCardLinePrakriyaView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/card-line-prakriya",
  title: "राष्ट्रिय परिचयपत्र कार्ड लिने प्रक्रिया र कागजात चेकलिस्ट — NagarikPortal",
  description:
    "राष्ट्रिय परिचयपत्र कार्ड छापिए नछापिएको जाँच गर्ने, जिल्ला वा इलाका प्रशासन कार्यालयबाट कार्ड लिने स्थान र आवश्यक कागजातको पूरा चेकलिस्ट।",
  keywords: getTopicTags("nid-card-collection"),
});

export default function Page() {
  return <NidCardLinePrakriyaView lang="np" />;
}
