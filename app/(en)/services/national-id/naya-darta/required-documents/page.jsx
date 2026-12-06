import NidRequiredDocsView from "@/components/views/NidRequiredDocsView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/naya-darta/required-documents",
  title: "National ID Required Documents Checklist (Nepal) — NagarikPortal",
  description:
    "Full checklist of mandatory citizenship rules and conditional proofs (marriage, migration, birth date) for online and offline National ID registration.",
  keywords: getTopicTags("nid-required-docs"),
});

export default function Page() {
  return <NidRequiredDocsView lang="en" />;
}
