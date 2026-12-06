import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/card-pratilipi",
  title: "Lost or Damaged National ID Card Replacement — NagarikPortal",
  description:
    "Replace a lost, stolen, damaged, or unusable Nepal National ID card: NPR 500 online/voucher payment, documents, and printable A4 Replacement Form.",
  keywords: getTopicTags("nid-lost-damaged"),
});

export default function Page() {
  return <NidCardReplacementView lang="en" variant="pratilipi" />;
}
