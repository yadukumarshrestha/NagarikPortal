import NidAwasthaJachView from "@/components/views/NidAwasthaJachView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/awastha-jach",
  title: "Check National ID Card Status & SMS 30001 — NagarikPortal",
  description:
    "Check Nepal National ID card status on DONIDCR Citizen Portal using RSN or NIN, retrieve NIN via SMS 30001, find lost NIN, and access eNID.",
  keywords: getTopicTags("nid-status-check"),
});

export default function Page() {
  return <NidAwasthaJachView lang="en" />;
}
