import NidCardLinePrakriyaView from "@/components/views/NidCardLinePrakriyaView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/card-line-prakriya",
  title: "National ID Card Collection Process & Checklist — NagarikPortal",
  description:
    "Verify if your National ID card is printed, see whether to collect from DAO or Ilaka office, and use the interactive collection document checklist.",
  keywords: getTopicTags("nid-card-collection"),
});

export default function Page() {
  return <NidCardLinePrakriyaView lang="en" />;
}
