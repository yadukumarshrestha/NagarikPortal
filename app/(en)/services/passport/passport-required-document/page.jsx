import PassportRequiredDocumentsView from "@/components/PassportRequiredDocumentsView";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata({
    lang: "en",
    path: "/services/passport/passport-required-document",
    title: "Nepal Passport Required Documents: Full Checklist",
    description: "Check the documents needed for a Nepali e-Passport in Nepal or abroad: citizenship, Minor ID, NIN, renewal, replacement and special-case certificates.",
    keywords: [
      "Nepal passport required documents",
      "passport documents Nepal",
      "e-passport documents checklist",
      "passport documents for minor Nepal",
      "passport renewal documents Nepal",
      "passport NIN requirement",
    ],
  });
}

export default function Page() {
  return <PassportRequiredDocumentsView lang="en" />;
}
