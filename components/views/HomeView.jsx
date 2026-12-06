import Link from "next/link";
import { Search, FileCheck2, ExternalLink, ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";
import { getServices, popularSlugs } from "@/data/services";
import { getSearchTopics, GLOBAL_SEO_TAGS } from "@/data/searchIndex";

const stepIcons = [Search, FileCheck2, ExternalLink];

export default function HomeView({ lang }) {
  const t = dict[lang];
  const items = getServices(lang);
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
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#org` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".hero-slogan", ".answer-band", ".faq-wrap"],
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

      <section className="section answer-sec" aria-labelledby="what">
        <div className="container">
          <div className="answer-band">
            <div className="answer-intro">
              <h2 id="what">{t.answer.title}</h2>
              <p>{t.answer.text}</p>
            </div>
            <div className="answer-pillars">
              {t.answer.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="pillar">
                  <span className="pillar-num tabular-nums">0{idx + 1}.</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="svc-title">
        <div className="container">
          <h2 className="section-title" id="svc-title">{t.services.title}</h2>
          <p className="section-sub">{t.services.sub}</p>
          <div className="grid">
            {items.map((s) => (
              <ServiceCard key={s.slug} service={s} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-nid-sec" aria-labelledby="nid-dir-title">
        <div className="container">
          <div className="home-nid-head">
            <div>
              <h2 className="section-title" id="nid-dir-title">
                {lang === "np"
                  ? "राष्ट्रिय परिचयपत्र (NID) विशेष गाइड र डिजिटल A4 फारामहरू"
                  : "National ID (NID) Step-by-Step Guides & Printable A4 Forms"}
              </h2>
              <p className="section-sub">
                {lang === "np"
                  ? "अवस्था जाँच (30001), कार्ड नछापिएमा वा अस्वीकृत भएमा समाधान, कार्ड कसरी लिने, विवरण सच्याउने र eNID डाउनलोडका प्रत्यक्ष गाइडहरू।"
                  : "Direct access to NID status checks (SMS 30001), card rejection & not-printed fixes, card collection checklists, NPR 500 replacement guides, and eNID download."}
              </p>
            </div>
            <Link href={lp(lang, "/sitemap")} className="btn btn-ghost">
              <span>{lang === "np" ? "सम्पूर्ण साइटम्याप हेर्नुहोस्" : "View Full Sitemap"}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="home-nid-grid">
            {nidTopics.map((topic, idx) => (
              <Link key={topic.id} href={lp(lang, topic.href)} className="home-nid-card">
                <div className="home-nid-top">
                  <span className="home-nid-num tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="home-nid-badge">{topic.badge}</span>
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.desc}</p>
                <span className="home-nid-cta">
                  <span>{lang === "np" ? "पूर्ण विवरण खोल्नुहोस्" : "Read guide & form"}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AdSlot lang={lang} />

      <section className="section how" id="how" aria-labelledby="how-title">
        <div className="container">
          <h2 className="section-title" id="how-title">{t.how.title}</h2>
          <p className="section-sub">{t.how.sub}</p>
          <ol className="steps">
            {t.how.steps.map((s, i) => {
              const Icon = stepIcons[i] || Search;
              return (
                <li key={s.t} className="step">
                  <div className="step-head">
                    <span className="step-no tabular-nums">0{i + 1}</span>
                    <Icon size={20} className="step-icon" aria-hidden="true" />
                  </div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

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

      <AdSlot lang={lang} />
    </>
  );
}
