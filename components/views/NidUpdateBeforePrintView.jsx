import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import NidUpdateBeforePrintForm from "@/components/NidUpdateBeforePrintForm";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import {
  nidUpdateBeforePrintContent,
  UPDATE_BEFORE_PRINT_PORTAL_URLS,
} from "@/data/nidUpdateBeforePrint";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidUpdateBeforePrintView({ lang }) {
  const data = nidUpdateBeforePrintContent[lang] ?? nidUpdateBeforePrintContent.np;
  const faqData = nidSubFaqs.chhapinuAghiFerbadal[lang] ?? nidSubFaqs.chhapinuAghiFerbadal.np;
  const s = data.sections;

  const parentHref = lp(lang, "/services/national-id");
  const statusHref = lp(lang, "/services/national-id/awastha-jach");
  const notPrintedHref = lp(lang, "/services/national-id/card-na-chhapiyema");
  const afterCardHref = lp(lang, "/services/national-id/card-aayapachhi-ferbadal");
  const collectHref = lp(lang, "/services/national-id/card-line-prakriya");
  const url = site.url + lp(lang, "/services/national-id/chhapinu-aghi-ferbadal");

  const tocItems = [
    s.whenApplicable,
    s.process,
    s.requiredDocs,
    s.anusuchiForm,
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: data.title,
        description: data.subtitle,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#howto`,
        keywords: getTopicTags("nid-update-before-print"),
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: lang === "np" ? "गृहपृष्ठ" : "Home", url: site.url + lp(lang, "/") },
          { name: data.backLabel, url: site.url + parentHref },
          { name: data.title, url },
        ],
      }),
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: data.title,
        description: data.subtitle,
        inLanguage: lang === "np" ? "ne-NP" : "en",
        step: tocItems.map((sec, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: sec.title,
          text: sec.subtitle,
          url: `${url}#${sec.id}`,
        })),
      },
      buildWebAppNode({
        url,
        name: lang === "np"
          ? "अनुसूची–८ राष्ट्रिय परिचयपत्र विवरण अद्यावधिक फाराम (A4 डिजिटल PDF)"
          : "National ID Schedule-8 (Anusuchi-8) Update Form (A4 PDF)",
        description: lang === "np"
          ? "नियम १२(२) अनुसार कार्ड छापिनुअघि विवरण अद्यावधिक गर्न प्रिन्ट गर्न मिल्ने A4 अनुसूची–८ फाराम।"
          : "Printable 1-page A4 Schedule-8 (Rule 12(2)) application form to update NID details before printing.",
        lang,
      }),
      buildFaqNode({ id: `${url}#faq`, url, faqs: faqData.items }),
    ],
  };

  return (
    <div className="detail nid-page">
      <JsonLd data={schema} />
      <div className="container">
        {/* Guide Content (hidden during window.print so ONLY the exact A4 Schedule-8 form prints) */}
        <div className="no-print">
          <Link href={parentHref} className="back">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{data.backLabel}</span>
          </Link>

          <NidSubNav lang={lang} currentPath="/services/national-id/chhapinu-aghi-ferbadal" />

          <header className="nid-hero-head">
            <p className="nid-eyebrow">{data.eyebrow}</p>
            <h1>{data.title}</h1>
            <p className="nid-subtitle">{data.subtitle}</p>

            <ol className="nid-flow" aria-label="Pre-Print Update Flow">
              {data.flowSteps.map((step, idx) => (
                <li key={step} className="nid-flow-item">
                  <span className="nid-flow-step">
                    <span className="nid-flow-num tabular-nums">0{idx + 1}</span>
                    <span>{step}</span>
                  </span>
                  {idx < data.flowSteps.length - 1 && (
                    <ArrowRight size={15} className="nid-flow-sep" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </header>

          <div className="nid-online-layout">
            {/* Sticky Quick Navigation */}
            <aside className="nid-toc" aria-label={data.tocTitle}>
              <div className="nid-toc-card">
                <p className="nid-toc-title">{data.tocTitle}</p>
                <nav className="nid-toc-list">
                  {tocItems.map((item) => (
                    <a key={item.id} href={`#${item.id}`} className="nid-toc-link">
                      <span className="nid-toc-num tabular-nums">{item.num}</span>
                      <span>{item.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Guide Stream */}
            <div className="nid-guide-stream">
              {/* 01. When Applicable */}
              <section className="guide-sec" id={s.whenApplicable.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.whenApplicable.num}</span>
                  <div>
                    <h2>{s.whenApplicable.title}</h2>
                    <p>{s.whenApplicable.subtitle}</p>
                  </div>
                </div>
                <div className="notprinted-prose">
                  {s.whenApplicable.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="nid-portal-card status-portal-card upd-portal-gap">
                  <div className="nid-portal-copy">
                    <h3>{s.whenApplicable.portalTitle}</h3>
                    <p>{s.whenApplicable.portalDesc}</p>
                  </div>
                  <div className="nid-portal-actions">
                    <a
                      href={
                        lang === "np"
                          ? UPDATE_BEFORE_PRINT_PORTAL_URLS.citizenPortalNp
                          : UPDATE_BEFORE_PRINT_PORTAL_URLS.citizenPortalEn
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-accent"
                    >
                      <span>{s.whenApplicable.btnNp}</span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    <Link href={statusHref} className="btn btn-ghost">
                      <span>{s.whenApplicable.btnStatusGuide}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>

              {/* 02. Step-by-Step Update Process */}
              <section className="guide-sec" id={s.process.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.process.num}</span>
                  <div>
                    <h2>{s.process.title}</h2>
                    <p>{s.process.subtitle}</p>
                  </div>
                </div>

                <ol className="guide-steps">
                  {s.process.steps.map((step, i) => (
                    <li key={step}>
                      <span className="guide-step-idx tabular-nums">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="guide-callout upd-callout-stack">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <div>
                    <span>
                      <strong>{s.process.calloutTitle}</strong> {s.process.calloutText}
                    </span>
                    <div className="upd-callout-link-row">
                      <Link href={notPrintedHref} className="btn btn-ghost notprinted-case-btn">
                        <span>{s.process.calloutLinkLabel}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </section>

              {/* 03. Required Original Documents */}
              <section className="guide-sec" id={s.requiredDocs.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.requiredDocs.num}</span>
                  <div>
                    <h2>{s.requiredDocs.title}</h2>
                    <p>{s.requiredDocs.subtitle}</p>
                  </div>
                </div>

                <div className="guide-tips">
                  <h3>{s.requiredDocs.mandatoryTitle}</h3>
                  <ul>
                    {s.requiredDocs.mandatoryItems.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <h3 className="guide-subhead">{s.requiredDocs.editIntro}</h3>

                <div className="guide-table-wrap">
                  <table className="guide-table">
                    <thead>
                      <tr>
                        {s.requiredDocs.tableHeaders.map((header) => (
                          <th key={header} scope="col">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.requiredDocs.rows.map((row) => (
                        <tr key={row.field}>
                          <td className="notprinted-doc-field">{row.field}</td>
                          <td>{row.docs}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* 04. Interactive A4 Anusuchi-8 Form */}
        <section className="notprinted-form-section" id={s.anusuchiForm.id}>
          <div className="guide-sec-head notprinted-form-head no-print">
            <span className="guide-num tabular-nums">{s.anusuchiForm.num}</span>
            <div>
              <h2>{s.anusuchiForm.title}</h2>
              <p>{s.anusuchiForm.subtitle}</p>
            </div>
          </div>

          <NidUpdateBeforePrintForm lang={lang} />
        </section>

        {/* Interconnected Bottom Links */}
        <div className="nid-portal-card notprinted-bottom-cta no-print">
          <div className="nid-portal-copy">
            <h2>{data.ctaTitle}</h2>
            <p>{data.ctaDesc}</p>
          </div>
          <div className="nid-portal-actions">
            <Link href={notPrintedHref} className="btn btn-accent">
              <span>{data.ctaNotPrinted}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={afterCardHref} className="btn btn-ghost">
              <span>
                {lang === "np"
                  ? "कार्ड आएपछि फेरबदल / प्रतिलिपि"
                  : "After Receiving Card / Replacement"}
              </span>
            </Link>
            <Link href={statusHref} className="btn btn-ghost">
              <span>{data.ctaStatus}</span>
            </Link>
            <Link href={collectHref} className="btn btn-ghost">
              <span>{data.ctaCollect}</span>
            </Link>
          </div>
        </div>

        <NidFaqSection title={faqData.title} items={faqData.items} className="no-print" />
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
