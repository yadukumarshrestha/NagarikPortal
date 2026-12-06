import NidDownloadEnidView from "@/components/views/NidDownloadEnidView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/services/national-id/download-enid",
  title: "Download eNID Card Online (OTP & PDF Password) — NagarikPortal",
  description:
    "Download your digital Nepal National ID (eNID) using 6-digit SMS OTP on Citizen Portal, plus the exact PDF unlock password formula and calculator.",
  keywords: getTopicTags("nid-download-enid"),
});

export default function Page() {
  return <NidDownloadEnidView lang="en" />;
}
