import NidCardNotPrintedView from "@/components/views/NidCardNotPrintedView";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/services/national-id/card-na-chhapiyema",
  title: "राष्ट्रिय परिचयपत्र कार्ड नछापिएमा के गर्ने? (A4 परिवर्तन फाराम) — NagarikPortal",
  description:
    "कार्ड नछापिएमा घुम्ती टोली र कार्यालय प्रक्रिया, Plan for Production वा Not Approved / Terminated समाधान तथा डिजिटल A4 कार्ड परिवर्तन फाराम।",
  keywords: getTopicTags("nid-card-rejection"),
});

export default function Page() {
  return <NidCardNotPrintedView lang="np" />;
}
