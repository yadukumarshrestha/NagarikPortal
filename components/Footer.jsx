import Link from "next/link";
import Logo from "./Logo";
import { dict } from "@/lib/i18n";
import { services } from "@/data/services";
import { site, lp } from "@/lib/site";

const NID_FOOTER_LINKS = [
  {
    href: "/services/national-id/naya-darta",
    en: "NID New Registration",
    np: "नयाँ दर्ता र अफलाइन फाराम",
  },
  {
    href: "/services/national-id/awastha-jach",
    en: "NID Status Check (30001)",
    np: "अवस्था जाँच (SMS 30001)",
  },
  {
    href: "/services/national-id/card-line-prakriya",
    en: "Card Collection Process",
    np: "कार्ड लिने प्रक्रिया",
  },
  {
    href: "/services/national-id/card-na-chhapiyema",
    en: "Card Not Printed / Rejection",
    np: "कार्ड नछापिएमा / परिवर्तन",
  },
  {
    href: "/services/national-id/chhapinu-aghi-ferbadal",
    en: "Update Before Printing",
    np: "छापिनुअघि विवरण अद्यावधिक",
  },
  {
    href: "/services/national-id/card-pratilipi",
    en: "Lost / Damaged Card (NPR 500)",
    np: "हराएको / बिग्रिएको प्रतिलिपि",
  },
  {
    href: "/services/national-id/download-enid",
    en: "Download eNID Card",
    np: "eNID कार्ड डाउनलोड",
  },
];

export default function Footer({ lang }) {
  const isNp = lang === "np";
  const t = dict[lang] ?? dict.en;
  const f = t.footer;

  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>{f.tagline}</p>
          <p className="footer-note">{f.note}</p>
        </div>

        <div>
          <h4>{f.services}</h4>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={lp(lang, `/services/${s.slug}`)}>{s.name[lang]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{isNp ? "राष्ट्रिय परिचयपत्र गाइड" : "National ID Guides"}</h4>
          <ul>
            {NID_FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={lp(lang, item.href)}>{isNp ? item.np : item.en}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{f.official}</h4>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <a href={s.site} target="_blank" rel="noopener noreferrer">{s.office[lang]}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{f.contact}</h4>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp: {site.whatsapp}</a></li>
            <li>{site.location[lang]}</li>
            {site.social.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer me">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. {f.rights}</span>
        <nav className="footer-legal" aria-label="Legal and Sitemaps">
          {f.legal.map((l) => (
            <Link key={l.slug} href={lp(lang, `/${l.slug}`)}>{l.label}</Link>
          ))}
          <Link href={lp(lang, "/sitemap")}>{isNp ? "साइटम्याप" : "Sitemap"}</Link>
          <a href="/sitemap.xml">XML Sitemap</a>
        </nav>
      </div>
    </footer>
  );
}
