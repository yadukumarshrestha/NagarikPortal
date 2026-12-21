import Link from "next/link";
import { ArrowDown, ArrowRight, Building2, Download, ExternalLink, FileCheck2 } from "lucide-react";
import ServiceImage from "@/components/ServiceImage";
import ServiceCategories from "@/components/ServiceCategories";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import NidFaqSection from "@/components/NidFaqSection";
import NidSubNav from "@/components/NidSubNav";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { serviceFaqs } from "@/data/nidFaqs";
import PassportLandingView from "@/components/PassportLandingView";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebPageNode } from "@/lib/seo";

export default function ServiceView({ lang, s }) {
  const t = dict[lang];
  const url = site.url + lp(lang, `/services/${s.slug}`);
  const hasCategories = Array.isArray(s.categories) && s.categories.length > 0;
  const faqs = serviceFaqs[s.slug]?.[lang] || [];
  const faqTitle = lang === "np" ? `${s.name} — धेरै सोधिने प्रश्नहरू` : `Frequently asked questions — ${s.name}`;

  const subParts = [
    ...(s.categories || []).filter((c) => c.href).map((c) => ({
      "@type": "WebPage",
      name: c.title,
      url: site.url + lp(lang, c.href),
    })),
    ...(s.quickGuides || []).map((g) => ({
      "@type": "WebPage",
      name: g.title,
      url: site.url + lp(lang, g.href),
    })),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: s.name,
        description: s.short,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#howto`,
        keywords: s.keywords,
        hasPart: subParts,
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: t.nav.home, url: site.url + lp(lang, "/") },
          { name: s.name, url },
        ],
      }),
      {
        "@type": "Service",
        "@id": `${url}#guide-service`,
        name: lang === "np" ? `${s.name} सम्बन्धी नागरिक जानकारी तथा प्रक्रिया गाइड` : `${s.name} — Independent Citizen Guide`,
        alternateName: s.altName,
        description: s.seoDesc || s.short,
        keywords: s.keywords,
        serviceType: "Independent information and application guide for an official Nepal government service",
        areaServed: { "@type": "Country", name: "Nepal" },
        provider: { "@id": `${site.url}/#org` },
        audience: {
          "@type": "Audience",
          audienceType: "Citizens and residents seeking Nepal government service information",
        },
        about: {
          "@type": "GovernmentOrganization",
          name: s.office,
          url: s.site,
        },
        url,
      },
      ...(subParts.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${url}#subguides`,
              name: lang === "np" ? `${s.name} — उप-गाइड र फारामहरू` : `${s.name} — Sub-Guides & Forms`,
              itemListElement: subParts.map((part, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: part.name,
                url: part.url,
              })),
            },
          ]
        : []),
      {
        "@type": "HowTo",
        "@id": `${url}#howto`,
        name: `${s.name} — ${t.detail.steps}`,
        description: s.short,
        inLanguage: t.htmlLang,
        supply: s.documents.map((d) => ({ "@type": "HowToSupply", name: d })),
        step: s.steps.map((st, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: st.title,
          text: st.text,
          url: `${url}#step-${i + 1}`,
        })),
      },
      ...(faqs.length > 0 ? [buildFaqNode({ id: `${url}#faq`, url, faqs })] : []),
    ],
  };

  if (s.slug === "passport") {
    return <PassportLandingView lang={lang} s={s} schema={schema} faqs={faqs} />;
  }

  return (
    <div className="detail">
      <JsonLd data={schema} />
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={lang === "np" ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={lp(lang, "/", "services")}>{t.nav.services}</Link>
          <span aria-hidden="true">/</span>
          <span>{s.name}</span>
        </nav>

        {s.slug === "national-id" && (
          <NidSubNav lang={lang} currentPath="/services/national-id" />
        )}

        <div className="detail-head">
          <div className={`detail-media ${s.imageFit === "contain" ? "detail-media-emblem" : ""}`}>
            <ServiceImage
              src={s.image}
              alt={`${s.name} — ${s.altName}`}
              emoji={s.emoji}
              fit={s.imageFit}
            />
          </div>
          <div className="detail-summary">
            <p className="detail-office">
              <Building2 size={16} aria-hidden="true" />
              <span>{t.detail.issuedBy}: {s.office}</span>
            </p>
            <h1>{s.name}</h1>
            <p className="detail-lead">{s.short}</p>

            <div className="detail-guide-meta tabular-nums">
              {s.slug === "national-id" ? (
                <>
                  <span>{s.categories.length} {t.detail.categoriesCountLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>4 {lang === "np" ? "डिजिटल A4 फाराम" : "digital A4 forms"}</span>
                  <span aria-hidden="true">·</span>
                  <span>{s.quickGuides.length} {lang === "np" ? "मुख्य गाइड" : "key guides"}</span>
                </>
              ) : (
                <>
                  {hasCategories && (
                    <>
                      <span>{s.categories.length} {t.detail.categoriesCountLabel}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>{s.documents.length} {t.detail.docsCountLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{s.steps.length} {t.detail.stepsCountLabel}</span>
                  {s.slug === "driving-licence" && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>2 {lang === "np" ? "डिजिटल A4 फाराम" : "digital A4 forms"}</span>
                    </>
                  )}
                </>
              )}
            </div>

            <div className="detail-actions">
              <a href={hasCategories ? "#categories" : "#docs-heading"} className="btn btn-primary">
                <span>{t.detail.exploreGuide}</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              {s.formUrl && (
                <a
                  href={s.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <span>{s.formName || (lang === "np" ? "आधिकारिक पोर्टल खोल्नुहोस्" : "Open Official Portal")}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <ServiceCategories
          categories={s.categories}
          lang={lang}
          labels={t.detail}
        />

        {s.slug === "passport" && <PassportGuideSections lang={lang} /> }

        {Array.isArray(s.quickGuides) && s.quickGuides.length > 0 && (
          <section className="quick-guides" aria-label={lang === "np" ? "महत्वपूर्ण लिङ्कहरू" : "Key Guides"}>
            {s.quickGuides.map((guide) => {
              const GuideIcon = guide.icon === "download" ? Download : FileCheck2;
              return (
                <Link key={guide.href} href={lp(lang, guide.href)} className="quick-guide-card">
                  <div className="quick-guide-copy">
                    <p className="quick-guide-kicker">
                      <GuideIcon size={15} aria-hidden="true" />
                      <span>{guide.badge}</span>
                    </p>
                    <h3>{guide.title}</h3>
                    <p>{guide.desc}</p>
                  </div>
                  <span className="quick-guide-arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              );
            })}
          </section>
        )}

        <div className="detail-cols">
          {s.slug !== "national-id" && (
            <section className="panel" aria-labelledby="docs-heading">
              <h2 id="docs-heading">{t.detail.docs}</h2>
              <InteractiveChecklist
                items={s.documents}
                hint={t.detail.docsHint}
                readyLabel={t.detail.docsReady}
                resetLabel={t.detail.docsReset}
              />
            </section>
          )}

          <section className="panel" aria-labelledby="steps-heading">
            <h2 id="steps-heading">{t.detail.steps}</h2>
            <ol className="timeline">
              {s.steps.map((st, i) => (
                <li key={st.title} id={`step-${i + 1}`}>
                  <span className="step-no tabular-nums">0{i + 1}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <NidFaqSection title={faqTitle} items={faqs} />
      </div>

      <AdSlot lang={lang} />

      <div className="container">
        <p className="notice">{t.detail.notice}</p>
      </div>
    </div>
  );
}
