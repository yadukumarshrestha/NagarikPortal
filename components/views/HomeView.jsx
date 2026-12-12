import Link from "next/link";
import { ArrowRight, Clock, ExternalLink } from "lucide-react";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";
import { SITE_PUBLISHED_ISO, SITE_MODIFIED_ISO } from "@/lib/seo";
import { getServices, popularSlugs } from "@/data/services";
import { getForms } from "@/data/forms";
import { getSearchTopics, GLOBAL_SEO_TAGS } from "@/data/searchIndex";

export default function HomeView({ lang }) {
  const isNp = lang === "np";
  const t = dict[lang];
  const items = getServices(lang);
  const formItems = getForms(lang);
  const topics = getSearchTopics(lang);
  const popular = popularSlugs.map((s) => items.find((i) => i.slug === s)).filter(Boolean);
  const homeUrl = site.url + lp(lang, "/");

  const nidTopics = topics.filter(
    (item) => item.href.startsWith("/services/national-id/") && !item.href.includes("?")
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: homeUrl,
        name: site.name,
        description: t.seo.homeDesc,
        inLanguage: t.htmlLang,
        keywords: GLOBAL_SEO_TAGS[lang] || GLOBAL_SEO_TAGS.en,
        publisher: { "@id": `${site.url}/#org` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${homeUrl}?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/og-image.png`,
        },
        email: site.email,
        founder: { "@type": "Person", name: site.owner, url: site.ownerUrl },
        sameAs: site.social.map((s) => s.url),
      },
      {
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: t.seo.homeTitle,
        description: t.seo.homeDesc,
        inLanguage: t.htmlLang,
        datePublished: SITE_PUBLISHED_ISO,
        dateModified: SITE_MODIFIED_ISO,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${site.url}/og-image.png`,
        },
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#org` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".hero-slogan", ".home-platform-sec", ".faq-wrap"],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${homeUrl}#services`,
        name: t.services.title,
        itemListElement: items.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: site.url + lp(lang, `/services/${s.slug}`),
        })),
      },
      {
        "@type": "SiteNavigationElement",
        "@id": `${homeUrl}#nav`,
        name: t.services.title,
        hasPart: [
          ...items.map((s) => ({
            "@type": "WebPage",
            name: s.name,
            url: site.url + lp(lang, `/services/${s.slug}`),
          })),
          {
            "@type": "WebPage",
            name: isNp ? "प्रिन्ट गर्न मिल्ने A4 फारामहरू" : "Printable A4 Forms",
            url: site.url + lp(lang, "/forms"),
          },
          ...formItems.map((f) => ({
            "@type": "WebPage",
            name: f.name,
            url: site.url + lp(lang, `/forms/${f.slug}`),
          })),
          ...nidTopics.map((item) => ({
            "@type": "WebPage",
            name: item.title,
            url: site.url + lp(lang, item.href),
          })),
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${homeUrl}#faq`,
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <Hero lang={lang} items={items} popular={popular} topics={topics} />

      <section className="section home-services-sec" id="services" aria-labelledby="svc-title">
        <div className="container">
          <div className="home-sec-head">
            <div>
              <h2 className="section-title" id="svc-title">{t.services.title}</h2>
              <p className="section-sub">{t.services.sub}</p>
            </div>
            <div className="home-sec-actions">
              <Link href={lp(lang, "/forms")} className="btn btn-primary">
                <span>{isNp ? "A4 फारामहरू (Forms)" : "Printable A4 Forms"}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href={lp(lang, "/sitemap")} className="btn btn-ghost">
                <span>{isNp ? "सबै गाइड र फाराम सूची" : "Browse Full Directory"}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="grid">
            {items.map((s) => (
              <ServiceCard key={s.slug} service={s} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-platform-sec" id="about-portal" aria-labelledby="platform-title">
        <div className="container">
          <h2 className="section-title" id="platform-title">{t.platform.title}</h2>
          <p className="section-sub">{t.platform.sub}</p>

          <div className="home-features-grid">
            {t.platform.features.map((feat, idx) => (
              <article key={feat.title} className="home-feature-card">
                <div className="home-nid-top">
                  <span className="home-nid-num tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="home-nid-kicker">{feat.kicker}</span>
                </div>
                <h3>{feat.title}</h3>
                <p>{feat.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section how" id="how" aria-labelledby="how-title">
        <div className="container">
          <h2 className="section-title" id="how-title">{t.how.title}</h2>
          <p className="section-sub">{t.how.sub}</p>

          <ol className="home-how-grid">
            {t.how.steps.map((step, i) => (
              <li key={step.t} className="home-how-card">
                <span className="step-no tabular-nums">0{i + 1}</span>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section home-ref-sec" id="reference" aria-labelledby="ref-title">
        <div className="container">
          <h2 className="section-title" id="ref-title">{t.reference.title}</h2>
          <p className="section-sub">{t.reference.sub}</p>

          <div className="home-ref-table-wrap">
            <table className="guide-table home-ref-table">
              <thead>
                <tr>
                  {t.reference.tableHeaders.map((head) => (
                    <th key={head} scope="col">{head}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.reference.tableRows.map((row) => (
                  <tr key={row.service}>
                    <td className="col-service">
                      <Link href={lp(lang, row.href)} className="home-ref-service-link">
                        <span>{row.service}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </td>
                    <td>
                      <span className="home-ref-office">{row.office}</span>
                      <a
                        href={row.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="home-ref-portal"
                      >
                        <span>{row.portalLabel}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </td>
                    <td className="col-fee tabular-nums">{row.fee}</td>
                    <td>{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="home-hours-strip">
            <Clock size={18} aria-hidden="true" />
            <p>
              <strong>{t.reference.hoursLabel}</strong> {t.reference.hoursText}
            </p>
          </div>
        </div>
      </section>

      <AdSlot lang={lang} />

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container faq-wrap">
          <h2 className="section-title" id="faq-title">{t.faq.title}</h2>
          <div className="faq">
            {t.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
