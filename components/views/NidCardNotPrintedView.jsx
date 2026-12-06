import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FilePenLine,
} from "lucide-react";
import NidCardRejectionForm from "@/components/NidCardRejectionForm";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import {
  nidCardNotPrintedContent,
  NOT_PRINTED_PORTAL_URLS,
} from "@/data/nidCardNotPrinted";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidCardNotPrintedView({ lang }) {
  const data = nidCardNotPrintedContent[lang] ?? nidCardNotPrintedContent.np;
  const faqData = nidSubFaqs.cardNaChhapiyema[lang] ?? nidSubFaqs.cardNaChhapiyema.np;
  const s = data.sections;

  const parentHref = lp(lang, "/services/national-id");
  const statusHref = lp(lang, "/services/national-id/awastha-jach");
  const collectHref = lp(lang, "/services/national-id/card-line-prakriya");
  const updateBeforeHref = lp(lang, "/services/national-id/chhapinu-aghi-ferbadal");
  const afterCardHref = lp(lang, "/services/national-id/card-aayapachhi-ferbadal");
  const enidHref = lp(lang, "/services/national-id/download-enid");
  const url = site.url + lp(lang, "/services/national-id/card-na-chhapiyema");

  const tocItems = [
    s.mobileTeam,
    s.officeTeam,
    s.statusCheck,
    s.requiredDocs,
    s.rejectionForm,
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
        keywords: getTopicTags("nid-card-rejection"),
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
          ? "राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम (A4 डिजिटल PDF)"
          : "National ID Card Rejection Form (A4 Digital PDF)",
        description: lang === "np"
          ? "Not Approved वा Terminated कार्ड सच्याउन प्रिन्ट गर्न मिल्ने A4 डिजिटल कार्ड परिवर्तन फाराम।"
          : "Printable 1-page A4 National ID Card Rejection Form for Not Approved / Terminated status.",
        lang,
      }),
      buildFaqNode({ id: `${url}#faq`, url, faqs: faqData.items }),
    ],
  };

  return (
    <div className="detail nid-page">
      <JsonLd data={schema} />
      <div className="container">
        {/* Guide Content (hidden during window.print so ONLY the exact A4 form prints) */}
        <div className="no-print">
          <Link href={parentHref} className="back">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{data.backLabel}</span>
          </Link>

          <NidSubNav lang={lang} currentPath="/services/national-id/card-na-chhapiyema" />

          <header className="nid-hero-head">
            <p className="nid-eyebrow">{data.eyebrow}</p>
            <h1>{data.title}</h1>
            <p className="nid-subtitle">{data.subtitle}</p>

            <ol className="nid-flow" aria-label="Not Printed Resolution Flow">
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
              {/* 01. Mobile Team Enrollment */}
              <section className="guide-sec" id={s.mobileTeam.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.mobileTeam.num}</span>
                  <div>
                    <h2>{s.mobileTeam.title}</h2>
                    <p>{s.mobileTeam.subtitle}</p>
                  </div>
                </div>
                <div className="notprinted-prose">
                  {s.mobileTeam.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              {/* 02. Permanent Office Enrollment */}
              <section className="guide-sec" id={s.officeTeam.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.officeTeam.num}</span>
                  <div>
                    <h2>{s.officeTeam.title}</h2>
                    <p>{s.officeTeam.subtitle}</p>
                  </div>
                </div>
                <div className="notprinted-prose">
                  {s.officeTeam.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              {/* 03. Status Check & Case-by-Case Actions */}
              <section className="guide-sec" id={s.statusCheck.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.statusCheck.num}</span>
                  <div>
                    <h2>{s.statusCheck.title}</h2>
                    <p>{s.statusCheck.subtitle}</p>
                  </div>
                </div>

                <div className="nid-portal-card status-portal-card">
                  <div className="nid-portal-copy">
                    <p className="nid-portal-kicker">{s.statusCheck.portalKicker}</p>
                    <h3>{s.statusCheck.portalTitle}</h3>
                    <p>{s.statusCheck.portalDesc}</p>
                  </div>
                  <div className="nid-portal-actions">
                    <a
                      href={NOT_PRINTED_PORTAL_URLS.citizenPortalNp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-accent"
                    >
                      <span>{s.statusCheck.btnNp}</span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    <a
                      href={NOT_PRINTED_PORTAL_URLS.citizenPortalEn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      <span>{s.statusCheck.btnEn}</span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                    <Link href={statusHref} className="btn btn-ghost">
                      <span>{s.statusCheck.btnGuide}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <h3 className="guide-subhead">{s.statusCheck.casesIntro}</h3>

                <div className="notprinted-cases">
                  {s.statusCheck.cases.map((item) => {
                    const actionHref =
                      item.actionType === "collect"
                        ? collectHref
                        : item.actionType === "form"
                          ? `#${s.rejectionForm.id}`
                          : statusHref;

                    return (
                      <article
                        key={item.code}
                        className={`notprinted-case is-${item.tone}`}
                      >
                        <div className="notprinted-case-head">
                          <code className="notprinted-case-code">{item.code}</code>
                          <h4>{item.title}</h4>
                        </div>
                        <p className="notprinted-case-desc">{item.desc}</p>
                        <div className="notprinted-case-foot">
                          {item.actionType === "form" ? (
                            <>
                              <a href={actionHref} className="btn btn-primary notprinted-case-btn">
                                <FilePenLine size={15} aria-hidden="true" />
                                <span>{item.actionLabel}</span>
                              </a>
                              {item.secondaryActionHref && (
                                <a
                                  href={item.secondaryActionHref}
                                  className="btn btn-ghost notprinted-case-btn"
                                >
                                  <span>{item.secondaryActionLabel}</span>
                                </a>
                              )}
                            </>
                          ) : (
                            <Link href={actionHref} className="btn btn-ghost notprinted-case-btn">
                              <span>{item.actionLabel}</span>
                              <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>

                <p className="guide-callout">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>
                    <strong>{s.statusCheck.warningTitle}</strong> {s.statusCheck.warningText}
                  </span>
                </p>
              </section>

              {/* 04. Required Documents for Rejected / Not Approved & Detail Edits */}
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
                      {s.requiredDocs.editRows.map((row) => (
                        <tr key={row.field}>
                          <td className="notprinted-doc-field">{row.field}</td>
                          <td>{row.docs}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="guide-callout">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>
                    <strong>{s.requiredDocs.noteTitle}</strong> {s.requiredDocs.noteText}
                  </span>
                </p>
              </section>
            </div>
          </div>
        </div>

        {/* 04. Interactive A4 Card Rejection / Correction Form */}
        <section className="notprinted-form-section" id={s.rejectionForm.id}>
          <div className="guide-sec-head notprinted-form-head no-print">
            <span className="guide-num tabular-nums">{s.rejectionForm.num}</span>
            <div>
              <h2>{s.rejectionForm.title}</h2>
              <p>{s.rejectionForm.subtitle}</p>
            </div>
          </div>

          <NidCardRejectionForm lang={lang} />
        </section>

        {/* Interconnected Bottom Links */}
        <div className="nid-portal-card notprinted-bottom-cta no-print">
          <div className="nid-portal-copy">
            <h2>{data.ctaTitle}</h2>
            <p>{data.ctaDesc}</p>
          </div>
          <div className="nid-portal-actions">
            <Link href={collectHref} className="btn btn-accent">
              <span>{data.ctaCollect}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={updateBeforeHref} className="btn btn-ghost">
              <span>
                {lang === "np"
                  ? "छापिनुअघि विवरण अद्यावधिक (अनुसूची–८)"
                  : "Update Before Print (Schedule-8)"}
              </span>
            </Link>
            <Link href={afterCardHref} className="btn btn-ghost">
              <span>
                {lang === "np" ? "कार्ड आएपछि प्रतिलिपि / फेरबदल" : "Card Replacement Form"}
              </span>
            </Link>
            <Link href={enidHref} className="btn btn-ghost">
              <span>{data.ctaEnid}</span>
            </Link>
            <Link href={statusHref} className="btn btn-ghost">
              <span>{data.ctaStatus}</span>
            </Link>
          </div>
        </div>

        <NidFaqSection title={faqData.title} items={faqData.items} className="no-print" />
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
