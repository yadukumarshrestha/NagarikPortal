import Link from "next/link";
import { lp } from "@/lib/site";
import NidHelplineBar from "@/components/NidHelplineBar";

const NID_LINKS = [
  {
    path: "/services/national-id",
    np: "परिचयपत्र सेवा मुख्य",
    en: "NID Hub",
  },
  {
    path: "/services/national-id/naya-darta",
    np: "१. नयाँ दर्ता",
    en: "1. New Registration",
  },
  {
    path: "/services/national-id/naya-darta/required-documents",
    np: "आवश्यक कागजात",
    en: "Required Documents",
  },
  {
    path: "/services/national-id/awastha-jach",
    np: "२. अवस्था जाँच (Status)",
    en: "2. Check Status",
  },
  {
    path: "/services/national-id/card-line-prakriya",
    np: "३. कार्ड लिने प्रक्रिया",
    en: "3. Card Collection",
  },
  {
    path: "/services/national-id/card-na-chhapiyema",
    np: "४. कार्ड नछापिएमा",
    en: "4. Not Printed",
  },
  {
    path: "/services/national-id/chhapinu-aghi-ferbadal",
    np: "५. छापिनुअघि फेरबदल",
    en: "5. Update Before Print",
  },
  {
    path: "/services/national-id/card-aayapachhi-ferbadal",
    np: "६. कार्ड आएपछि फेरबदल",
    en: "6. After Card / Replace",
  },
  {
    path: "/services/national-id/card-pratilipi",
    np: "७. हरायो / बिग्रियो / प्रतिलिपि",
    en: "7. Lost / Damaged Card",
  },
  {
    path: "/services/national-id/download-enid",
    np: "Download eNID",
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

      {showHelpline && <NidHelplineBar lang={lang} />}
    </div>
  );
}

