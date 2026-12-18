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
  const isNp = lang === "np";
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
          <nav className="forms-breadcrumb" aria-label={isNp ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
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
          <section className="prose" aria-labelledby="contact-purpose">
            <h2 id="contact-purpose">{isNp ? "कुन विषयमा सम्पर्क गर्न सक्नुहुन्छ?" : "What can you contact us about?"}</h2>
            <p>{isNp
              ? "NagarikPortal मा प्रकाशित सरकारी सेवा मार्गदर्शन, आवश्यक कागजातको सूची, शुल्कसम्बन्धी विवरण, आधिकारिक लिङ्क वा प्रिन्ट गर्न मिल्ने फाराममा त्रुटि भेट्नुभयो भने हामीलाई जानकारी दिनुहोस्। कुनै नयाँ सरकारी सेवा वा प्रक्रियाबारे मार्गदर्शन चाहिएको सुझाव पनि पठाउन सक्नुहुन्छ।"
              : "Please contact us if you notice an error in a published service guide, document checklist, fee note, official link or printable form. Suggestions for a new government-service guide are also welcome."}</p>
            <h2>{isNp ? "सुधारको अनुरोध गर्दा के पठाउने?" : "What to include in a correction request"}</h2>
            <p>{isNp
              ? "सम्बन्धित पृष्ठको पूरा लिङ्क, गलत देखिएको वाक्य वा चरण, र सम्भव भए सम्बन्धित सरकारी निकायको आधिकारिक सूचना वा लिङ्क पठाउनुहोस्। यसले दाबी जाँच्न र सही ठाउँमा सुधार गर्न सजिलो बनाउँछ।"
              : "Include the full page URL, the sentence or step that appears incorrect, and—where possible—a link to the relevant notice or page from the responsible government department. This helps us verify the issue and update the right section."}</p>
            <h2>{isNp ? "सम्पर्क गर्दा गोपनीयता" : "Protect your personal information"}</h2>
            <p>{isNp
              ? "सामान्य सुझाव वा सुधारका लागि नागरिकता नम्बर, राष्ट्रिय परिचयपत्र नम्बर (NIN), पासपोर्ट विवरण, पासवर्ड वा फाराममा भरिएको संवेदनशील व्यक्तिगत विवरण नपठाउनुहोस्। हामी सरकारी आवेदन लिने वा तपाईंको आवेदनको स्थिति हेर्ने निकाय होइनौं।"
              : "For a general enquiry or correction, do not send citizenship numbers, National ID numbers (NIN), passport details, passwords or sensitive information copied from an application. NagarikPortal is not a government office and cannot submit an application or access its status."}</p>
            <h2>{isNp ? "जवाफ र सरकारी आवेदन" : "Replies and government applications"}</h2>
            <p>{isNp
              ? "हामीले सकेसम्म सन्देशको जवाफ दिने प्रयास गर्छौं, तर जवाफको समय निश्चित हुँदैन। आवेदन, बायोमेट्रिक, कार्ड वितरण, परीक्षा, सरकारी शुल्क वा आधिकारिक निर्णयसम्बन्धी कामका लागि सम्बन्धित सरकारी कार्यालय वा आधिकारिक पोर्टलमै सम्पर्क गर्नुहोस्।"
              : "We try to respond to messages, but a response time is not guaranteed. For applications, biometrics, card collection, examinations, government payments or official decisions, contact the responsible government office or use its official portal."}</p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="detail">
      <JsonLd data={schema} />
      <div className="container prose">
        <nav className="forms-breadcrumb" aria-label={isNp ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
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
        {slug === "disclaimer" && (
          <section aria-labelledby="disclaimer-boundaries">
            <h2 id="disclaimer-boundaries">{isNp ? "जानकारीको सीमा र प्रयोगकर्ताको जिम्मेवारी" : "Information limits and your responsibility"}</h2>
            <p>{isNp
              ? "सरकारी सेवा, कार्यालय, अनलाइन प्रणाली र आवश्यक कागजात समयसँगै परिवर्तन हुन सक्छन्। कुनै पृष्ठमा उल्लेख भएको मिति वा शुल्कलाई अन्तिम प्रमाण नमान्नुहोस्। आवेदन दिनुअघि सम्बन्धित विभागको पछिल्लो सूचना, नागरिक वडापत्र वा आधिकारिक पोर्टलमा विवरण पुनः जाँच्नुहोस्।"
              : "Government services, office arrangements, online systems and document requirements can change. Do not treat a date or fee mentioned on this website as final proof of the current rule. Before applying, recheck the latest notice, citizen charter or official portal of the responsible department."}</p>
            <h2>{isNp ? "फाराम र डिजिटल उपकरणको प्रयोग" : "Use of forms and digital tools"}</h2>
            <p>{isNp
              ? "यस साइटका चेकलिस्ट र फारामहरू तयारीमा सहयोग गर्न बनाइएका हुन्। कुनै फाराम प्रिन्ट गर्न मिल्नु वा सरकारी ढाँचासँग मिल्दोजुल्दो देखिनुले सम्बन्धित कार्यालयले त्यसलाई स्वीकार गर्छ भन्ने ग्यारेन्टी हुँदैन। बुझाउनुअघि कार्यालयसँग ढाँचा र आवश्यक कागजात पुष्टि गर्नुहोस्।"
              : "Checklists and form tools on this site are preparation aids. The ability to print a form, or its resemblance to an official format, does not guarantee that an office will accept it. Confirm the current format and supporting documents with the receiving office before submission."}</p>
            <h2>{isNp ? "तेस्रो पक्षका वेबसाइट र भुक्तानी" : "Third-party websites and payments"}</h2>
            <p>{isNp
              ? "आधिकारिक सरकारी वेबसाइटतर्फ जाने बाह्य लिङ्क सम्बन्धित निकायको सुविधाका लागि राखिएका हुन्। बाह्य वेबसाइटको सामग्री, सुरक्षा, उपलब्धता वा कारोबारमा NagarikPortal को नियन्त्रण हुँदैन। सरकारी शुल्क तिर्दा केवल सम्बन्धित निकायले तोकेको आधिकारिक माध्यम प्रयोग गर्नुहोस्।"
              : "Links to government websites are provided to help visitors reach the relevant authority. NagarikPortal does not control the content, security, availability or transactions of external websites. Pay government charges only through a payment method specified by the responsible authority."}</p>
            <h2>{isNp ? "गल्ती वा पुरानो जानकारी रिपोर्ट गर्नुहोस्" : "Report outdated or incorrect information"}</h2>
            <p>{isNp
              ? "कुनै जानकारी पुरानो वा गलत देखिएमा पृष्ठको लिङ्क र सम्बन्धित आधिकारिक स्रोतसहित हाम्रो सम्पर्क पृष्ठबाट जानकारी दिनुहोस्। पुष्टि भएपछि सामग्री सच्याउने प्रयास गरिनेछ।"
              : "If you find information that appears outdated or incorrect, send the page URL and the relevant official source through our contact page. We will review the report and make a correction where it can be verified."}</p>
            <p><Link href={lp(lang, "/contact")}>{isNp ? "NagarikPortal सँग सम्पर्क गर्नुहोस्" : "Contact NagarikPortal"}</Link></p>
          </section>
        )}
      </div>
    </div>
  );
}
