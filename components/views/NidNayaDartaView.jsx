import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import NidRegistrationTabs from "@/components/NidRegistrationTabs";
import NidSubNav from "@/components/NidSubNav";
import NidFaqSection from "@/components/NidFaqSection";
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
          <Link href={parentHref} className="back">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>{data.backLabel}</span>
          </Link>

          <NidSubNav lang={lang} currentPath="/services/national-id/naya-darta" />

          <header className="nid-hero-head">
            <p className="nid-eyebrow">{data.eyebrow}</p>
            <h1>{data.title}</h1>
            <p className="nid-subtitle">{data.subtitle}</p>

            <ol className="nid-flow" aria-label="Process Flow">
              {data.flowSteps.map((step, idx) => (
                <li key={step} className="nid-flow-item">
                  <span className="nid-flow-step">
                    <span className="nid-flow-num tabular-nums">0{idx + 1}</span>
                    <span>{step}</span>
                  </span>
                  {idx < data.flowSteps.length - 1 && (
                    <ArrowRight size={15} className="nid-flow-sep" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </header>
        </div>

        <NidRegistrationTabs lang={lang} data={data} />

        <NidFaqSection title={faqData.title} items={faqData.items} className="no-print" />
      </div>
    </div>
  );
}
