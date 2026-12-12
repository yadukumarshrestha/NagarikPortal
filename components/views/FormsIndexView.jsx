import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ExternalLink, FilePenLine } from "lucide-react";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { getForms, onlineOnlyFormServices } from "@/data/forms";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildWebPageNode } from "@/lib/seo";

function FormCard({ form, lang, isNp }) {
  return (
    <article className="forms-card">
      <div className="forms-card-meta tabular-nums">
        <span>{form.serviceName}</span>
        <span aria-hidden="true">·</span>
        <span>{form.pages}</span>
        <span aria-hidden="true">·</span>
        <span>{form.fee}</span>
      </div>

      <h3>
        <Link href={lp(lang, `/forms/${form.slug}`)}>{form.name}</Link>
      </h3>
      <p className="forms-card-desc">{form.short}</p>

      <ul className="forms-card-points">
        {form.highlights.map((pt) => (
          <li key={pt}>
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      <div className="forms-card-actions">
        <Link href={lp(lang, `/forms/${form.slug}`)} className="btn btn-primary">
          <FilePenLine size={16} aria-hidden="true" />
          <span>{isNp ? "A4 फाराम भर्नुहोस्" : "Open A4 Form"}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
        <Link href={lp(lang, form.guideHref)} className="btn btn-ghost">
          <BookOpen size={15} aria-hidden="true" />
          <span>{isNp ? "प्रक्रिया गाइड" : "Read Guide"}</span>
        </Link>
      </div>
    </article>
  );
}

export default function FormsIndexView({ lang }) {
  const isNp = lang === "np";
  const t = dict[lang] ?? dict.en;
  const items = getForms(lang);
  const nidForms = items.filter((f) => f.serviceSlug === "national-id");
  const drivingForms = items.filter((f) => f.serviceSlug === "driving-licence");
  const url = site.url + lp(lang, "/forms");

  const title = isNp
    ? "प्रिन्ट गर्न मिल्ने सरकारी A4 फारामहरू"
    : "Printable Nepal Government Forms (A4 PDF)";
  const lead = isNp
    ? "राष्ट्रिय परिचयपत्र (DONIDCR) र सवारी चालक अनुमतिपत्र (यातायात व्यवस्था कार्यालय) का लागि अलग–अलग आधिकारिक A4 आकारका आवेदन फारामहरू। रोमन अङ्ग्रेजीमा टाइप गर्दा स्वतः नेपालीमा बन्ने र सिधै PDF डाउनलोड तथा प्रिन्ट गर्न मिल्ने उपकरण।"
    : "Separate official A4 application forms for National ID (DONIDCR) and Driving Licence (DoTM). Type in everyday Romanized English (auto-converted to Nepali Devanagari), download crisp A4 PDFs, or print blank templates directly.";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: title,
        description: lead,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#forms-list`,
        keywords: items.flatMap((f) => f.keywords),
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: t.nav.home, url: site.url + lp(lang, "/") },
          { name: isNp ? "फारामहरू" : "Forms", url },
        ],
      }),
      {
        "@type": "CollectionPage",
        "@id": `${url}#forms-list`,
        name: title,
        url,
        inLanguage: t.htmlLang,
        hasPart: items.map((f) => ({
          "@type": "WebPage",
          name: f.name,
          url: site.url + lp(lang, `/forms/${f.slug}`),
        })),
      },
    ],
  };

  return (
    <div className="detail forms-hub-page">
      <JsonLd data={schema} />
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={isNp ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{isNp ? "फारामहरू" : "Forms"}</span>
        </nav>

        <header className="forms-hub-head">
          <h1 className="page-title">{title}</h1>
          <p className="detail-lead">{lead}</p>

          <nav className="forms-jump-bar" aria-label={isNp ? "सेवा छान्नुहोस्" : "Jump to section"}>
            <a href="#national-id-forms" className="forms-jump-link">
              {isNp
                ? `राष्ट्रिय परिचयपत्र फाराम (${nidForms.length})`
                : `National ID Forms (${nidForms.length})`}
            </a>
            <a href="#driving-licence-forms" className="forms-jump-link">
              {isNp
                ? `सवारी लाइसेन्स फाराम (${drivingForms.length})`
                : `Driving Licence Forms (${drivingForms.length})`}
            </a>
            <a href="#online-portals" className="forms-jump-link">
              {isNp ? "पूर्ण अनलाइन सेवाहरू (प्यान र पुलिस रिपोर्ट)" : "Online-Only Portals (PAN & PCC)"}
            </a>
          </nav>
        </header>

        <section
          id="national-id-forms"
          className="forms-service-group"
          aria-labelledby="nid-forms-heading"
        >
          <div className="forms-sec-top">
            <h2 id="nid-forms-heading">
              {isNp
                ? `१. राष्ट्रिय परिचयपत्र फारामहरू — DONIDCR (${nidForms.length})`
                : `1. National ID Forms — DONIDCR (${nidForms.length})`}
            </h2>
            <p className="forms-sec-note">
              {isNp
                ? "नयाँ अफलाइन दर्ता, अनुसूची–८ अद्यावधिक, कार्ड परिवर्तन र रु. ५०० प्रतिलिपि फाराम"
                : "Offline registration, Schedule-8 pre-print update, rejection & Rs. 500 replacement forms"}
            </p>
          </div>

          <div className="forms-grid">
            {nidForms.map((form) => (
              <FormCard key={form.slug} form={form} lang={lang} isNp={isNp} />
            ))}
          </div>
        </section>

        <section
          id="driving-licence-forms"
          className="forms-service-group"
          aria-labelledby="dl-forms-heading"
        >
          <div className="forms-sec-top">
            <h2 id="dl-forms-heading">
              {isNp
                ? `२. सवारी चालक अनुमतिपत्र फारामहरू — यातायात कार्यालय (${drivingForms.length})`
                : `2. Driving Licence Forms — DoTM Transport Office (${drivingForms.length})`}
            </h2>
            <p className="forms-sec-note">
              {isNp
                ? "स्वास्थ्य परीक्षण / रक्त समूह प्रमाणपत्र र नवीकरण / वर्ग थप / प्रतिलिपि दरखास्त फाराम"
                : "Medical & blood group fitness certificate plus renewal, category add & duplicate form"}
            </p>
          </div>

          <div className="forms-grid">
            {drivingForms.map((form) => (
              <FormCard key={form.slug} form={form} lang={lang} isNp={isNp} />
            ))}
          </div>
        </section>

        <section
          id="online-portals"
          className="forms-upcoming-sec"
          aria-labelledby="online-portals-heading"
        >
          <div className="forms-sec-top">
            <h2 id="online-portals-heading">
              {isNp
                ? "३. पूर्ण अनलाइन सरकारी सेवाहरू (कागजी फाराम नचाहिने)"
                : "3. 100% Online Government Services (No Paper Form Needed)"}
            </h2>
            <p className="forms-sec-note">
              {isNp
                ? "प्यान दर्ता र प्रहरी रिपोर्ट अनलाइन सरकारी पोर्टलबाटै सिधै भर्न सकिन्छ"
                : "PAN registration and Police Clearance are submitted directly via official .gov.np portals"}
            </p>
          </div>

          <div className="forms-upcoming-grid forms-online-grid">
            {onlineOnlyFormServices.map((item) => (
              <article key={item.serviceSlug} className="forms-upcoming-card forms-online-card">
                <p className="forms-upcoming-status">{item.status[lang]}</p>
                <h3>{item.name[lang]}</h3>
                <p>{item.desc[lang]}</p>
                <div className="forms-online-links">
                  <Link href={lp(lang, item.guideHref)} className="forms-upcoming-link">
                    <span>{isNp ? "सेवा गाइड हेर्नुहोस्" : "Read step-by-step guide"}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <a
                    href={item.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="forms-upcoming-link forms-portal-link"
                  >
                    <span>{isNp ? "आधिकारिक पोर्टल" : "Official Portal"}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
