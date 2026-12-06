import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileText,
  HelpCircle,
} from "lucide-react";
import EnidPasswordHelper from "@/components/EnidPasswordHelper";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { ENID_OFFICIAL_URLS, nidDownloadEnidContent } from "@/data/nidDownloadEnid";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidDownloadEnidView({ lang }) {
  const data = nidDownloadEnidContent[lang] ?? nidDownloadEnidContent.np;
  const faqData = nidSubFaqs.downloadEnid[lang] ?? nidSubFaqs.downloadEnid.np;
  const s = data.sections;

  const parentHref = lp(lang, "/services/national-id");
  const statusHref = lp(lang, "/services/national-id/awastha-jach");
  const collectHref = lp(lang, "/services/national-id/card-line-prakriya");
  const docsHref = lp(lang, "/services/national-id/naya-darta/required-documents");
  const url = site.url + lp(lang, "/services/national-id/download-enid");

  const tocItems = [s.requirements, s.steps, s.password, s.troubleshooting];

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
        keywords: getTopicTags("nid-download-enid"),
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
        step: s.steps.list.map((st, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: st.title,
          text: st.text,
          url: `${url}#${s.steps.id}`,
        })),
      },
      buildWebAppNode({
        url,
        name: lang === "np" ? "eNID PDF पासवर्ड पत्ता लगाउने उपकरण" : "eNID PDF Password Generator",
        description: lang === "np"
          ? "नाम र विक्रम संवत् जन्म वर्षका आधारमा eNID PDF खोल्ने सही पासवर्ड (<FIRST4UPPER><BSYEAR>) देखाउने उपकरण।"
          : "Calculates the exact eNID PDF unlock password (<FIRST4UPPER><BSYEAR>) based on first name and Bikram Sambat birth year.",
        lang,
      }),
      buildFaqNode({ id: `${url}#faq`, url, faqs: faqData.items }),
    ],
  };

  return (
    <div className="detail nid-page">
      <JsonLd data={schema} />
      <div className="container">
        <Link href={parentHref} className="back">
          <ArrowLeft size={17} aria-hidden="true" />
          <span>{data.backLabel}</span>
        </Link>

        <NidSubNav lang={lang} currentPath="/services/national-id/download-enid" />

        <header className="nid-hero-head">
          <p className="nid-eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="nid-subtitle">{data.subtitle}</p>

          <ol className="nid-flow" aria-label="eNID Download Process">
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

          {/* Main Content Stream */}
          <div className="nid-guide-stream">
            {/* Official Citizen Portal & Manual Card */}
            <div className="nid-portal-card">
              <div className="nid-portal-copy">
                <p className="nid-portal-kicker">{data.portalCard.kicker}</p>
                <h2>{data.portalCard.title}</h2>
                <p>{data.portalCard.desc}</p>
              </div>
              <div className="nid-portal-actions">
                <a
                  href={ENID_OFFICIAL_URLS.portalNp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  <span>{data.portalCard.ctaNp}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href={ENID_OFFICIAL_URLS.portalEn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <span>{data.portalCard.ctaEn}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href={ENID_OFFICIAL_URLS.manualPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{data.portalCard.manualCta}</span>
                </a>
              </div>
            </div>

            {/* 01. Requirements */}
            <section className="guide-sec" id={s.requirements.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.requirements.num}</span>
                <div>
                  <h2>{s.requirements.title}</h2>
                  <p>{s.requirements.subtitle}</p>
                </div>
              </div>

              <div className="nid-docs-mandatory enid-prereq-box">
                <h3>{s.requirements.prereqTitle}</h3>
                <ul>
                  {s.requirements.prereqs.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="guide-subhead">{s.requirements.tableTitle}</h3>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {s.requirements.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.requirements.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-field">{row[0]}</td>
                        <td>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 02. Step-by-Step Process */}
            <section className="guide-sec" id={s.steps.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.steps.num}</span>
                <div>
                  <h2>{s.steps.title}</h2>
                  <p>{s.steps.subtitle}</p>
                </div>
              </div>

              <ol className="guide-steps">
                {s.steps.list.map((st, idx) => (
                  <li key={st.title} className="enid-step-row">
                    <span className="guide-step-idx tabular-nums">{idx + 1}</span>
                    <div>
                      <strong className="enid-step-title">{st.title}</strong>
                      <p className="enid-step-desc">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.steps.note}</span>
              </p>
            </section>

            {/* 03. PDF Password Format & Interactive Helper */}
            <section className="guide-sec" id={s.password.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.password.num}</span>
                <div>
                  <h2>{s.password.title}</h2>
                  <p>{s.password.subtitle}</p>
                </div>
              </div>

              <div className="guide-example">
                <h3>{s.password.ruleTitle}</h3>
                <p>{s.password.ruleDesc}</p>
                <p className="enid-rule-example">
                  <strong>{s.password.exampleLabel}</strong> {s.password.exampleDetail}
                </p>
              </div>

              <EnidPasswordHelper copy={s.password} />

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.password.shortNameNote}</span>
              </p>
            </section>

            {/* 04. Troubleshooting */}
            <section className="guide-sec" id={s.troubleshooting.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.troubleshooting.num}</span>
                <div>
                  <h2>{s.troubleshooting.title}</h2>
                  <p>{s.troubleshooting.subtitle}</p>
                </div>
              </div>

              <div className="nid-faq-list">
                {s.troubleshooting.items.map((item) => (
                  <article key={item.title} className="nid-faq-item">
                    <h3>
                      <HelpCircle size={17} aria-hidden="true" />
                      <span>{item.title}</span>
                    </h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Bottom Cross-Links CTA */}
            <div className="nid-portal-card">
              <div className="nid-portal-copy">
                <h2>{data.ctaTitle}</h2>
                <p>{data.ctaDesc}</p>
              </div>
              <div className="nid-portal-actions">
                <Link href={statusHref} className="btn btn-accent">
                  <span>{data.ctaStatus}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href={collectHref} className="btn btn-ghost">
                  <span>{lang === "np" ? "कार्ड लिने प्रक्रिया" : "Card Collection Process"}</span>
                </Link>
                <Link href={docsHref} className="btn btn-ghost">
                  <span>{data.ctaDocs}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <NidFaqSection title={faqData.title} items={faqData.items} />
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
