import NidAwasthaJachView from "@/components/views/NidAwasthaJachView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/awastha-jach",
  title: "राष्ट्रिय परिचयपत्र अवस्था जाँच (Status Check) र SMS 30001 — NagarikPortal",
  description:
    "DONIDCR पोर्टलमा RSN वा NIN बाट कार्डको अवस्था जाँच गर्ने, 30001 मा SMS पठाएर NIN पत्ता लगाउने र Application Number बिना NIN खोज्ने तरिका।",
  keywords: getTopicTags("nid-status-check"),
});

export default function Page() {
  return <NidAwasthaJachView lang="np" />;
}
