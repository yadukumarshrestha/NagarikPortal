import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileSearch,
  MessageSquareText,
  Smartphone,
} from "lucide-react";
import NidSmsHelper from "@/components/NidSmsHelper";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { DONIDCR_PORTAL_URLS, nidAwasthaJachContent } from "@/data/nidAwasthaJach";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidAwasthaJachView({ lang }) {
  const data = nidAwasthaJachContent[lang] ?? nidAwasthaJachContent.np;
  const faqData = nidSubFaqs.awasthaJach[lang] ?? nidSubFaqs.awasthaJach.np;
  const s = data.sections;

  const parentHref = lp(lang, "/services/national-id");
  const newRegHref = lp(lang, "/services/national-id/naya-darta");
  const docsHref = lp(lang, "/services/national-id/naya-darta/required-documents");
  const downloadEnidHref = lp(lang, "/services/national-id/download-enid");
  const collectHref = lp(lang, "/services/national-id/card-line-prakriya");
  const notPrintedHref = lp(lang, "/services/national-id/card-na-chhapiyema");
  const updateBeforeHref = lp(lang, "/services/national-id/chhapinu-aghi-ferbadal");
  const url = site.url + lp(lang, "/services/national-id/awastha-jach");

  const tocItems = [s.portal, s.smsNin, s.findNin, s.smsNotify, s.office];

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
        keywords: getTopicTags("nid-status-check"),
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
        step: tocItems.map((item, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: item.title,
          text: item.subtitle,
          url: `${url}#${item.id}`,
        })),
      },
      buildWebAppNode({
        url,
        name: lang === "np" ? "SMS 30001 बाट NIN जाँच सहयोगी उपकरण" : "NID SMS 30001 Format Helper",
        description: lang === "np"
          ? "आवेदन नम्बर प्रविष्ट गरी 30001 मा पठाउने सही SMS (N <ApplicationNumber>) तयार गर्ने उपकरण।"
          : "Generates the exact SMS message format (N <ApplicationNumber>) to send to 30001 for checking NIN in Nepal.",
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

        <NidSubNav lang={lang} currentPath="/services/national-id/awastha-jach" />

        <header className="nid-hero-head">
          <p className="nid-eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="nid-subtitle">{data.subtitle}</p>

          <ol className="nid-flow" aria-label="Status Check Process">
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
            {/* 01. Online Citizen Portal */}
            <section className="guide-sec" id={s.portal.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.portal.num}</span>
                <div>
                  <h2>{s.portal.title}</h2>
                  <p>{s.portal.subtitle}</p>
                </div>
              </div>

              <div className="nid-portal-card status-portal-card">
                <div className="nid-portal-copy">
                  <p className="nid-portal-kicker">{s.portal.kicker}</p>
                  <h3>{s.portal.cardTitle}</h3>
                  <p>{s.portal.cardDesc}</p>
                </div>
                <div className="nid-portal-actions">
                  <a
                    href={DONIDCR_PORTAL_URLS.statusNp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-accent"
                  >
                    <span>{s.portal.btnNp}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={DONIDCR_PORTAL_URLS.statusEn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <span>{s.portal.btnEn}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <h3 className="guide-subhead">{s.portal.optionsTitle}</h3>
              <div className="guide-two-cards">
                {s.portal.options.map((opt) => (
                  <div key={opt.label} className="guide-mini-card">
                    <h4>{opt.label}</h4>
                    <p>{opt.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="guide-subhead">{s.portal.stepsTitle}</h3>
              <ol className="guide-steps">
                {s.portal.steps.map((step, i) => (
                  <li key={step}>
                    <span className="guide-step-idx tabular-nums">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.portal.note}</span>
              </p>
            </section>

            {/* 02. SMS Check via 30001 */}
            <section className="guide-sec" id={s.smsNin.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.smsNin.num}</span>
                <div>
                  <h2>{s.smsNin.title}</h2>
                  <p>{s.smsNin.subtitle}</p>
                </div>
              </div>

              <NidSmsHelper copy={s.smsNin} />

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.smsNin.note}</span>
              </p>
            </section>

            {/* 03. Find NIN Without Application Number & Download eNID */}
            <section className="guide-sec" id={s.findNin.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.findNin.num}</span>
                <div>
                  <h2>{s.findNin.title}</h2>
                  <p>{s.findNin.subtitle}</p>
                </div>
              </div>

              <div className="status-enid-banner">
                <div className="status-enid-copy">
                  <p className="status-enid-kicker">
                    <FileSearch size={15} aria-hidden="true" />
                    <span>{s.findNin.kicker}</span>
                  </p>
                  <h3>{s.findNin.cardTitle}</h3>
                  <p>{s.findNin.cardDesc}</p>
                </div>
                <div className="nid-portal-actions">
                  <a
                    href={lang === "np" ? DONIDCR_PORTAL_URLS.checkNinNp : DONIDCR_PORTAL_URLS.checkNinEn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>{s.findNin.ctaLabel}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={lang === "np" ? DONIDCR_PORTAL_URLS.checkNinEn : DONIDCR_PORTAL_URLS.checkNinNp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <span>{lang === "np" ? "English Portal" : s.findNin.secondaryLabel}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="guide-two-cards">
                <div className="guide-mini-card">
                  <h4>{s.findNin.fieldsTitle}</h4>
                  <ul className="guide-bullet-list">
                    {s.findNin.fields.map((field) => (
                      <li key={field}>{field}</li>
                    ))}
                  </ul>
                </div>

                <div className="guide-mini-card status-enid-feature">
                  <h4>{s.findNin.featureTitle}</h4>
                  <p>{s.findNin.featureDesc}</p>
                  <div className="status-enid-guide-wrap">
                    <Link href={downloadEnidHref} className="btn btn-primary status-enid-guide-btn">
                      <span>{lang === "np" ? "eNID डाउनलोड पूरा गाइड र पासवर्ड हेर्नुहोस्" : "Full eNID Download & Password Guide"}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* 04. SMS Notification for Printed Card */}
            <section className="guide-sec" id={s.smsNotify.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.smsNotify.num}</span>
                <div>
                  <h2>{s.smsNotify.title}</h2>
                  <p>{s.smsNotify.subtitle}</p>
                </div>
              </div>

              <div className="status-notify-grid">
                {s.smsNotify.points.map((pt, idx) => {
                  const Icon = idx === 1 ? MessageSquareText : idx === 2 ? Building2 : Smartphone;
                  return (
                    <div key={pt} className="guide-bio-card">
                      <span className="guide-bio-icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <p>{pt}</p>
                    </div>
                  );
                })}
              </div>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.smsNotify.note}</span>
              </p>
            </section>

            {/* 05. District Administration Office or Local Level */}
            <section className="guide-sec" id={s.office.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.office.num}</span>
                <div>
                  <h2>{s.office.title}</h2>
                  <p>{s.office.subtitle}</p>
                </div>
              </div>

              <h3 className="guide-subhead">{s.office.intro}</h3>
              <ol className="guide-steps">
                {s.office.steps.map((step, i) => (
                  <li key={step}>
                    <span className="guide-step-idx tabular-nums">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="guide-tips status-carry-box">
                <h3>{s.office.carryTitle}</h3>
                <ul>
                  {s.office.carryItems.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Related Guides CTA */}
            <div className="nid-portal-card">
              <div className="nid-portal-copy">
                <h3>{data.ctaTitle}</h3>
                <p>{data.ctaDesc}</p>
              </div>
              <div className="nid-portal-actions">
                <Link href={collectHref} className="btn btn-accent">
                  <span>{lang === "np" ? "कार्ड लिने प्रक्रिया हेर्नुहोस्" : "Card Collection Process"}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href={notPrintedHref} className="btn btn-ghost">
                  <span>{lang === "np" ? "कार्ड नछापिएमा के गर्ने?" : "If Card Is Not Printed"}</span>
                </Link>
                <Link href={updateBeforeHref} className="btn btn-ghost">
                  <span>{lang === "np" ? "छापिनुअघि विवरण अद्यावधिक" : "Update Before Print"}</span>
                </Link>
                <Link href={newRegHref} className="btn btn-ghost">
                  <span>{data.ctaNewReg}</span>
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
