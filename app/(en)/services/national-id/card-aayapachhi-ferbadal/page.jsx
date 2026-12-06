import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/card-aayapachhi-ferbadal",
  title: "Update National ID After Receiving Card (NPR 500) — NagarikPortal",
  description:
    "Amend details after receiving your Nepal National ID card: NPR 500 online/bank payment steps, supporting documents, and printable A4 Replacement Form.",
  keywords: getTopicTags("nid-update-after-card"),
});

export default function Page() {
  return <NidCardReplacementView lang="en" />;
}
