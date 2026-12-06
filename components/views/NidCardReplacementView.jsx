import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FilePenLine,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import NidCardReplacementForm from "@/components/NidCardReplacementForm";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import {
  nidCardReplacementContent,
  REPLACEMENT_PORTAL_URLS,
} from "@/data/nidCardReplacement";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidCardReplacementView({ lang, variant = "after-card" }) {
  const data = nidCardReplacementContent[lang] ?? nidCardReplacementContent.np;
  const s = data.sections;
  const isPratilipi = variant === "pratilipi";
  const hero = isPratilipi && data.pratilipiHero
    ? data.pratilipiHero
    : { eyebrow: data.eyebrow, title: data.title, subtitle: data.subtitle };

  const faqBucket = isPratilipi ? nidSubFaqs.cardPratilipi : nidSubFaqs.cardAayapachhiFerbadal;
  const faqData = faqBucket[lang] ?? faqBucket.np;

  const currentPath = isPratilipi
    ? "/services/national-id/card-pratilipi"
    : "/services/national-id/card-aayapachhi-ferbadal";
  const parentHref = lp(lang, "/services/national-id");
  const beforePrintHref = lp(lang, "/services/national-id/chhapinu-aghi-ferbadal");
  const statusHref = lp(lang, "/services/national-id/awastha-jach");
  const enidHref = lp(lang, "/services/national-id/download-enid");
  const url = site.url + lp(lang, currentPath);

  const tocItems = [
    s.contactOffice,
    s.payment,
    s.fillForm,
    s.requiredDocs,
    s.submitOffice,
    s.importantNotes,
    s.replacementForm,
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: hero.title,
        description: hero.subtitle,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#howto`,
        keywords: getTopicTags(isPratilipi ? "nid-lost-damaged" : "nid-update-after-card"),
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: lang === "np" ? "गृहपृष्ठ" : "Home", url: site.url + lp(lang, "/") },
          { name: data.backLabel, url: site.url + parentHref },
          { name: hero.title, url },
        ],
      }),
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: hero.title,
        description: hero.subtitle,
        inLanguage: lang === "np" ? "ne-NP" : "en",
        estimatedCost: {
          "@type": "MonetaryAmount",
          currency: "NPR",
          value: "500",
        },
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
          ? "राष्ट्रिय परिचयपत्र प्रतिलिपि दरखास्त फाराम (A4 डिजिटल PDF)"
          : "National ID Card Replacement Form (A4 Digital PDF)",
        description: lang === "np"
          ? "कार्ड हराएमा, बिग्रिएमा वा विवरण सच्याउँदा रु. ५०० रसिदसँगै बुझाउने प्रिन्ट गर्न मिल्ने A4 प्रतिलिपि फाराम।"
          : "Printable 1-page A4 National ID Card Replacement Form with Romanized Nepali typing.",
        lang,
      }),
      buildFaqNode({ id: `${url}#faq`, url, faqs: faqData.items }),
    ],
  };

  return (
    <div className="detail nid-page">
      <JsonLd data={schema} />
      <div className="container">
        {/* Guide Content (hidden during window.print so ONLY the exact A4 Card Replacement Form prints) */}
        <div className="no-print">
          <Link href={parentHref} className="back">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{data.backLabel}</span>
          </Link>

          <NidSubNav lang={lang} currentPath={currentPath} />

          <header className="nid-hero-head">
            <p className="nid-eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="nid-subtitle">{hero.subtitle}</p>

            <p className="guide-callout rep-fee-banner">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>{data.feeHighlight}</span>
            </p>

            <ol className="nid-flow" aria-label="Post-Card Update and Replacement Flow">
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
              {/* 01. Contact Office First */}
              <section className="guide-sec" id={s.contactOffice.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.contactOffice.num}</span>
                  <div>
                    <h2>{s.contactOffice.title}</h2>
                    <p>{s.contactOffice.subtitle}</p>
                  </div>
                </div>
                <div className="notprinted-prose">
                  {s.contactOffice.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              {/* 02. How to Pay NPR 500 Fee (Online vs Offline) */}
              <section className="guide-sec" id={s.payment.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.payment.num}</span>
                  <div>
                    <h2>{s.payment.title}</h2>
                    <p>{s.payment.subtitle}</p>
                  </div>
                </div>

                {/* A. Online Payment */}
                <div className="rep-pay-block">
                  <div className="nid-portal-card status-portal-card">
                    <div className="nid-portal-copy">
                      <p className="nid-portal-kicker">{s.payment.online.badge}</p>
                      <h3>{s.payment.online.title}</h3>
                      <p>{s.payment.online.desc}</p>
                    </div>
                    <div className="nid-portal-actions">
                      <a
                        href={
                          lang === "np"
                            ? REPLACEMENT_PORTAL_URLS.reprintNp
                            : REPLACEMENT_PORTAL_URLS.reprintEn
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-accent"
                      >
                        <span>{s.payment.online.btnPortal}</span>
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <h3 className="guide-subhead">{s.payment.online.stepsTitle}</h3>
                  <ol className="guide-steps">
                    {s.payment.online.steps.map((step, i) => (
                      <li key={step}>
                        <span className="guide-step-idx tabular-nums">{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="rep-pay-specimen">
                    <div className="rep-specimen-head">
                      <CreditCard size={17} aria-hidden="true" />
                      <span>{s.payment.online.sampleLabel}</span>
                    </div>
                    <div className="rep-specimen-gateways">
                      {s.payment.online.gateways.map((gw, idx) => (
                        <span key={gw} className="rep-gateway-text">
                          {idx > 0 && <span aria-hidden="true"> · </span>}
                          {gw}
                        </span>
                      ))}
                    </div>
                    <dl className="rep-specimen-grid">
                      {s.payment.online.sampleRows.map(([k, v]) => (
                        <div key={k} className="rep-specimen-row">
                          <dt>{k}</dt>
                          <dd className="tabular-nums">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* B. Offline Payment */}
                <div className="rep-pay-block rep-pay-offline">
                  <div className="rep-offline-head">
                    <Landmark size={18} aria-hidden="true" />
                    <div>
                      <p className="nid-portal-kicker">{s.payment.offline.badge}</p>
                      <h3>{s.payment.offline.title}</h3>
                    </div>
                  </div>
                  <p className="notprinted-prose">{s.payment.offline.desc}</p>
                  <p className="guide-callout">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span>{s.payment.offline.note}</span>
                  </p>

                  <div className="rep-pay-specimen">
                    <div className="rep-specimen-head">
                      <Landmark size={17} aria-hidden="true" />
                      <span>{s.payment.offline.sampleLabel}</span>
                    </div>
                    <dl className="rep-specimen-grid">
                      {s.payment.offline.voucherRows.map(([k, v]) => (
                        <div key={k} className="rep-specimen-row">
                          <dt>{k}</dt>
                          <dd className="tabular-nums">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </section>

              {/* 03. Fill Out Replacement Card Form */}
              <section className="guide-sec" id={s.fillForm.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.fillForm.num}</span>
                  <div>
                    <h2>{s.fillForm.title}</h2>
                    <p>{s.fillForm.subtitle}</p>
                  </div>
                </div>
                <p className="notprinted-prose">{s.fillForm.desc}</p>
                <div className="collect-action-row">
                  <a href={`#${s.replacementForm.id}`} className="btn btn-primary">
                    <FilePenLine size={16} aria-hidden="true" />
                    <span>{s.fillForm.ctaLabel}</span>
                  </a>
                </div>
              </section>

              {/* 04. Required Original Documents & Marriage Example */}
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

                <div className="guide-example rep-example-gap">
                  <h3>{s.requiredDocs.marriageExampleTitle}</h3>
                  <p>{s.requiredDocs.marriageExampleText}</p>
                  <ul className="guide-bullet-list">
                    {s.requiredDocs.marriageBullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>

                <p className="notprinted-prose">{s.requiredDocs.marriageNote}</p>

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

              {/* 05. Submit Documents at Office */}
              <section className="guide-sec" id={s.submitOffice.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.submitOffice.num}</span>
                  <div>
                    <h2>{s.submitOffice.title}</h2>
                    <p>{s.submitOffice.subtitle}</p>
                  </div>
                </div>
                <div className="notprinted-prose">
                  {s.submitOffice.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>

              {/* 06. Important Information & Advice */}
              <section className="guide-sec" id={s.importantNotes.id}>
                <div className="guide-sec-head">
                  <span className="guide-num tabular-nums">{s.importantNotes.num}</span>
                  <div>
                    <h2>{s.importantNotes.title}</h2>
                    <p>{s.importantNotes.subtitle}</p>
                  </div>
                </div>

                <div className="guide-tips">
                  <ul>
                    {s.importantNotes.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="guide-callout">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>
                    <strong>{s.importantNotes.tipTitle}</strong> {s.importantNotes.tipText}
                  </span>
                </p>
              </section>
            </div>
          </div>
        </div>

        {/* 07. Interactive A4 Card Replacement Form */}
        <section className="notprinted-form-section" id={s.replacementForm.id}>
          <div className="guide-sec-head notprinted-form-head no-print">
            <span className="guide-num tabular-nums">{s.replacementForm.num}</span>
            <div>
              <h2>{s.replacementForm.title}</h2>
              <p>{s.replacementForm.subtitle}</p>
            </div>
          </div>

          <NidCardReplacementForm lang={lang} formBasePath={currentPath} />
        </section>

        {/* Interconnected Bottom Links */}
        <div className="nid-portal-card notprinted-bottom-cta no-print">
          <div className="nid-portal-copy">
            <h2>{data.ctaTitle}</h2>
            <p>{data.ctaDesc}</p>
          </div>
          <div className="nid-portal-actions">
            <Link href={beforePrintHref} className="btn btn-accent">
              <span>{data.ctaBeforePrint}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href={statusHref} className="btn btn-ghost">
              <span>{data.ctaStatus}</span>
            </Link>
            <Link href={enidHref} className="btn btn-ghost">
              <span>{data.ctaEnid}</span>
            </Link>
          </div>
        </div>

        <NidFaqSection title={faqData.title} items={faqData.items} className="no-print" />
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
