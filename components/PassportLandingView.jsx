import Link from "next/link";
import { ArrowRight, ExternalLink, FileCheck2, ShieldCheck } from "lucide-react";
import ServiceImage from "@/components/ServiceImage";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import NidFaqSection from "@/components/NidFaqSection";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import { site, lp } from "@/lib/site";
import { dict } from "@/lib/i18n";

const officialLinks = {
  np: [
    ["आवेदन भर्ने आधिकारिक निर्देशन", "https://nepalpassport.gov.np/process/-6"],
    ["आवश्यक कागजात र आवेदन स्थान", "https://nepalpassport.gov.np/process/-1"],
    ["राहदानी दस्तुर", "https://nepalpassport.gov.np/process/-41"],
    ["NIN सम्बन्धी निर्देशन", "https://nepalpassport.gov.np/process/process-46"],
    ["राहदानी विभाग", "https://nepalpassport.gov.np/"],
  ],
  en: [
    ["Application instructions", "https://nepalpassport.gov.np/en/process/process-40"],
    ["Required documents and application locations", "https://nepalpassport.gov.np/en/process/process-20"],
    ["Passport fees", "https://nepalpassport.gov.np/en/process/process-25"],
    ["National Identity Number (NIN)", "https://nepalpassport.gov.np/en/process/is-national-identity-card-mandatory-for-passport"],
    ["Department of Passports", "https://nepalpassport.gov.np/"],
  ],
};

export default function PassportLandingView({ lang, s, schema, faqs }) {
  const np = lang === "np";
  const t = dict[lang];
  const startUrl = "https://emrtds.nepalpassport.gov.np/";
  return (
    <div className="detail passport-landing">
      <JsonLd data={schema} />
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={np ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{t.nav.home}</Link><span>/</span>
          <Link href={lp(lang, "/", "services")}>{t.nav.services}</Link><span>/</span>
          <span>{s.name}</span>
        </nav>

        <section className="passport-hero">
          <div className="passport-hero-copy">
            <span className="passport-kicker"><ShieldCheck size={15} /> {np ? "सरल नागरिक मार्गदर्शन" : "Simple citizen guide"}</span>
            <p className="detail-office">{s.office}</p>
            <h1>{np ? "नेपालमा e-Passport कसरी बनाउने?" : "How to get an e-Passport in Nepal"}</h1>
            <p className="detail-lead">{np ? "नयाँ राहदानी, नवीकरण, हराएको वा बिग्रिएको राहदानी र विवरण सच्याउने प्रक्रियालाई सजिलो चरणमा बुझ्नुहोस्।" : "Understand the process for a new passport, renewal, lost or damaged passport, and correcting application details."}</p>
            <div className="passport-hero-actions">
              <a className="btn btn-primary" href={startUrl} target="_blank" rel="noopener noreferrer">{np ? "अनलाइन आवेदन सुरु गर्नुहोस्" : "Start online application"} <ExternalLink size={15} /></a>
              <a className="btn btn-ghost" href={officialLinks[lang][0][1]} target="_blank" rel="noopener noreferrer">{np ? "विभागको निर्देशन" : "Official instructions"} <ExternalLink size={15} /></a>
            </div>
            <p className="passport-independent-note">{np ? "यो सरकारी वेबसाइट होइन; आधिकारिक निर्देशनलाई आधार मानेर तयार गरिएको स्वतन्त्र जानकारीमूलक गाइड हो।" : "This is an independent information guide, not a government website."}</p>
          </div>
          <div className="passport-hero-image"><ServiceImage src={s.image} alt={s.name + " — " + s.altName} emoji={s.emoji} fit={s.imageFit} /></div>
        </section>

        <section className="passport-choice-section" id="categories">
          <div className="passport-section-heading">
            <div><span>{np ? "पहिलो चरण" : "STEP 1"}</span><h2>{np ? "तपाईंलाई कुन सेवा चाहिएको हो?" : "What do you need to do?"}</h2></div>
            <p>{np ? "आफ्नो अवस्था मिल्ने विकल्प छान्नुहोस्।" : "Choose the option that matches your situation."}</p>
          </div>
          <div className="passport-choice-grid">
            {s.categories.map((item, index) => (
              <Link className="passport-choice-card" href={lp(lang, item.href || `/services/passport/${item.slug}`)} key={item.slug}>
                <span className="passport-choice-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="passport-choice-copy"><strong>{item.title}</strong><small>{item.summary}</small></span>
                <ArrowRight size={18} className="passport-choice-arrow" />
              </Link>
            ))}
          </div>
        </section>

        <section className="passport-basics-grid">
          <article className="passport-info-card">
            <span className="passport-step-label">{np ? "STEP 2" : "STEP 2"}</span>
            <h2>{np ? "आवश्यक कागजात तयार गर्नुहोस्" : "Prepare your documents"}</h2>
            <InteractiveChecklist items={s.documents} hint={np ? "तयार भएका कागजातमा टिक लगाउनुहोस्। अवस्था अनुसार थप कागजात मागिन सक्छ।" : "Tick each document as you prepare it. Extra documents may be needed for some cases."} readyLabel={t.detail.docsReady} resetLabel={t.detail.docsReset} />
          </article>
          <article className="passport-info-card passport-process-card">
            <span className="passport-step-label">{np ? "STEP 3" : "STEP 3"}</span>
            <h2>{np ? "आवेदन प्रक्रिया" : "Application process"}</h2>
            <ol className="passport-simple-steps">
              {s.steps.map((step, index) => <li key={step.title}><span>{index + 1}</span><div><strong>{step.title}</strong><p>{step.text}</p></div></li>)}
            </ol>
          </article>
        </section>

        <section className="passport-reminder">
          <FileCheck2 size={22} />
          <div><strong>{np ? "Submit गर्नुअघि विवरण राम्ररी जाँच्नुहोस्" : "Review everything before submitting"}</strong><p>{np ? "नाम, जन्ममिति, नागरिकता नम्बर र अन्य विवरण सक्कल कागजातसँग मिलाउनुहोस्। Submit पछि गल्ती सच्याउन दर्ता केन्द्रमा फोटो/अन्तिम स्वीकृतिअघि नै अनुरोध गर्नुपर्छ।" : "Match your name, date of birth, citizenship number and other details with original documents. If you find an error after submission, request correction at the enrolment centre before photo capture and final approval."}</p></div>
        </section>

        <section className="passport-official-links">
          <div className="passport-section-heading"><div><span>{np ? "आधिकारिक स्रोत" : "OFFICIAL SOURCES"}</span><h2>{np ? "विभागका उपयोगी लिङ्कहरू" : "Useful Department links"}</h2></div></div>
          <div className="passport-official-link-list">
            {officialLinks[lang].map(([label, href]) => <a href={href} target="_blank" rel="noopener noreferrer" key={href}>{label}<ExternalLink size={14} /></a>)}
          </div>
        </section>

        {faqs?.length > 0 && <NidFaqSection title={np ? "राहदानीसम्बन्धी सामान्य प्रश्न" : "Passport frequently asked questions"} items={faqs} />}
        <p className="notice">{np ? "राहदानीको शुल्क, कागजात र आवेदन प्रक्रिया परिवर्तन हुन सक्छ। आवेदन वा भुक्तानी गर्नुअघि राहदानी विभागको पछिल्लो सूचना र Live Portal मा देखिएको निर्देशन नै अन्तिम मान्नुहोस्।" : "Fees, documents and procedures may change. Before applying or paying, follow the latest Department notice and instructions shown in the live portal."}</p>
      </div>
      <AdSlot lang={lang} />
    </div>
  );
}
