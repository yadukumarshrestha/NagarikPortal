import Link from "next/link";
import { lp } from "@/lib/site";
import NidHelplineBar from "@/components/NidHelplineBar";

const NID_LINKS = [
  {
    path: "/services/national-id",
    np: "परिचयपत्र मुख्य",
    en: "Overview",
  },
  {
    path: "/services/national-id/naya-darta",
    np: "नयाँ दर्ता",
    en: "New Registration",
  },
  {
    path: "/services/national-id/naya-darta/required-documents",
    np: "आवश्यक कागजात",
    en: "Documents",
  },
  {
    path: "/services/national-id/awastha-jach",
    np: "अवस्था जाँच",
    en: "Check Status",
  },
  {
    path: "/services/national-id/card-line-prakriya",
    np: "कार्ड सङ्कलन",
    en: "Collect Card",
  },
  {
    path: "/services/national-id/card-na-chhapiyema",
    np: "नछापिएमा",
    en: "Not Printed",
  },
  {
    path: "/services/national-id/chhapinu-aghi-ferbadal",
    np: "छापिनुअघि सुधार",
    en: "Update Pre-Print",
  },
  {
    path: "/services/national-id/card-aayapachhi-ferbadal",
    np: "कार्ड आएपछि सुधार",
    en: "After Card Update",
  },
  {
    path: "/services/national-id/card-pratilipi",
    np: "हराएमा / प्रतिलिपि",
    en: "Lost / Replace",
  },
  {
    path: "/services/national-id/download-enid",
    np: "eNID डाउनलोड",
    en: "Download eNID",
  },
];

export default function NidSubNav({ lang, currentPath, showHelpline = true }) {
  const isNp = lang === "np";
  return (
    <div className="nid-nav-wrapper no-print">
      <nav
        className="nid-subnav"
        aria-label={isNp ? "राष्ट्रिय परिचयपत्र गाइड सूची" : "National ID Guides Navigation"}
      >
        <div className="nid-subnav-track">
          {NID_LINKS.map((item) => {
            const active = currentPath === item.path;
            return (
              <Link
                key={item.path}
                href={lp(lang, item.path)}
                aria-current={active ? "page" : undefined}
                className={`nid-subnav-link ${active ? "is-active" : ""}`}
              >
                {isNp ? item.np : item.en}
              </Link>
            );
          })}
        </div>
      </nav>

      {showHelpline && <NidHelplineBar lang={lang} compact />}
    </div>
  );
}

