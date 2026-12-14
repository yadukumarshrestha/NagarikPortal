import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { lp } from "@/lib/site";

const official = {
  en: "https://nepalpassport.gov.np/en/process/process-40",
  np: "https://nepalpassport.gov.np/process/-6",
};
const extra = {
  "first-issuance": {
    en: ["Choose this only if you have never held an MRP or e-Passport. A handwritten passport alone does not count as a previous MRP/e-Passport.", "For applicants aged 16 or above applying in Nepal, enter the National Identity Number (NIN).", "Applicants under 16 must follow the minor-document requirements of the selected enrolment centre."],
    np: ["पहिले MRP वा e-Passport नलिएको भए मात्र यो विकल्प छान्नुहोस्। हस्तलिखित राहदानी मात्र लिएको भए पनि पहिलो पटकको आवेदन मानिन्छ।", "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका आवेदकले राष्ट्रिय परिचय नम्बर (NIN) उल्लेख गर्नुपर्छ।", "१६ वर्षमुनिका आवेदकले रोजेको दर्ता केन्द्रले तोकेका नाबालकसम्बन्धी कागजात पूरा गर्नुपर्छ।"],
  },
  renewal: {
    en: ["Choose Renewal if you have previously held an MRP or e-Passport and are applying for a new booklet.", "Bring the original current or expired passport and identity documents required by the centre.", "A valid MRP does not have to be replaced merely because e-Passports are available. The Department says a new application may be made when less than one year of validity remains, or when the passport is full, damaged, lost or unusable."],
    np: ["पहिले MRP वा e-Passport लिइसकेको र नयाँ पुस्तिका लिनुपर्ने भए Renewal छान्नुहोस्।", "हालको वा म्याद सकिएको पुरानो राहदानीको सक्कल र केन्द्रले मागेका परिचय कागजात लैजानुहोस्।", "MRP बहाल छ भन्दैमा तुरुन्त e-Passport बनाउनुपर्ने होइन। विभागका अनुसार म्याद एक वर्षभन्दा कम बाँकी हुँदा वा पाना भरिएको, हराएको, बिग्रिएको वा प्रयोग गर्न नमिल्ने अवस्थामा नयाँ आवेदन दिन सकिन्छ।"],
  },
  "lost-stolen": {
    en: ["Select Replacement – Lost/Stolen in the online application.", "Contact the nearest passport application centre promptly to report the loss and request cancellation of the lost passport record.", "A passport reported as lost or stolen must not be used for travel even if it is later recovered."],
    np: ["अनलाइन फाराममा Replacement – Lost/Stolen छान्नुहोस्।", "हराएको राहदानीको दुरुपयोग रोक्न नजिकको राहदानी आवेदन केन्द्रमा तुरुन्त सम्पर्क गरी हराएको राहदानी रद्द गराउने प्रक्रिया अपनाउनुहोस्।", "हराएको वा चोरी भएको भनी रिपोर्ट गरिएको राहदानी पछि भेटिए पनि यात्रा गर्न प्रयोग गर्न मिल्दैन।"],
  },
  damaged: {
    en: ["Select the damaged-passport replacement option when the booklet is torn, damaged or otherwise unusable.", "Bring the damaged passport and the identity documents required by the selected centre.", "If the passport contains an error made by the issuing office, ask the Department about the official-error process before paying."],
    np: ["राहदानी पुस्तिका च्यातिएको, बिग्रिएको वा प्रयोग गर्न नमिल्ने भए Damaged Replacement विकल्प छान्नुहोस्।", "बिग्रिएको राहदानी र सम्बन्धित केन्द्रले मागेका परिचय कागजात लैजानुहोस्।", "जारी गर्ने कार्यालयकै गल्ती भए शुल्क तिर्नुअघि विभागसँग Official Error प्रक्रियाबारे बुझ्नुहोस्।"],
  },
  "data-correction": {
    en: ["The current Department application instructions list four application choices: First Issuance, Renewal, Lost/Stolen and Damaged. They do not list Modification as a separate fifth choice.", "If you notice an error after submission, request correction at the enrolment centre before the photograph is taken and the form is approved.", "After approval or printing, contact the Department or enrolment centre. Cancellation and a fresh application may be required; do not assume an already-issued passport can be edited."],
    np: ["राहदानी विभागको हालको आवेदन निर्देशनमा चार विकल्प छन्: First Issuance, Renewal, Lost/Stolen र Damaged। Modification नामको छुट्टै पाँचौँ विकल्प उल्लेख छैन।", "Submit गरेपछि गल्ती भेटिए फोटो खिच्ने र फाराम स्वीकृत गर्ने चरणअघि नै दर्ता केन्द्रमा सच्याउन अनुरोध गर्नुहोस्।", "फाराम स्वीकृत वा राहदानी छापिएपछि विभाग/दर्ता केन्द्रमा सम्पर्क गर्नुहोस्। रद्द गरी नयाँ आवेदन दिनुपर्ने हुन सक्छ; जारी राहदानी सिधै सम्पादन हुन्छ भन्ने नमान्नुहोस्।"],
  },
};

export default function PassportTopicView({ lang, category }) {
  const np = lang === "np";
  const bullets = category.details?.bullets || [];
  const points = extra[category.slug]?.[lang] || [];
  return (
    <div className="detail">
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={np ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{np ? "गृहपृष्ठ" : "Home"}</Link>
          <span>/</span>
          <Link href={lp(lang, "/services/passport")}>{np ? "राहदानी मार्गदर्शन" : "Passport guide"}</Link>
          <span>/</span>
          <span>{category.title}</span>
        </nav>
        <section className="panel passport-topic-panel">
          <p className="detail-office">{np ? "राहदानी आवेदनको प्रकार/विशेष प्रक्रिया" : "Passport application type / special guidance"}</p>
          <h1>{category.title}</h1>
          <p className="detail-lead">{category.summary}</p>
          <h2>{np ? "कहिले यो प्रक्रिया अपनाउने?" : "When this guidance applies"}</h2>
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
          {bullets.length > 0 && <>
            <h2>{np ? "मुख्य कुरा" : "Key points"}</h2>
            <ul>{bullets.map((p) => <li key={p}>{p}</li>)}</ul>
          </>}
          <div className="detail-actions">
            <a className="btn btn-primary" href="https://emrtds.nepalpassport.gov.np/" target="_blank" rel="noopener noreferrer">
              {np ? "आधिकारिक Pre-enrollment खोल्नुहोस्" : "Open official pre-enrollment"}
              <ExternalLink size={15} />
            </a>
            <a className="btn btn-ghost" href={official[lang]} target="_blank" rel="noopener noreferrer">
              {np ? "विभागको आधिकारिक निर्देशन" : "Official Department instructions"}
              <ExternalLink size={15} />
            </a>
          </div>
          <p className="notice">{np ? "यो NagarikPortal को स्वतन्त्र नागरिक मार्गदर्शन हो, सरकारी वेबसाइट होइन। आवेदन Submit गर्नु अघि Live Portal र सम्बन्धित दर्ता केन्द्रको पछिल्लो निर्देशन जाँच गर्नुहोस्।" : "This is an independent NagarikPortal citizen guide, not a government website. Check the live portal and your enrolment centre’s latest instructions before submitting."}</p>
          <Link href={lp(lang, "/services/passport")} className="btn btn-ghost">
            <ArrowLeft size={15} /> {np ? "मुख्य राहदानी गाइडमा फर्कनुहोस्" : "Back to the main passport guide"}
          </Link>
        </section>
      </div>
    </div>
  );
}
