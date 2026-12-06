import NidDownloadEnidView from "@/components/views/NidDownloadEnidView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/download-enid",
  title: "eNID कार्ड डाउनलोड गर्ने तरिका, OTP र PDF पासवर्ड — NagarikPortal",
  description:
    "DONIDCR को आधिकारिक OTP म्यानुअलअनुसार eNID डिजिटल कार्ड डाउनलोड गर्न चाहिने विवरण, ६ अंकको OTP प्रमाणीकरण र PDF पासवर्ड खोल्ने तरिका।",
  keywords: getTopicTags("nid-download-enid"),
});

export default function Page() {
  return <NidDownloadEnidView lang="np" />;
}
