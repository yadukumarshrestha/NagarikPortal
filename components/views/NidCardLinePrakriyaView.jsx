import Link from "next/link";
import { ArrowLeft, ArrowRight, AlertTriangle, ExternalLink } from "lucide-react";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { CARD_STATUS_PORTAL, nidCardCollectionContent } from "@/data/nidCardCollection";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidCardLinePrakriyaView({ lang }) {
  const data = nidCardCollectionContent[lang] ?? nidCardCollectionContent.np;
  const faqData = nidSubFaqs.cardLinePrakriya[lang] ?? nidSubFaqs.cardLinePrakriya.np;
  const s = data.sections;

  const parentHref = lp(lang, "/services/national-id");
  const statusHref = lp(lang, "/services/national-id/awastha-jach");
  const enidHref = lp(lang, "/services/national-id/download-enid");
  const notPrintedHref = lp(lang, "/services/national-id/card-na-chhapiyema");
  const updateBeforeHref = lp(lang, "/services/national-id/chhapinu-aghi-ferbadal");
  const newRegHref = lp(lang, "/services/national-id/naya-darta");
  const url = site.url + lp(lang, "/services/national-id/card-line-prakriya");

  const tocItems = [s.verify, s.where, s.checklist];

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
        keywords: getTopicTags("nid-card-collection"),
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
        supply: s.checklist.items.map((item) => ({ "@type": "HowToSupply", name: item })),
        step: tocItems.map((sec, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: sec.title,
          text: sec.subtitle,
          url: `${url}#${sec.id}`,
        })),
      },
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

        <NidSubNav lang={lang} currentPath="/services/national-id/card-line-prakriya" />

        <header className="nid-hero-head">
          <p className="nid-eyebrow">{data.eyebrow}</p>
          <h1>{data.title}</h1>
          <p className="nid-subtitle">{data.subtitle}</p>

          <ol className="nid-flow" aria-label="Card Collection Flow">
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
          {/* Sticky Quick Index */}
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
            {/* 01. Check Whether Card Is Printed */}
            <section className="guide-sec" id={s.verify.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.verify.num}</span>
                <div>
                  <h2>{s.verify.title}</h2>
                  <p>{s.verify.subtitle}</p>
                </div>
              </div>

              <h3 className="guide-subhead">{s.verify.stepsTitle}</h3>
              <ol className="guide-steps">
                {s.verify.steps.map((step, i) => (
                  <li key={step}>
                    <span className="guide-step-idx tabular-nums">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="collect-action-row">
                <a
                  href={CARD_STATUS_PORTAL[lang] ?? CARD_STATUS_PORTAL.np}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>{s.verify.portalCta}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link href={statusHref} className="btn btn-ghost">
                  <span>{s.verify.statusGuideCta}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.verify.note}</span>
              </p>
            </section>

            {/* 02. Where to Collect the Card */}
            <section className="guide-sec" id={s.where.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.where.num}</span>
                <div>
                  <h2>{s.where.title}</h2>
                  <p>{s.where.subtitle}</p>
                </div>
              </div>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {s.where.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.where.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-field">{row[0]}</td>
                        <td>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.where.note}</span>
              </p>
            </section>

            {/* 03. Card Collection Checklist */}
            <section className="guide-sec" id={s.checklist.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.checklist.num}</span>
                <div>
                  <h2>{s.checklist.title}</h2>
                  <p>{s.checklist.subtitle}</p>
                </div>
              </div>

              <h3 className="guide-subhead">{s.checklist.checklistTitle}</h3>
              <InteractiveChecklist
                items={s.checklist.items}
                hint={s.checklist.hint}
                readyLabel={s.checklist.readyLabel}
                resetLabel={s.checklist.resetLabel}
              />

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.checklist.note}</span>
              </p>
            </section>

            {/* Interconnected Bottom CTA */}
            <div className="nid-portal-card">
              <div className="nid-portal-copy">
                <h2>{data.ctaTitle}</h2>
                <p>{data.ctaDesc}</p>
              </div>
              <div className="nid-portal-actions">
                <Link href={enidHref} className="btn btn-accent">
                  <span>{data.ctaEnid}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href={notPrintedHref} className="btn btn-ghost">
                  <span>{lang === "np" ? "कार्ड नछापिएमा के गर्ने?" : "If Card Is Not Printed"}</span>
                </Link>
                <Link href={updateBeforeHref} className="btn btn-ghost">
                  <span>{lang === "np" ? "छापिनुअघि विवरण अद्यावधिक" : "Update Before Print"}</span>
                </Link>
                <Link href={statusHref} className="btn btn-ghost">
                  <span>{data.ctaStatus}</span>
                </Link>
                <Link href={newRegHref} className="btn btn-ghost">
                  <span>{data.ctaNewReg}</span>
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
