import Link from "next/link";
import {
  ArrowRight,
  Compass,
  ExternalLink,
  FileCode2,
  FilePenLine,
  FolderTree,
  Globe,
  Landmark,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { services } from "@/data/services";
import { getForms } from "@/data/forms";
import { getSearchTopics } from "@/data/searchIndex";
import { dict, pages, pageSlugs } from "@/lib/i18n";
import { lp, site } from "@/lib/site";
import { buildBreadcrumbNode, buildWebPageNode } from "@/lib/seo";

export default function SitemapView({ lang }) {
  const isNp = lang === "np";
  const t = dict[lang] ?? dict.en;
  const formItems = getForms(lang);
  const nidForms = formItems.filter((f) => f.serviceSlug === "national-id");
  const drivingForms = formItems.filter((f) => f.serviceSlug === "driving-licence");
  const topics = getSearchTopics(lang);
  const nidTopics = topics.filter((item) => item.href.startsWith("/services/national-id/"));
  const url = site.url + lp(lang, "/sitemap");

  const title = isNp
    ? "साइटम्याप — सम्पूर्ण पृष्ठ, सेवा र फारामको सूची"
    : "Sitemap — Complete Directory of Pages, Services & Forms";
  const lead = isNp
    ? "नागरिक पोर्टलमा रहेका सबै सरकारी सेवा गाइड, राष्ट्रिय परिचयपत्रका उप-पृष्ठ, प्रिन्ट गर्न मिल्ने A4 फाराम र Search Engine XML साइटम्यापहरू सजिलै खोज्न र पढ्नका लागि एकै ठाउँमा राखिएका छन्।"
    : "Browse every Nepal government service guide, National ID walkthrough, printable A4 PDF form, official portal link, and search-engine XML sitemap in one organized directory.";

  const xmlSitemaps = [
    {
      href: "/sitemap.xml",
      label: isNp ? "मुख्य XML साइटम्याप इन्डेक्स (/sitemap.xml)" : "Main XML Sitemap Index (/sitemap.xml)",
      meta: isNp ? "सबै ५ वटा XML साइटम्यापको मूल सूची" : "Root index referencing all 5 child XML sitemaps",
    },
    {
      href: "/sitemap-pages.xml",
      label: "/sitemap-pages.xml",
      meta: isNp ? "गृहपृष्ठ, हाम्रो बारेमा, सम्पर्क र कानूनी पृष्ठहरू" : "Home, about, contact & legal policy pages",
    },
    {
      href: "/sitemap-services.xml",
      label: "/sitemap-services.xml",
      meta: isNp ? "राष्ट्रिय परिचयपत्र, लाइसेन्स, प्यान र प्रहरी रिपोर्ट" : "National ID, Driving Licence, PAN & Police Report",
    },
    {
      href: "/sitemap-guides.xml",
      label: "/sitemap-guides.xml",
      meta: isNp ? "राष्ट्रिय परिचयपत्रका सबै चरणबद्ध गाइडहरू" : "All National ID step-by-step guides & tools",
    },
    {
      href: "/sitemap-forms.xml",
      label: "/sitemap-forms.xml",
      meta: isNp ? "प्रिन्ट गर्न मिल्ने ६ वटै A4 PDF फारामहरू" : "Printable A4 PDF forms directory & generators",
    },
    {
      href: "/sitemap-images.xml",
      label: "/sitemap-images.xml",
      meta: isNp ? "Google Image Search साइटम्याप" : "Google Image Search sitemap",
    },
    {
      href: "/llms.txt",
      label: "/llms.txt",
      meta: isNp ? "AI खोज इन्जिन सन्दर्भ फाइल (GEO)" : "AI search discovery reference (GEO)",
    },
    {
      href: "/llms-full.txt",
      label: "/llms-full.txt",
      meta: isNp ? "पूर्ण नेपाली-अंग्रेजी तथ्य संग्रह" : "Full machine-readable knowledge base",
    },
    {
      href: "/ads.txt",
      label: "/ads.txt",
      meta: "Google AdSense publisher verification",
    },
  ];

  const jumpLinks = [
    { href: "#sm-services", label: isNp ? "सरकारी सेवा" : "Services" },
    { href: "#sm-guides", label: isNp ? "राष्ट्रिय परिचयपत्र गाइड" : "NID Guides" },
    { href: "#sm-forms", label: isNp ? "A4 फारामहरू" : "Printable Forms" },
    { href: "#sm-pages", label: isNp ? "मुख्य पृष्ठ" : "Core Pages" },
    { href: "#sm-official", label: isNp ? "आधिकारिक पोर्टल" : "Official Portals" },
    { href: "#sm-xml", label: "XML Sitemaps" },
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
    ],
  };

  return (
    <div className="detail">
      <JsonLd data={schema} />
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={isNp ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{isNp ? "साइटम्याप" : "Sitemap"}</span>
        </nav>

        <h1 className="page-title">{title}</h1>
        <p className="detail-lead">{lead}</p>

        <nav className="sitemap-jump" aria-label={isNp ? "छिटो नेभिगेसन" : "Section quick jump"}>
          {jumpLinks.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="sitemap-grid">
          <section id="sm-services" className="panel" aria-labelledby="sm-services-h">
            <h2 id="sm-services-h">
              <Compass size={18} aria-hidden="true" />
              <span>{isNp ? "प्रमुख सरकारी सेवाहरू" : "Core Government Services"}</span>
            </h2>
            <ul className="sitemap-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={lp(lang, `/services/${s.slug}`)}>
                    <span className="sitemap-item-text">
                      <span>{s.name[lang]}</span>
                      <span className="sitemap-item-meta">{s.office[lang]}</span>
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="sm-guides" className="panel" aria-labelledby="sm-guides-h">
            <h2 id="sm-guides-h">
              <FolderTree size={18} aria-hidden="true" />
              <span>{isNp ? "राष्ट्रिय परिचयपत्र गाइड र सेवाहरू" : "National ID Step-by-Step Guides"}</span>
            </h2>
            <ul className="sitemap-list">
              <li>
                <Link href={lp(lang, "/services/national-id")}>
                  <span>{isNp ? "राष्ट्रिय परिचयपत्र सेवा मुख्य पृष्ठ" : "National ID Main Service Hub"}</span>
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

          <section id="sm-forms" className="panel" aria-labelledby="sm-forms-h">
            <h2 id="sm-forms-h">
              <FilePenLine size={18} aria-hidden="true" />
              <span>{isNp ? "प्रिन्ट गर्न मिल्ने A4 फारामहरू" : "Printable A4 PDF Forms"}</span>
            </h2>
            <ul className="sitemap-list">
              <li>
                <Link href={lp(lang, "/forms")}>
                  <span>{isNp ? "सबै फारामहरूको मुख्य पृष्ठ (/forms)" : "All Printable Forms Hub (/forms)"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>

            <p className="sitemap-subhead">
              {isNp ? "राष्ट्रिय परिचयपत्र फारामहरू (DONIDCR)" : "National ID Forms (DONIDCR)"}
            </p>
            <ul className="sitemap-list">
              {nidForms.map((f) => (
                <li key={f.slug}>
                  <Link href={lp(lang, `/forms/${f.slug}`)}>
                    <span>{f.name}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="sitemap-subhead">
              {isNp ? "सवारी चालक अनुमतिपत्र फारामहरू (DoTM)" : "Driving Licence Forms (DoTM)"}
            </p>
            <ul className="sitemap-list">
              {drivingForms.map((f) => (
                <li key={f.slug}>
                  <Link href={lp(lang, `/forms/${f.slug}`)}>
                    <span>{f.name}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="sm-pages" className="panel" aria-labelledby="sm-pages-h">
            <h2 id="sm-pages-h">
              <Globe size={18} aria-hidden="true" />
              <span>{isNp ? "मुख्य तथा कानूनी पृष्ठहरू" : "Core & Legal Pages"}</span>
            </h2>
            <ul className="sitemap-list">
              <li>
                <Link href={lp(lang, "/")}>
                  <span>{isNp ? "गृहपृष्ठ (नेपाली)" : "Home Page (English)"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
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
                  <span>{lang === "np" ? "English HTML Sitemap (/sitemap)" : "नेपाली HTML साइटम्याप (/np/sitemap)"}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </section>

          <section id="sm-official" className="panel" aria-labelledby="sm-official-h">
            <h2 id="sm-official-h">
              <Landmark size={18} aria-hidden="true" />
              <span>{isNp ? "नेपाल सरकारका आधिकारिक पोर्टलहरू" : "Official Nepal Government Portals"}</span>
            </h2>
            <ul className="sitemap-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={s.site} target="_blank" rel="noopener noreferrer">
                    <span className="sitemap-item-text">
                      <span>{s.office[lang]}</span>
                      <span className="sitemap-item-meta">{s.site}</span>
                    </span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="sm-xml" className="panel" aria-labelledby="sm-xml-h">
            <h2 id="sm-xml-h">
              <FileCode2 size={18} aria-hidden="true" />
              <span>{isNp ? "Search Engine XML साइटम्याप इन्डेक्स" : "XML Sitemap Index (For Crawlers)"}</span>
            </h2>
            <ul className="sitemap-list">
              {xmlSitemaps.map((sm) => (
                <li key={sm.href}>
                  <a href={sm.href}>
                    <span className="sitemap-item-text">
                      <span>{sm.label}</span>
                      <span className="sitemap-item-meta">{sm.meta}</span>
                    </span>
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
