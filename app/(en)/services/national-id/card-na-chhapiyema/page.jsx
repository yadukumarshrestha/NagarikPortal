import NidCardNotPrintedView from "@/components/views/NidCardNotPrintedView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/card-na-chhapiyema",
  title: "If National ID Card Is Not Printed & Rejection Form — NagarikPortal",
  description:
    "Fix unprinted National ID cards in Nepal: mobile team delays, Plan for Production, Not Approved / Terminated fixes, and printable A4 Card Rejection Form.",
  keywords: getTopicTags("nid-card-rejection"),
});

export default function Page() {
  return <NidCardNotPrintedView lang="en" />;
}
