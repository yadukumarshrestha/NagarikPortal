import PassportRequiredDocumentsView from "@/components/PassportRequiredDocumentsView";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata({
    lang: "np",
    path: "/services/passport/passport-required-document",
    title: "पासपोर्ट बनाउन आवश्यक कागजात: सम्पूर्ण सूची",
    description: "नेपालभित्र र विदेशबाट राहदानी बनाउन चाहिने नागरिकता, नाबालक परिचयपत्र, NIN, नवीकरण र विशेष अवस्थाका कागजातको चेकलिस्ट।",
    keywords: [
      "राहदानी बनाउन आवश्यक कागजात",
      "पासपोर्ट कागजात नेपाल",
      "e-passport documents Nepal",
      "नाबालक राहदानी कागजात",
      "राहदानी नवीकरण कागजात",
      "पासपोर्ट NIN",
    ],
  });
}

export default function Page() {
  return <PassportRequiredDocumentsView lang="np" />;
}
