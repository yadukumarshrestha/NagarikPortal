import NidRequiredDocsView from "@/components/views/NidRequiredDocsView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/required-documents",
  title: "National ID Required Documents in Nepal (Checklist)",
  description:
    "Check the documents required for National ID registration in Nepal, including citizenship and extra proof for marriage, migration, and date-of-birth verification.",
  image: "/services/national-id/required-documents/og-image",
  modifiedTime: "2026-12-13T00:00:00.000Z",
  keywords: getTopicTags("nid-required-docs"),
});

export default function Page() {
  return <NidRequiredDocsView lang="en" />;
}
