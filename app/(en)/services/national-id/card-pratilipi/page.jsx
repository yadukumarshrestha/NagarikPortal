import NidCardReplacementView from "@/components/views/NidCardReplacementView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/card-pratilipi",
  title: "NID Card Replacement in Nepal: Lost or Damaged",
  description:
    "Lost, stolen or broken National ID card? Learn the replacement steps, NPR 500 reprint fee, required documents and printable A4 form in Nepal.",
  keywords: getTopicTags("nid-lost-damaged"),
});

export default function Page() {
  return <NidCardReplacementView lang="en" variant="pratilipi" />;
}
