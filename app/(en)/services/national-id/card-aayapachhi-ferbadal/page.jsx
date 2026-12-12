import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/card-aayapachhi-ferbadal",
  title: "Update NID After Card Delivery: NPR 500",
  description:
    "Need to change NID details after card delivery? See the NPR 500 fee, payment steps, required proofs and how to submit the A4 update form.",
  keywords: getTopicTags("nid-update-after-card"),
});

export default function Page() {
  return <NidCardReplacementView lang="en" />;
}
