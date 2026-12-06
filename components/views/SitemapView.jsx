import Link from "next/link";
import { ArrowRight, ExternalLink, FileCode2, FolderTree, Globe } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { services } from "@/data/services";
import { getSearchTopics } from "@/data/searchIndex";
import { dict, pages, pageSlugs } from "@/lib/i18n";
import { lp, site } from "@/lib/site";
import { buildBreadcrumbNode, buildWebPageNode } from "@/lib/seo";

export default function SitemapView({ lang }) {
  const isNp = lang === "np";
  const t = dict[lang] ?? dict.en;
  const topics = getSearchTopics(lang);
  const nidTopics = topics.filter((item) => item.href.startsWith("/services/national-id/"));
  const url = site.url + lp(lang, "/sitemap");

  const title = isNp ? "साइटम्याप — सम्पूर्ण पृष्ठ र सेवाको सूची" : "Sitemap — Complete Directory of Guides & Forms";
  const lead = isNp
    ? "NagarikPortal (नागरिक पोर्टल) मा उपलब्ध सबै सरकारी सेवा गाइड, राष्ट्रिय परिचयपत्रका उप-पृष्ठ, डिजिटल A4 फाराम, आधिकारिक पोर्टल र XML साइटम्यापको एकीकृत सूची।"
    : "Complete index of every Nepal government service guide, National ID sub-guide, printable A4 form, official portal, and XML sitemap on NagarikPortal.";

  const xmlSitemaps = [
    { href: "/sitemap.xml", label: isNp ? "मास्टर XML साइटम्याप इन्डेक्स (/sitemap.xml)" : "Master XML Sitemap Index (/sitemap.xml)" },
    { href: "/sitemaps/national-id.xml", label: isNp ? "राष्ट्रिय परिचयपत्र XML साइटम्याप (/sitemaps/national-id.xml)" : "National ID XML Sitemap (/sitemaps/national-id.xml)" },
    { href: "/sitemaps/services.xml", label: isNp ? "सरकारी सेवा XML साइटम्याप (/sitemaps/services.xml)" : "Services XML Sitemap (/sitemaps/services.xml)" },
    { href: "/sitemaps/core.xml", label: isNp ? "मुख्य र कानूनी पृष्ठ XML साइटम्याप (/sitemaps/core.xml)" : "Core Pages XML Sitemap (/sitemaps/core.xml)" },
    { href: "/sitemaps/images.xml", label: isNp ? "Google Image XML साइटम्याप (/sitemaps/images.xml)" : "Google Image XML Sitemap (/sitemaps/images.xml)" },
    { href: "/llms.txt", label: "GEO AI Discovery Index (/llms.txt)" },
    { href: "/llms-full.txt", label: "GEO Knowledge Base (/llms-full.txt)" },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebPageNode({
        url,
        name: title,
        description: lead,
        lang,
        breadcrumbId: `${url}#breadcrumb`,
      }),
      buildBreadcrumbNode({
        id: `${url}#breadcrumb`,
        items: [
          { name: t.nav.home, url: site.url + lp(lang, "/") },
          { name: isNp ? "साइटम्याप" : "Sitemap", url },
        ],
      }),
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: title,
        url,
        inLanguage: t.htmlLang,
        hasPart: [
          ...services.map((s) => ({
            "@type": "WebPage",
            name: s.name[lang],
            url: site.url + lp(lang, `/services/${s.slug}`),
          })),
          ...nidTopics.map((item) => ({
            "@type": "WebPage",
            name: item.title,
            url: site.url + lp(lang, item.href),
          })),
        ],
      },
    ],
  };

  return (
    <div className="detail">
      <JsonLd data={schema} />
      <div className="container">
        <p className="nid-eyebrow">
          {isNp ? "पूर्ण निर्देशिका र इन्डेक्स" : "Complete Index & Directory"}
        </p>
        <h1 className="page-title">{title}</h1>
        <p className="detail-lead">{lead}</p>

        <div className="sitemap-grid">
          <section className="panel" aria-labelledby="sm-nid">
            <h2 id="sm-nid">
              <FolderTree size={18} aria-hidden="true" />
              <span>{isNp ? "राष्ट्रिय परिचयपत्र गाइड र A4 फारामहरू" : "National ID Guides & Printable A4 Forms"}</span>
            </h2>
            <ul className="sitemap-list">
              <li>
                <Link href={lp(lang, "/services/national-id")}>
                  <span>{isNp ? "राष्ट्रिय परिचयपत्र सेवा मुख्य पृष्ठ" : "National ID Main Hub"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
              {nidTopics.map((item) => (
                <li key={item.id}>
                  <Link href={lp(lang, item.href)}>
                    <span>{item.title}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel" aria-labelledby="sm-services">
            <h2 id="sm-services">
              <Globe size={18} aria-hidden="true" />
              <span>{isNp ? "प्रमुख सरकारी सेवाहरू र पृष्ठहरू" : "Government Services & Core Pages"}</span>
            </h2>
            <ul className="sitemap-list">
              <li>
                <Link href={lp(lang, "/")}>
                  <span>{isNp ? "गृहपृष्ठ (नेपाली)" : "Home Page (English)"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={lp(lang, `/services/${s.slug}`)}>
                    <span>{s.name[lang]}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              {pageSlugs.map((slug) => (
                <li key={slug}>
                  <Link href={lp(lang, `/${slug}`)}>
                    <span>{pages[lang][slug].title}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={lp(lang === "np" ? "en" : "np", "/sitemap")}>
                  <span>{lang === "np" ? "English Sitemap (/sitemap)" : "नेपाली साइटम्याप (/np/sitemap)"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </section>

          <section className="panel" aria-labelledby="sm-xml">
            <h2 id="sm-xml">
              <FileCode2 size={18} aria-hidden="true" />
              <span>{isNp ? "XML साइटम्याप र Search Engine इन्डेक्स" : "XML Sitemaps & Search Engine Feeds"}</span>
            </h2>
            <ul className="sitemap-list">
              {xmlSitemaps.map((sm) => (
                <li key={sm.href}>
                  <a href={sm.href}>
                    <span>{sm.label}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel" aria-labelledby="sm-official">
            <h2 id="sm-official">
              <ExternalLink size={18} aria-hidden="true" />
              <span>{isNp ? "नेपाल सरकारका आधिकारिक पोर्टलहरू" : "Official Nepal Government Portals"}</span>
            </h2>
            <ul className="sitemap-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={s.site} target="_blank" rel="noopener noreferrer">
                    <span>{s.office[lang]}</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
