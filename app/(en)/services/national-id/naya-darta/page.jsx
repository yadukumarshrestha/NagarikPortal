import NidNayaDartaView from "@/components/views/NidNayaDartaView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/naya-darta",
  title: "National ID New Registration & Offline Form — NagarikPortal",
  description:
    "9-step guide to DONIDCR National ID online pre-enrollment in Nepal plus a free printable A4 digital offline NID form with Romanized Nepali typing.",
  keywords: [...getTopicTags("nid-new-registration"), ...getTopicTags("nid-offline-form")],
});

export default function Page() {
  return <NidNayaDartaView lang="en" />;
}
