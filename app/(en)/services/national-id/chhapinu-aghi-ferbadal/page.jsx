import NidUpdateBeforePrintView from "@/components/views/NidUpdateBeforePrintView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/chhapinu-aghi-ferbadal",
  title: "Update National ID Details Before Printing (Schedule-8) — NagarikPortal",
  description:
    "Correct personal details before your Nepal National ID card is printed: required original proofs, DAO verification, and printable A4 Schedule-8 form.",
  keywords: getTopicTags("nid-update-before-print"),
});

export default function Page() {
  return <NidUpdateBeforePrintView lang="en" />;
}
