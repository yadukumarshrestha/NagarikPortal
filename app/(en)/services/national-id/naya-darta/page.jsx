import NidNayaDartaView from "@/components/views/NidNayaDartaView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/naya-darta",
  title: "National ID New Enrollment & Registration in Nepal",
  description:
    "Start your National ID application in Nepal: DONIDCR pre-enrollment, required documents, biometric registration and a printable A4 offline form.",
  keywords: [...getTopicTags("nid-new-registration"), ...getTopicTags("nid-offline-form")],
});

export default function Page() {
  return <NidNayaDartaView lang="en" />;
}
