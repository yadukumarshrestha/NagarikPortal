import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import NidOfflineForm from "@/components/NidOfflineForm";
import NidCardRejectionForm from "@/components/NidCardRejectionForm";
import NidUpdateBeforePrintForm from "@/components/NidUpdateBeforePrintForm";
import NidCardReplacementForm from "@/components/NidCardReplacementForm";
import DrivingLicenceMedicalForm from "@/components/DrivingLicenceMedicalForm";
import DrivingLicenceApplicationForm from "@/components/DrivingLicenceApplicationForm";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { getForms } from "@/data/forms";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";

function FormWorkspace({ formKey, lang, slug }) {
  const formBasePath = `/forms/${slug}`;
  switch (formKey) {
    case "nid-offline":
      return <NidOfflineForm lang={lang} formBasePath={formBasePath} />;
    case "nid-rejection":
      return <NidCardRejectionForm lang={lang} formBasePath={formBasePath} />;
    case "nid-schedule-8":
      return <NidUpdateBeforePrintForm lang={lang} formBasePath={formBasePath} />;
    case "nid-replacement":
      return <NidCardReplacementForm lang={lang} formBasePath={formBasePath} />;
    case "dl-medical":
      return <DrivingLicenceMedicalForm lang={lang} formBasePath={formBasePath} />;
    case "dl-application":
      return <DrivingLicenceApplicationForm lang={lang} formBasePath={formBasePath} />;
    default:
      return null;
  }
}

export default function FormDetailView({ lang, form }) {
  const isNp = lang === "np";
  const t = dict[lang] ?? dict.en;
  const allForms = getForms(lang);
  const otherForms = allForms.filter((item) => item.slug !== form.slug);
  const url = site.url + lp(lang, `/forms/${form.slug}`);
  const formsHubUrl = site.url + lp(lang, "/forms");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: form.name,
        description: form.short,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#tool`,
        keywords: form.keywords,
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: t.nav.home, url: site.url + lp(lang, "/") },
          { name: isNp ? "फारामहरू" : "Forms", url: formsHubUrl },
          { name: form.name, url },
        ],
      }),
      buildWebAppNode({
        url,
        name: form.name,
        description: form.short,
        lang,
      }),
    ],
  };

  return (
    <div className="detail nid-page form-detail-page">
      <JsonLd data={schema} />
      <div className="container">
        <div className="no-print">
          <nav className="forms-breadcrumb" aria-label={isNp ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
            <Link href={lp(lang, "/")}>{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={lp(lang, "/forms")}>{isNp ? "फारामहरू" : "Forms"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{form.name}</span>
          </nav>

          <header className="nid-hero-head form-detail-head">
            <p className="detail-guide-meta tabular-nums">
              {form.serviceName} · {form.pages} · {form.fee}
            </p>
            <h1>{form.name}</h1>
            <p className="nid-subtitle">{form.short}</p>

            <div className="form-detail-actions">
              <Link href={lp(lang, form.guideHref)} className="btn btn-primary">
                <BookOpen size={16} aria-hidden="true" />
                <span>{form.guideLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              {form.secondaryGuideHref && (
                <Link href={lp(lang, form.secondaryGuideHref)} className="btn btn-ghost">
                  <span>{form.secondaryGuideLabel}</span>
                </Link>
              )}
              {form.portalUrl && (
                <a
                  href={form.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <span>{isNp ? "आधिकारिक पोर्टल" : "Official Portal"}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </header>
        </div>

        <FormWorkspace formKey={form.formKey} lang={lang} slug={form.slug} />

        {form.guide && (
          <section className="form-guide-section no-print" aria-labelledby="form-guide-heading">
            <div className="form-guide-intro">
              <h2 id="form-guide-heading">
                {isNp
                  ? `${form.name} — प्रयोग र बुझाउने विधि`
                  : `How to Prepare & Submit ${form.name}`}
              </h2>
              <p>{form.guide.whenToUse}</p>
            </div>

            <div className="form-guide-grid">
              <div className="panel">
                <h3>
                  {isNp ? "फारामसँगै संलग्न गर्नुपर्ने कागजात" : "Supporting Documents to Attach"}
                </h3>
                <ul className="form-guide-list">
                  {form.guide.attachDocs.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="panel">
                <h3>{isNp ? "कार्यालयमा बुझाउने चरणबद्ध विधि" : "Step-by-Step Submission"}</h3>
                <ol className="form-guide-steps">
                  {form.guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        <section className="forms-more-sec no-print" aria-labelledby="more-forms-heading">
          <div className="forms-sec-top">
            <h2 id="more-forms-heading">
              {isNp ? "अन्य प्रिन्ट गर्न मिल्ने A4 फारामहरू" : "Other Printable A4 Forms"}
            </h2>
            <Link href={lp(lang, "/forms")} className="forms-upcoming-link">
              <span>{isNp ? "सबै फाराम हेर्नुहोस्" : "View all forms"}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="forms-more-grid">
            {otherForms.map((item) => (
              <Link key={item.slug} href={lp(lang, `/forms/${item.slug}`)} className="forms-more-card">
                <span className="forms-more-meta tabular-nums">
                  {item.serviceName} · {item.pages} · {item.fee}
                </span>
                <strong>{item.name}</strong>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
