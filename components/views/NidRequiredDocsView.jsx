import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  HelpCircle,
} from "lucide-react";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import NidSubNav from "@/components/NidSubNav";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { nayaDartaContent, PRE_ENROLLMENT_URL } from "@/data/nidNayaDarta";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidRequiredDocsView({ lang }) {
  const data = nayaDartaContent[lang] ?? nayaDartaContent.np;
  const page = data.requiredDocsPage;
  const docs = data.requiredDocs;

  const nidHref = lp(lang, "/services/national-id");
  const newRegHref = lp(lang, "/services/national-id/naya-darta");
  const url = site.url + lp(lang, "/services/national-id/required-documents");
  const pageImageUrl = site.url + "/services/national-id/required-documents/opengraph-image";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: page.title,
        description: page.subtitle,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#faq`,
        keywords: getTopicTags("nid-required-docs"),
        image: pageImageUrl,
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: lang === "np" ? "गृहपृष्ठ" : "Home", url: site.url + lp(lang, "/") },
          { name: page.backToNidLabel, url: site.url + nidHref },
          { name: page.title, url },
        ],
      }),
      buildFaqNode({ id: `${url}#faq`, url, faqs: page.faqs }),
    ],
  };

  return (
    <div className="detail nid-page">
      <JsonLd data={schema} />
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={lang === "np" ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{lang === "np" ? "गृहपृष्ठ" : "Home"}</Link>
          <span aria-hidden="true">/</span>
          <Link href={nidHref}>{page.backToNidLabel}</Link>
          <span aria-hidden="true">/</span>
          <Link href={newRegHref}>{page.backToNewRegLabel}</Link>
          <span aria-hidden="true">/</span>
          <span>{page.title}</span>
        </nav>

        <NidSubNav lang={lang} currentPath="/services/national-id/required-documents" />

        <header className="nid-hero-head">
          <h1>{page.title}</h1>
          <p className="nid-subtitle">{page.subtitle}</p>
          <Image
            src="/services/national-id/required-documents/opengraph-image"
            alt="National ID required documents in Nepal: citizenship, marriage, migration and date-of-birth proof checklist"
            width={1200}
            height={630}
            priority
            unoptimized
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: "20px",
              marginTop: "22px",
              boxShadow: "0 16px 38px rgba(14, 42, 71, 0.12)",
            }}
          />
        </header>

        {/* Full Mandatory & Conditional Documents Card */}
        <section className="nid-shared-docs" aria-labelledby="nid-docs-main-heading">
          <div className="nid-docs-head">
            <span className="nid-docs-badge" aria-hidden="true">
              <FileCheck2 size={22} />
            </span>
            <div>
              <h2 id="nid-docs-main-heading">{docs.title}</h2>
              <p>{docs.subtitle}</p>
            </div>
          </div>

          <div className="nid-docs-grid">
            <div className="nid-docs-mandatory">
              <h3>{docs.mandatoryTitle}</h3>
              <ul>
                {docs.mandatoryItems.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nid-docs-conditional">
              <h3>{docs.conditionalTitle}</h3>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {docs.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {docs.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-situation">{row[0]}</td>
                        <td>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Checklist & Next Step Action */}
        <div className="nid-docs-lower">
          <section className="panel" aria-labelledby="docs-prep-heading">
            <h2 id="docs-prep-heading">{page.checklistTitle}</h2>
            <InteractiveChecklist
              items={page.checklistItems}
              hint={page.checklistHint}
              readyLabel={page.readyLabel}
              resetLabel={page.resetLabel}
            />
          </section>

          <section className="panel" aria-labelledby="docs-faq-heading">
            <h2 id="docs-faq-heading">{page.faqTitle}</h2>
            <div className="nid-faq-list">
              {page.faqs.map((faq) => (
                <article key={faq.q} className="nid-faq-item">
                  <h3>
                    <HelpCircle size={17} aria-hidden="true" />
                    <span>{faq.q}</span>
                  </h3>
                  <p>{faq.a}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Direct CTA back to Online/Offline New Registration */}
        <div className="nid-portal-card nid-docs-cta">
          <div className="nid-portal-copy">
            <h2>{page.ctaTitle}</h2>
            <p>{page.ctaDesc}</p>
          </div>
          <div className="nid-portal-actions">
            <Link href={newRegHref} className="btn btn-accent">
              <span>{page.ctaNewReg}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={PRE_ENROLLMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <span>{page.ctaPortal}</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
