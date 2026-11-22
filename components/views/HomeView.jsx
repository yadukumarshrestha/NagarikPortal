import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";
import { getServices, popularSlugs } from "@/data/services";

export default function HomeView({ lang }) {
  const t = dict[lang];
  const items = getServices(lang);
  const popular = popularSlugs.map((s) => items.find((i) => i.slug === s)).filter(Boolean);
  const homeUrl = site.url + lp(lang, "/");

  // AEO/GEO: संरचित डेटा (WebSite, Organization, ItemList, FAQPage)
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
        publisher: { "@id": `${site.url}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.name,
        url: site.url,
        email: site.email,
        founder: { "@type": "Person", name: site.owner, url: site.ownerUrl },
        sameAs: site.social.map((s) => s.url),
      },
      {
        "@type": "ItemList",
        name: t.services.title,
        itemListElement: items.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: site.url + lp(lang, `/services/${s.slug}`),
        })),
      },
      {
        "@type": "FAQPage",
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
      <Hero lang={lang} items={items} popular={popular} />

      <section className="section answer-sec" aria-labelledby="what">
        <div className="container">
          <div className="answer">
            <h2 id="what">{t.answer.title}</h2>
            <p>{t.answer.text}</p>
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

      <AdSlot lang={lang} />

      <section className="section how" id="how" aria-labelledby="how-title">
        <div className="container">
          <h2 className="section-title" id="how-title">{t.how.title}</h2>
          <p className="section-sub">{t.how.sub}</p>
          <ol className="steps">
            {t.how.steps.map((s, i) => (
              <li key={s.t} className="step">
                <span className="step-no">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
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
