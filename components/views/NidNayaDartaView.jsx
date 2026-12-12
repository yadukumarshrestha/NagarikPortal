import Link from "next/link";
import NidRegistrationTabs from "@/components/NidRegistrationTabs";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { nayaDartaContent } from "@/data/nidNayaDarta";
import { nidSubFaqs } from "@/data/nidFaqs";
import { site, lp } from "@/lib/site";
import { buildBreadcrumbNode, buildFaqNode, buildWebAppNode, buildWebPageNode } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export default function NidNayaDartaView({ lang }) {
  const data = nayaDartaContent[lang] ?? nayaDartaContent.np;
  const faqData = nidSubFaqs.nayaDarta[lang] ?? nidSubFaqs.nayaDarta.np;
  const parentHref = lp(lang, "/services/national-id");
  const url = site.url + lp(lang, "/services/national-id/naya-darta");
  const s = data.sections;
  const howToSteps = [
    s.login,
    s.personal,
    s.citizenship,
    s.address,
    s.family,
    s.appointment,
    s.preview,
    s.submit,
    s.biometrics,
  ];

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
        keywords: [...getTopicTags("nid-new-registration"), ...getTopicTags("nid-offline-form")],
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
        step: howToSteps.map((st, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: st.title,
          text: st.subtitle,
          url: `${url}#${st.id}`,
        })),
      },
      buildWebAppNode({
        url,
        name: lang === "np" ? "डिजिटल राष्ट्रिय परिचयपत्र अफलाइन A4 फाराम" : "Digital National ID Offline A4 Form Generator",
        description: lang === "np"
          ? "रोमन अंग्रेजीमा टाइप गरी प्रिन्ट गर्न मिल्ने २ पेजको A4 राष्ट्रिय परिचयपत्र निवेदन फाराम तथा PDF उपकरण।"
          : "Interactive Romanized-to-Nepali Devanagari offline National ID application form with 2-page A4 PDF download.",
        lang,
      }),
      buildFaqNode({ id: `${url}#faq`, url, faqs: faqData.items }),
    ],
  };

  return (
    <div className="detail nid-page">
      <JsonLd data={schema} />
      <div className="container">
        <div className="no-print">
          <nav className="forms-breadcrumb" aria-label={lang === "np" ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
            <Link href={lp(lang, "/")}>{lang === "np" ? "गृहपृष्ठ" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <Link href={parentHref}>{data.backLabel}</Link>
            <span aria-hidden="true">/</span>
            <span>{data.title}</span>
          </nav>

          <NidSubNav lang={lang} currentPath="/services/national-id/naya-darta" />

          <header className="nid-hero-head">
            <h1>{data.title}</h1>
            <p className="nid-subtitle">{data.subtitle}</p>
          </header>
        </div>

        <NidRegistrationTabs lang={lang} data={data} />

        <NidFaqSection title={faqData.title} items={faqData.items} className="no-print" />
      </div>

      <AdSlot lang={lang} />
    </div>
  );
}
