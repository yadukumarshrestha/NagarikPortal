import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, FileCheck2, ShieldCheck } from "lucide-react";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import { lp, site } from "@/lib/site";

const officialLinks = {
  en: [
    ["Required documents when applying in Nepal", "https://nepalpassport.gov.np/en/process/process-23"],
    ["Required documents when applying from abroad", "https://nepalpassport.gov.np/en/process/process-21"],
    ["National Identity Number requirement", "https://nepalpassport.gov.np/en/process/is-national-identity-card-mandatory-for-passport"],
    ["Passport application procedure", "https://nepalpassport.gov.np/en/process/process-40"],
    ["Where to apply / current district rule", "https://nepalpassport.gov.np/en/process/i-reside-in-a-district-other-than-the-one-where-i-was-issued-citizenship-can-i-apply-for-a-passport-from-there"],
  ],
  np: [
    ["नेपालभित्र आवेदन गर्दा आवश्यक कागजात", "https://nepalpassport.gov.np/process/-8"],
    ["विदेशबाट आवेदन गर्दा आवश्यक कागजात", "https://nepalpassport.gov.np/process/-7"],
    ["राष्ट्रिय परिचय नम्बर (NIN) सम्बन्धी निर्देशन", "https://nepalpassport.gov.np/process/process-46"],
    ["राहदानी आवेदन भर्ने तरिका", "https://nepalpassport.gov.np/process/-6"],
    ["जुनसुकै जिल्लाबाट आवेदन दिन मिल्ने सम्बन्धी सूचना", "https://nepalpassport.gov.np/en/process/i-reside-in-a-district-other-than-the-one-where-i-was-issued-citizenship-can-i-apply-for-a-passport-from-there"],
  ],
};

const baseline = {
  en: [
    "Completed e-Passport pre-enrollment form with barcode and QR code. Bring the complete downloaded PDF, printed if possible. If using a phone, show the original PDF file—not a screenshot.",
    "Original Nepali Citizenship Certificate for an adult applicant, or original Minor Identity Card for a minor.",
    "Original current or expired Nepali passport, if you have held a passport before. For damaged replacement, bring the damaged booklet; for lost/stolen, first follow the official reporting and cancellation process.",
    "National Identity Card or National Identity Number (NIN) for applicants aged 16 or above applying inside Nepal. NIN is not mandatory for applicants under 16 or applicants applying through Nepali missions abroad.",
    "Bank voucher or cash/revenue receipt for the fee applicable to the selected service location.",
  ],
  np: [
    "बारकोड र QR कोड भएको पूरा e-Passport Pre-enrollment फाराम। सम्भव भए प्रिन्ट गर्नुहोस्; मोबाइलमा ल्याउँदा मूल डाउनलोड गरिएको PDF देखाउनुहोस्, Screenshot होइन।",
    "वयस्क आवेदकका लागि नेपाली नागरिकताको सक्कल प्रमाणपत्र वा नाबालकका लागि नाबालक परिचयपत्रको सक्कल।",
    "पहिले राहदानी लिइसकेको भए हालको वा म्याद सकिएको राहदानीको सक्कल। बिग्रिएको राहदानी प्रतिस्थापन गर्दा बिग्रिएको पुस्तिका लैजानुहोस्; हराएको/चोरी भएको अवस्थामा पहिले आधिकारिक रिपोर्ट र रद्द गर्ने प्रक्रिया अपनाउनुहोस्।",
    "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका आवेदकका लागि राष्ट्रिय परिचयपत्र वा राष्ट्रिय परिचय नम्बर (NIN)। १६ वर्षमुनिका र विदेशस्थित नेपाली नियोगबाट आवेदन दिनेमा NIN अनिवार्य छैन।",
    "छानेको आवेदन केन्द्र/सेवाअनुसार लाग्ने राजस्व बुझाएको बैंक भौचर वा नगदी रसिद।",
  ],
};

export default function PassportRequiredDocumentsView({ lang }) {
  const np = lang === "np";
  const path = "/services/passport/passport-required-document";
  const url = site.url + lp(lang, path);
  const required = baseline[lang];
  const extra = np
    ? [
        ["नाबालकको पहिलो आवेदन", "सक्कल नाबालक परिचयपत्र, सम्बन्धित जिल्ला/इलाका प्रशासन कार्यालयको प्रमाणीकरण र बाबु–आमा/संरक्षकको नागरिकता प्रमाणपत्र लैजानुहोस्। केन्द्रले आवश्यक ठानेमा थप नाता/संरक्षकसम्बन्धी कागजात माग्न सक्छ।"],
        ["जन्ममिति फरक परेको अवस्था", "नागरिकतामा भएको जन्ममिति र शैक्षिक प्रमाणपत्रको जन्ममिति फरक छ र शैक्षिक योग्यताअनुसार विवरण राख्नुपर्ने भए SLC/SEE वा सो सरह वा सोभन्दा माथिको शैक्षिक प्रमाणपत्र।"],
        ["पेन्सन पट्टाको जन्ममिति प्रयोग गर्नुपर्ने अवस्था", "भारतीय, ब्रिटिश वा सिङ्गापुर पेन्सन पट्टामा जन्ममिति फरक भए सम्बन्धित Discharge Certificate/पेन्सन कागजात र त्यसबारे उल्लेख गरी जिल्ला प्रशासन कार्यालयले जारी गरेको पत्र।"],
        ["विवाहित महिलाले पतिको थर थप्नुपर्ने अवस्था", "विवाह दर्ता प्रमाणपत्र र पतिको नेपाली नागरिकताको प्रमाणपत्र।"],
        ["सम्बन्ध-विच्छेदपछि पूर्व पतिको थर हटाउनुपर्ने अवस्था", "सम्बन्ध-विच्छेद प्रमाणपत्र।"],
        ["विदेशमा जन्मिएको र नाबालक परिचयपत्र नभएको बालबालिका", "सम्बन्धित नेपाली दूतावास/नियोगको निर्देशनअनुसार बाबु–आमाको नागरिकता र राहदानीको प्रतिलिपि, विवाह दर्ता प्रमाणपत्र, बच्चाको जन्मदर्ताको सक्कल र दुईवटा हालसालै खिचिएका राहदानी आकारका फोटो आवश्यक पर्न सक्छन्।"],
      ]
    : [
        ["Minor's first application", "Bring the original Minor Identity Card, verification from the relevant District/Area Administration Office, and parents'/guardian's citizenship certificates. The centre may ask for further relationship or guardianship evidence where necessary."],
        ["Date of birth differs from education certificate", "If you need the passport to follow the eligible educational-record date of birth rather than the citizenship record, provide an SLC/SEE or equivalent or higher-level educational qualification certificate."],
        ["Using a pension record date of birth", "If an Indian, British or Singapore pension slip shows a different date of birth and you need to use it, bring the relevant discharge/pension document and the letter issued by the District Administration Office explaining the matter."],
        ["Adding a husband's surname", "A married woman who needs to add her husband's surname to the surname shown on her citizenship certificate should bring the marriage registration certificate and her husband's citizenship certificate."],
        ["Removing a former husband's surname after divorce", "Bring the divorce certificate if you want to remove the former husband's surname shown in the citizenship certificate or previous passport."],
        ["Child born abroad without a Minor Identity Card", "Follow the Nepali mission's instructions. The Department lists copies of both parents' Nepali citizenship certificates and passports, parents' marriage registration, the child's original birth registration certificate and two recent passport-size photos."],
      ];
  const abroad = np
    ? [
        "बारकोड/QR सहितको आवेदन फारामको प्रति (प्रिन्ट वा मूल डिजिटल PDF)।",
        "नेपाली नागरिकता वा नाबालक परिचयपत्रको सक्कल।",
        "हालको राहदानीको सक्कल (पहिले राहदानी लिएको भए)।",
        "राजस्व बुझाएको बैंक भौचर वा नगदी रसिद।",
        "अवस्था अनुसार थप कागजात; शुल्क र प्रक्रिया सम्बन्धित नेपाली दूतावास/नियोगबाट पुष्टि गर्नुहोस्।",
      ]
    : [
        "Application form copy containing the barcode and QR code (printed or original downloaded digital PDF).",
        "Original Nepali Citizenship Certificate or Minor Identity Card.",
        "Original current passport, if one has already been issued.",
        "Bank voucher or cash/revenue payment receipt.",
        "Additional documents where required. Confirm the exact fee and procedure with the relevant Nepali embassy or mission.",
      ];
  const faq = np
    ? [
        ["१६ वर्षमुनिका बालबालिकालाई NIN चाहिन्छ?", "चाहिँदैन। विभागको निर्देशनअनुसार १६ वर्षमुनिका र विदेशस्थित नेपाली नियोगबाट आवेदन दिने व्यक्तिका लागि NIN अनिवार्य छैन।"],
        ["नागरिकता जारी भएको जिल्लामै आवेदन दिनुपर्छ?", "पर्दैन। राहदानी नियमावलीको अनुसूची–१ मा २०८३ साउन १४ मा भएको संशोधनपछि नेपालका जुनसुकै जिल्लाको योग्य दर्ता केन्द्रबाट आवेदन दिन सकिन्छ। Live Portal मा उपलब्ध केन्द्र/Appointment छान्नुहोस्।"],
        ["मोबाइलमा फारामको Screenshot देखाउन मिल्छ?", "मिल्दैन। विभागले मूल डाउनलोड गरिएको PDF ल्याउन भनेको छ। सकेसम्म प्रिन्ट गर्नुहोस्, नभए मोबाइलमा मूल PDF फाइल राख्नुहोस्।"],
        ["सबै आवेदकले थप प्रमाणपत्र लैजानुपर्छ?", "पर्दैन। SEE/SLC, विवाह दर्ता, पतिको नागरिकता, सम्बन्ध-विच्छेद वा पेन्सन कागजात जस्ता प्रमाणपत्र सम्बन्धित अवस्था भएमा मात्र चाहिन्छ।"],
      ]
    : [
        ["Do applicants under 16 need a NIN?", "No. The Department says NIN is not mandatory for applicants under 16 or applicants applying through Nepali missions abroad."],
        ["Must I apply in the district that issued my citizenship?", "No. Following the amendment to Schedule 1 of the Passport Regulations on 2083 Saun 14, applicants in Nepal may use an eligible enrolment centre in any district. Choose a currently available centre and appointment in the live portal."],
        ["Can I show a screenshot of the application PDF?", "No. The Department asks for the original downloaded PDF. Bring a printed copy where possible; otherwise keep the original PDF file on your phone."],
        ["Does every applicant need extra certificates?", "No. Educational certificates, marriage registration, a spouse's citizenship, divorce records or pension documents are conditional and are needed only for the relevant case."],
      ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#webpage",
    url,
    name: np ? "राहदानी बनाउन आवश्यक कागजात — सम्पूर्ण सूची" : "Nepal Passport Required Documents — Complete Checklist",
    description: np
      ? "नेपालभित्र र विदेशबाट नयाँ राहदानी, नवीकरण तथा प्रतिस्थापनका लागि आवश्यक सक्कल कागजात, NIN र विशेष अवस्थाका प्रमाणपत्रको चेकलिस्ट।"
      : "Complete Nepali e-Passport document checklist for applications inside Nepal and abroad, minors, renewal, replacement, NIN and conditional supporting certificates.",
    inLanguage: np ? "ne-NP" : "en",
    isPartOf: { "@type": "WebSite", "@id": site.url + "/#website" },
    about: { "@type": "Thing", name: "Nepal e-Passport application documents" },
  };

  return (
    <div className="detail passport-required-documents">
      <JsonLd data={schema} />
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={np ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{np ? "गृहपृष्ठ" : "Home"}</Link><span>/</span>
          <Link href={lp(lang, "/services/passport")}>{np ? "राहदानी गाइड" : "Passport guide"}</Link><span>/</span>
          <span>{np ? "आवश्यक कागजात" : "Required documents"}</span>
        </nav>

        <section className="passport-required-hero">
          <div>
            <span className="passport-kicker"><FileCheck2 size={15} /> {np ? "आधिकारिक सूचीमा आधारित चेकलिस्ट" : "Official-source document checklist"}</span>
            <p className="detail-office">{np ? "नेपाल e-Passport आवेदन" : "Nepal e-Passport application"}</p>
            <h1>{np ? "राहदानी बनाउन आवश्यक कागजात" : "Passport Required Documents in Nepal"}</h1>
            <p className="detail-lead">{np ? "नयाँ राहदानी, नवीकरण वा प्रतिस्थापनका लागि चाहिने सक्कल कागजात आफ्नो अवस्थाअनुसार जाँच्नुहोस्। सबै आवेदकका कागजात र विशेष अवस्थामा मात्र चाहिने प्रमाणपत्र छुट्टाछुट्टै राखिएका छन्।" : "Check the original documents needed for a new passport, renewal or replacement. The common checklist is separated from certificates needed only for specific cases."}</p>
            <p className="passport-required-note"><ShieldCheck size={16} /> {np ? "यो NagarikPortal को स्वतन्त्र मार्गदर्शन हो; अन्तिम सूचीका लागि विभाग र Live Portal को पछिल्लो निर्देशन पालना गर्नुहोस्।" : "This is an independent NagarikPortal guide. Follow the Department's latest instructions and the live portal for the final list."}</p>
          </div>
        </section>

        <section className="passport-required-section" id="inside-nepal">
          <div className="passport-section-heading">
            <div><span>{np ? "नेपालभित्र आवेदन" : "APPLYING INSIDE NEPAL"}</span><h2>{np ? "सबै आवेदकले तयार गर्ने मुख्य कागजात" : "Core documents for applicants in Nepal"}</h2></div>
          </div>
          <InteractiveChecklist
            items={required}
            hint={np ? "आफ्नो कागजात तयार भएपछि टिक लगाउनुहोस्। तलका थप कागजात अवस्था अनुसार मात्र चाहिन्छन्।" : "Tick each item as you prepare it. Extra documents below apply only to specific cases."}
            readyLabel={np ? "तयार" : "ready"}
            resetLabel={np ? "फेरि सुरु" : "Reset"}
          />
          <p className="notice">{np ? "नोट: १६ वर्ष वा सोभन्दा माथिका आवेदकका लागि NIN अनिवार्य छ। १६ वर्षमुनिका र विदेशस्थित नेपाली नियोगबाट आवेदन दिनेमा NIN अनिवार्य छैन।" : "Note: NIN is mandatory for applicants aged 16 or above applying in Nepal. It is not mandatory for applicants under 16 or those applying through Nepali missions abroad."}</p>
        </section>

        <section className="passport-required-section" id="minors">
          <div className="passport-section-heading">
            <div><span>{np ? "उमेर र विशेष अवस्था" : "AGE & SPECIAL CASES"}</span><h2>{np ? "थप कागजात कहिले चाहिन्छ?" : "When are extra documents needed?"}</h2></div>
            <p>{np ? "तलको सूची सबैलाई लागू हुँदैन।" : "These documents are conditional—not required for every applicant."}</p>
          </div>
          <div className="passport-required-grid">
            {extra.map(([title, description]) => (
              <article className="passport-required-card" key={title}>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="passport-required-section" id="abroad">
          <div className="passport-section-heading">
            <div><span>{np ? "विदेशबाट आवेदन" : "APPLYING FROM ABROAD"}</span><h2>{np ? "विदेशस्थित नेपाली नियोगबाट आवेदन" : "Applications through Nepali missions abroad"}</h2></div>
          </div>
          <ul className="passport-required-list">{abroad.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="notice">{np ? "विदेशस्थित नियोगमा शुल्क, Appointment र थप कागजात फरक हुन सक्छन्। आफ्नो देशको नेपाली दूतावास/नियोगबाट अन्तिम सूची पुष्टि गर्नुहोस्।" : "Fees, appointments and supporting documents can vary by mission. Confirm the final list with the Nepali embassy or mission responsible for your country."}</p>
        </section>

        <section className="passport-required-section" id="upload">
          <div className="passport-section-heading">
            <div><span>{np ? "फाराम भर्ने बेला" : "BEFORE SUBMISSION"}</span><h2>{np ? "कागजात स्क्यान र PDF सम्बन्धी नियम" : "Document upload and PDF rules"}</h2></div>
          </div>
          <ul className="passport-required-list">
            <li>{np ? "विभागको हालको निर्देशनअनुसार स्क्यान गरिएका कागजात JPEG वा PNG ढाँचामा र ३०० KB वा सोभन्दा कम राख्नुहोस्। Live Portal मा देखिने सीमा अन्तिम मान्नुहोस्।" : "The Department's current instructions specify JPEG or PNG scans of 300 KB or less. The limit displayed in the live portal is the final instruction."}</li>
            <li>{np ? "आवेदन Submit गरेपछि बारकोड/QR सहितको पूरा PDF डाउनलोड गर्नुहोस्। Screenshot ले मूल PDF लाई प्रतिस्थापन गर्दैन।" : "After submitting, download the complete application PDF with barcode/QR. A screenshot is not a substitute for the original PDF."}</li>
            <li>{np ? "मूल नागरिकता, नाबालक परिचयपत्र, पुरानो राहदानी र आवश्यक थप प्रमाणपत्र दर्ता केन्द्रमा सक्कलमै देखाउनुपर्ने हुन सक्छ।" : "Be ready to show the original citizenship, Minor ID, previous passport and any relevant supporting certificates at enrolment."}</li>
          </ul>
        </section>

        <section className="passport-required-section" id="where-to-apply">
          <div className="passport-section-heading">
            <div><span>{np ? "आवेदन स्थान" : "ENROLMENT LOCATION"}</span><h2>{np ? "नेपालको जुनसुकै जिल्लाबाट आवेदन दिन सकिन्छ" : "Apply from an eligible centre in any district"}</h2></div>
          </div>
          <p>{np ? "२०८३ साउन १४ मा राहदानी नियमावलीको अनुसूची–१ संशोधन भएपछि नागरिकता जारी भएको जिल्लामै सीमित रहनुपर्दैन। नेपालभित्र जुनसुकै जिल्लाको योग्य दर्ता केन्द्र छानी Live Portal मा उपलब्ध Appointment लिन सकिन्छ।" : "Following the amendment to Schedule 1 of the Passport Regulations on 2083 Saun 14, applicants are no longer limited to the district that issued their citizenship. Select an eligible enrolment centre in any district and an available appointment in the live portal."}</p>
          <div className="passport-required-actions">
            <a className="btn btn-primary" href="https://online.nepalpassport.gov.np/" target="_blank" rel="noopener noreferrer">{np ? "Pre-enrollment पोर्टल खोल्नुहोस्" : "Open pre-enrollment portal"} <ExternalLink size={15}/></a>
            <a className="btn btn-ghost" href={officialLinks[lang][0][1]} target="_blank" rel="noopener noreferrer">{np ? "विभागको आधिकारिक कागजात सूची" : "Official document list"} <ExternalLink size={15}/></a>
          </div>
        </section>

        <section className="passport-required-section" id="faq">
          <div className="passport-section-heading"><div><span>FAQ</span><h2>{np ? "कागजातसम्बन्धी सामान्य प्रश्न" : "Required document FAQs"}</h2></div></div>
          <div className="passport-required-faq">
            {faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>

        <section className="passport-required-section" id="related">
          <div className="passport-section-heading"><div><span>{np ? "सम्बन्धित गाइड" : "RELATED GUIDES"}</span><h2>{np ? "आवेदनको अवस्था छान्नुहोस्" : "Choose your application situation"}</h2></div></div>
          <div className="passport-related-links">
            {[
              ["first-issuance", np ? "पहिलो पटक नयाँ राहदानी" : "First issuance / new passport"],
              ["renewal", np ? "राहदानी नवीकरण" : "Passport renewal"],
              ["lost-stolen", np ? "हराएको वा चोरी भएको" : "Lost or stolen passport"],
              ["damaged", np ? "बिग्रिएको राहदानी" : "Damaged passport"],
              ["data-correction", np ? "विवरण सच्याउने" : "Data correction"],
            ].map(([slug, label]) => <Link href={lp(lang, `/services/passport/${slug}`)} key={slug}>{label}<ArrowRight size={15}/></Link>)}
          </div>
        </section>

        <section className="passport-required-section" id="official-sources">
          <div className="passport-section-heading"><div><span>{np ? "सरकारी स्रोत" : "OFFICIAL SOURCES"}</span><h2>{np ? "राहदानी विभागका आधिकारिक निर्देशन" : "Department of Passports references"}</h2></div></div>
          <ul className="passport-required-list">
            {officialLinks[lang].map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label} <ExternalLink size={13}/></a></li>)}
          </ul>
        </section>

        <p className="notice">{np ? "कागजात, शुल्क र प्रक्रिया परिवर्तन हुन सक्छन्। आवेदन बुझाउनुअघि सम्बन्धित राहदानी दर्ता केन्द्र र सरकारी Live Portal को पछिल्लो निर्देशन जाँच गर्नुहोस्। NagarikPortal नेपाल सरकारको आधिकारिक वेबसाइट होइन।" : "Documents, fees and processes can change. Check the latest live portal and your enrolment centre before submitting an application. NagarikPortal is not an official Government of Nepal website."}</p>
        <Link href={lp(lang, "/services/passport")} className="btn btn-ghost"><ArrowLeft size={15}/> {np ? "मुख्य राहदानी गाइडमा फर्कनुहोस्" : "Back to passport guide"}</Link>
      </div>
      <AdSlot lang={lang}/>
    </div>
  );
}
