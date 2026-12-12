import Link from "next/link";
import { dict, pages } from "@/lib/i18n";
import { lp, site } from "@/lib/site";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbNode } from "@/lib/seo";

export default function StaticView({ lang, slug }) {
  const t = dict[lang] ?? dict.en;
  const p = pages[lang][slug];
  const url = site.url + lp(lang, `/${slug}`);
  const pageType = slug === "about" ? "AboutPage" : slug === "contact" ? "ContactPage" : "WebPage";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType,
        "@id": `${url}#webpage`,
        url,
        name: p.title,
        description: p.desc,
        inLanguage: t.htmlLang,
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: t.nav.home, url: site.url + lp(lang, "/") },
          { name: p.title, url },
        ],
      }),
    ],
  };

  if (slug === "contact") {
    return (
      <div className="detail">
        <JsonLd data={schema} />
        <div className="container">
          <nav className="forms-breadcrumb" aria-label={lang === "np" ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
            <Link href={lp(lang, "/")}>{t.nav.home}</Link>
            <span aria-hidden="true">/</span>
            <span>{p.title}</span>
          </nav>
          <h1 className="page-title">{p.title}</h1>
          <p className="detail-lead">{p.lead}</p>
          <div className="contact-grid">
            <div className="panel">
              <dl className="contact-list">
                <dt>{p.email}</dt>
                <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                <dt>{p.whatsapp}</dt>
                <dd><a href={site.whatsappLink} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></dd>
                <dt>{p.location}</dt>
                <dd>{site.location[lang]}</dd>
                <dt>{p.online}</dt>
                <dd className="contact-social">
                  {site.social.map((s) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer me">{s.label}</a>
                  ))}
                </dd>
              </dl>
            </div>
            <ContactForm c={p} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="detail">
      <JsonLd data={schema} />
      <div className="container prose">
        <nav className="forms-breadcrumb" aria-label={lang === "np" ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{p.title}</span>
        </nav>
        <h1 className="page-title">{p.title}</h1>
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((x) => (<p key={x}>{x}</p>))}
          </section>
        ))}
      </div>
    </div>
  );
}
