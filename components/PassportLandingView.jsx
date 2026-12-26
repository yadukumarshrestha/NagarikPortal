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
    ["नेपालभित्र आवेदन गर्दा आवश्यक कागजात", "https://nepalpassport.gov.np/process/-8"],
    ["राहदानी दस्तुर", "https://nepalpassport.gov.np/process/-41"],
    ["NIN सम्बन्धी निर्देशन", "https://nepalpassport.gov.np/process/process-46"],
    ["राहदानी विभाग", "https://nepalpassport.gov.np/"],
  ],
  en: [
    ["Application instructions", "https://nepalpassport.gov.np/en/process/process-40"],
    ["Required documents for e-Passport applications", "https://nepalpassport.gov.np/en/process/process-23"],
    ["Passport fees", "https://nepalpassport.gov.np/en/process/process-25"],
    ["National Identity Number (NIN)", "https://nepalpassport.gov.np/en/process/is-national-identity-card-mandatory-for-passport"],
    ["Department of Passports", "https://nepalpassport.gov.np/"],
  ],
};

export default function PassportLandingView({ lang, s, schema, faqs }) {
  const np = lang === "np";
  const t = dict[lang];
  const startUrl = "https://online.nepalpassport.gov.np/";
  const statusUrl = np ? "https://nepalpassport.gov.np/" : "https://nepalpassport.gov.np/en";
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Department+of+Passports+Tripureshwor+Kathmandu+Nepal";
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
              <a className="btn btn-ghost" href="#passport-status-check">{np ? "राहदानीको अवस्था जाँच" : "Check passport status"} <ArrowRight size={15} /></a>
            </div>
            <p className="passport-independent-note">{np ? "यो सरकारी वेबसाइट होइन; आधिकारिक निर्देशनलाई आधार मानेर तयार गरिएको स्वतन्त्र जानकारीमूलक गाइड हो।" : "This is an independent information guide, not a government website."}</p>
          </div>
          <div className="passport-hero-image"><ServiceImage src={s.image} alt={s.name + " — " + s.altName} emoji={s.emoji} fit={s.imageFit} /></div>
        </section>

        <section className="passport-quick-facts" aria-label={np ? "राहदानीको मुख्य जानकारी" : "Passport quick facts"}>
          <article><strong>{np ? "रु. ५,०००" : "NPR 5,000"}</strong><span>{np ? "DAO/AAO मा सामान्य नयाँ/नवीकरण शुल्क (१० वर्ष माथि)" : "Regular new/renewal fee at DAO/AAO (age 10+)"}</span></article>
          <article><strong>{np ? "१०–३० दिन" : "10–30 days"}</strong><span>{np ? "DAO/AAO नियमित सेवाको सामान्य अवधि" : "Typical DAO/AAO regular-service window"}</span></article>
          <article><strong>{np ? "१६ वर्ष+" : "Age 16+"}</strong><span>{np ? "नेपालमा आवेदन गर्दा NIN अनिवार्य" : "NIN required when applying in Nepal"}</span></article>
        </section>

        <section className="passport-apply-links passport-required-shortcut passport-status-shortcut" id="passport-status-check">
          <h2>{np ? "Passport Status Check: राहदानीको अवस्था अनलाइन जाँच गर्नुहोस्" : "Check Nepal Passport Status Online"}</h2>
          <p>{np ? <>आवेदन Submit गरेपछि पाएको <strong>Reference No./Barcode</strong> सुरक्षित राख्नुहोस्। राहदानी विभागको आधिकारिक वेबसाइटमा गएर त्यसैबाट “राहदानीको स्थिति जाँच” गर्न सकिन्छ। Reference नम्बर नभए विवरणबाट जाँच गर्ने विकल्पमा नागरिकता नम्बर, जन्ममिति (ई.सं.), जन्मस्थान र थर मागिन्छ।</> : <>After submitting your application, keep the <strong>Reference No./Barcode</strong>. Open the Department of Passports website and use “Check e-passport status”. If you do not have the reference number, the details-based option asks for your citizenship number, date of birth in AD, place of birth and surname.</>}</p>
          <p className="passport-inline-note">{np ? <>विभागको FAQ अनुसार Nepal ePassport मोबाइल एपबाट पनि स्थिति हेर्न सकिन्छ। आवेदन अस्वीकृत भए उपलब्ध गराएको मोबाइल नम्बर र इमेलमा सूचना आउँछ; त्यसपछि सम्बन्धित दर्ता केन्द्रसँग सम्पर्क गर्नुहोस्। विभागले फोनबाट राहदानीको अवस्था जानकारी गराउन नसकिने जनाएको छ।</> : <>The Department’s FAQ also points applicants to the Nepal ePassport mobile app. If an application is rejected, the Department says a notice is sent to the mobile number and email provided; contact the enrolment centre for resubmission. The Department does not provide application-status updates by phone.</>}</p>
          <a className="btn btn-primary" href={statusUrl} target="_blank" rel="noopener noreferrer">{np ? "आधिकारिक राहदानी Status Check खोल्नुहोस्" : "Open official passport status check"} <ExternalLink size={15} /></a>
        </section>

        <section className="passport-apply-links" aria-label={np ? "अनलाइन सेवा" : "Online services"}>
          <h2>{np ? "अनलाइन राहदानी सेवा" : "Online passport services"}</h2>
          <p>{np ? <>आधिकारिक <a href={startUrl} target="_blank" rel="noopener noreferrer">Passport application form (e-Passport online registration)</a> भर्नुहोस् र त्यहीँ उपलब्ध मिति/समयबाट <a href={startUrl} target="_blank" rel="noopener noreferrer">passport appointment</a> बुक गर्नुहोस्। आवेदनको अवस्था हेर्न <a href="#passport-status-check">passport status check / Check passport status</a> खोल्नुहोस्।</> : <>Complete the official <a href={startUrl} target="_blank" rel="noopener noreferrer">Passport application form (e-Passport online registration)</a>, book a <a href={startUrl} target="_blank" rel="noopener noreferrer">passport appointment</a> in the portal, or use the Department website to <a href={statusUrl} target="_blank" rel="noopener noreferrer">check passport status</a>.</>}</p>
          <p className="passport-inline-note">{np ? <>फाराम भर्नुअघि <a href="https://nepalpassport.gov.np/process/-6" target="_blank" rel="noopener noreferrer">राहदानी विभागको आधिकारिक फाराम भर्ने निर्देशन</a> पढ्नुहोस्।</> : <>Before starting, read the <a href="https://nepalpassport.gov.np/en/process/process-40" target="_blank" rel="noopener noreferrer">Department of Passports application instructions</a>.</>}</p>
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

        <section className="passport-apply-links passport-required-shortcut" id="required-documents">
          <h2>{np ? "राहदानी बनाउन आवश्यक कागजातको पूरा सूची" : "Complete passport required documents checklist"}</h2>
          <p>{np ? "वयस्क, नाबालक, नवीकरण, हराएको/बिग्रिएको राहदानी र विदेशबाट आवेदन गर्दा चाहिने कागजात छुट्टाछुट्टै हेर्नुहोस्।" : "See separate document lists for adults, minors, renewal, lost/damaged passports and applications from abroad."}</p>
          <Link className="btn btn-primary" href={lp(lang, "/services/passport/passport-required-document")}>{np ? "आवश्यक कागजातको पूरा सूची हेर्नुहोस्" : "View complete required documents"} <ArrowRight size={15}/></Link>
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

        <section className="passport-local-info" id="fees">
          <div className="passport-fee-main">
            <span className="passport-step-label">{np ? "शुल्क र समय" : "FEES & PROCESSING TIME"}</span>
            <h2>{np ? "राहदानीको सरकारी शुल्क" : "Official passport fees"}</h2>
            <p>{np ? "नेपालभित्र आवेदन गर्दा कार्यालय र सेवाको प्रकारअनुसार शुल्क फरक हुन्छ। तलको तालिका राहदानी नियमावलीको अनुसूची–४ र राहदानी विभागको प्रकाशित शुल्क तालिकामा आधारित छ।" : "Fees depend on the application office, booklet size, age and whether the passport is lost or damaged. This summary follows Schedule 4 of the Passport Regulation and the Department's published fee table."}</p>
            <div className="passport-fee-table-wrap">
              <table className="passport-fee-table">
                <thead>
                  <tr>
                    <th>{np ? "आवेदनको प्रकार" : "Application type"}</th>
                    <th>{np ? "DAO / AAO" : "DAO / AAO"}</th>
                    <th>{np ? "राहदानी विभाग" : "Department of Passports"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>{np ? "नयाँ / नवीकरण (१० वर्ष वा माथि)" : "New / renewal (age 10+)"}</th>
                    <td>{np ? "३४ पृष्ठ: रु. ५,०००<br/>६६ पृष्ठ: रु. १०,०००" : "34 pages: NPR 5,000<br/>66 pages: NPR 10,000"}</td>
                    <td>{np ? "३४ पृष्ठ: रु. १२,०००<br/>६६ पृष्ठ: रु. २०,०००" : "34 pages: NPR 12,000<br/>66 pages: NPR 20,000"}</td>
                  </tr>
                  <tr>
                    <th>{np ? "नयाँ / नवीकरण (१० वर्षमुनि)" : "New / renewal (under age 10)"}</th>
                    <td>{np ? "३४ पृष्ठ: रु. २,५००<br/>६६ पृष्ठ: रु. ५,०००" : "34 pages: NPR 2,500<br/>66 pages: NPR 5,000"}</td>
                    <td>{np ? "३४ पृष्ठ: रु. ९,५००<br/>६६ पृष्ठ: रु. १४,५००" : "34 pages: NPR 9,500<br/>66 pages: NPR 14,500"}</td>
                  </tr>
                  <tr>
                    <th>{np ? "हराएको / बिग्रिएको (१० वर्ष वा माथि)" : "Lost / damaged (age 10+)"}</th>
                    <td>{np ? "नियमित शुल्कमा थप रु. ५,०००" : "Add NPR 5,000 to the regular fee"}</td>
                    <td>{np ? "३४ पृष्ठ: रु. १७,०००<br/>६६ पृष्ठ: रु. २५,०००" : "34 pages: NPR 17,000<br/>66 pages: NPR 25,000"}</td>
                  </tr>
                  <tr>
                    <th>{np ? "हराएको / बिग्रिएको (१० वर्षमुनि)" : "Lost / damaged (under age 10)"}</th>
                    <td>{np ? "कार्यालयबाट पुष्टि गर्नुहोस्" : "Confirm with the DAO / AAO"}</td>
                    <td>{np ? "३४ पृष्ठ: रु. १४,५००<br/>६६ पृष्ठ: रु. १९,५००" : "34 pages: NPR 14,500<br/>66 pages: NPR 19,500"}</td>
                  </tr>
                  <tr>
                    <th>{np ? "कार्यालयको गल्ती (योग्य अवस्थामा)" : "Official error (where eligible)"}</th>
                    <td>{np ? "निःशुल्क हुन सक्छ" : "May be free of charge"}</td>
                    <td>{np ? "निःशुल्क" : "Free of charge"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>{np ? <>DAO/AAO मा नियमित सेवा मात्र उपलब्ध हुन्छ। विभागका फरक पृष्ठमा १०–३० दिन र १५–४५ दिन उल्लेख भएकाले वास्तविक समय फरक पर्न सक्छ। राहदानी विभाग, त्रिपुरेश्वरको प्रकाशित शुल्क तालिकामा द्रुत सेवाको शुल्क ३४ पृष्ठमा रु. १२,००० र ६६ पृष्ठमा रु. २०,००० छ; सामान्यतया दर्तापछि करिब २ कार्यदिन लाग्छ।</> : <>DAOs and AAOs provide regular service only. Different Department pages mention 10–30 days and 15–45 days, so the actual processing time can vary. The Department's published fee table lists expedited service at NPR 12,000 for 34 pages and NPR 20,000 for 66 pages, typically around two working days after enrollment.</>}</p>
            <p className="passport-inline-note">{np ? <>महत्त्वपूर्ण: विभागको अर्को सेवा/स्थान पृष्ठमा द्रुत सेवाका लागि थप दस्तुर ३४ पृष्ठमा रु. ७,००० र ६६ पृष्ठमा रु. १२,००० उल्लेख छ। शुल्क तालिका र सेवा पृष्ठको प्रस्तुति फरक भएकाले भुक्तानीअघि <strong>Live Payment Portal मा देखिएको अन्तिम कुल रकम</strong> नै पुष्टि गर्नुहोस्।</> : <>Important: a separate Department service/location page describes additional expedited surcharges of NPR 7,000 for 34 pages and NPR 12,000 for 66 pages. Because the official pages present the fee differently, confirm the <strong>final total shown in the live payment portal</strong> before paying.</>}</p>
            <p className="passport-inline-note">{np ? <>DAO/AAO को नियमित सेवाका लागि सम्बन्धित कार्यालयले तोकेको बैंक भौचर/भुक्तानी विधि अपनाउनुहोस्। राहदानी विभागको <a href="https://nepalpassport.gov.np/online-payment" target="_blank" rel="noopener noreferrer">अनलाइन ConnectIPS भुक्तानी</a> द्रुत सेवाका लागि मात्र हो। भुक्तानीअघि <a href={officialLinks[lang][2][1]} target="_blank" rel="noopener noreferrer">आधिकारिक शुल्क तालिका</a> र आफ्नो कार्यालयबाट रकम पुष्टि गर्नुहोस्।</> : <>For regular DAO/AAO service, follow the office's bank-voucher/payment instructions. The Department's <a href="https://nepalpassport.gov.np/en/online-payment" target="_blank" rel="noopener noreferrer">online ConnectIPS payment</a> is for expedited service only. Confirm the <a href={officialLinks[lang][2][1]} target="_blank" rel="noopener noreferrer">official fee schedule</a> and your office before paying.</>}</p>
          </div>
          <div>
            <span className="passport-step-label">{np ? "त्रिपुरेश्वर, काठमाडौं" : "TRIPURESHWOR, KATHMANDU"}</span>
            <h2>{np ? "राहदानी विभाग कहाँ छ?" : "Where is the Department of Passports?"}</h2>
            <p>{np ? "राहदानी विभाग, त्रिपुरेश्वर, काठमाडौं, नेपाल। यहाँ द्रुत सेवा उपलब्ध हुन्छ; नियमित सेवा DAO/AAO बाट लिनुहोस्।" : "Department of Passports, Tripureshwor, Kathmandu, Nepal. Expedited service is available here; regular service is provided through DAOs/AAOs."}</p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">{np ? "Tripureshwor Passport Office Location नक्सामा हेर्नुहोस्" : "View Tripureshwor Passport Office location on map"} <ExternalLink size={14} /></a>
          </div>
        </section>

        <section className="passport-photo-info" id="photo">
          <h2>{np ? "Passport photo requirements: फोटो आफैं लैजानुपर्छ?" : "Passport photo requirements"}</h2>
          <p>{np ? <>सामान्यतया वयस्कको फोटो दर्ता केन्द्रमै खिचिन्छ; पहिले नै फोटो upload वा passport-size photo बनाउनु पर्दैन। नवजात शिशु तथा पाँच वर्षमुनिका बालबालिकाका लागि ३५ × ४५ mm, सेतो पृष्ठभूमि र border नभएको फोटो लैजानुहोस्; विभागको नेपाली निर्देशनले विशेषगरी फोटो खिच्दा शान्त बस्न नसक्ने बालबालिकालाई ध्यान दिन भनेको छ। त्यसैले <strong>create passport size photo online free</strong> गर्ने वेबसाइटबाट बनाएको फोटो वयस्कको आवेदनमा आवश्यक हुँदैन।</> : <>For most applicants, the photograph is captured at the enrolment centre, so adults do not need to upload a passport photo in advance. The Department asks newborns and children under five to bring a 35 × 45 mm photo with a plain white background and no border. Its Nepali guidance highlights children who cannot sit calmly for the on-site capture. An online passport-photo maker is therefore not needed for most adult applications.</>}</p>
          <a href={np ? "https://nepalpassport.gov.np/process/-35" : "https://nepalpassport.gov.np/en/process/what-kind-of-photo-is-required-for-the-passport"} target="_blank" rel="noopener noreferrer">{np ? "फोटोसम्बन्धी विभागको आधिकारिक निर्देशन" : "Official passport photo instructions"} <ExternalLink size={14} /></a>
        </section>

        <section className="passport-ranking-info">
          <h2>{np ? "Henley Passport Index 2026 मा नेपालको राहदानी" : "Nepal in the Henley Passport Index 2026"}</h2>
          <p>{np ? <>Henley Passport Index 2026 को उपलब्ध ranking अनुसार नेपाली राहदानी ९८औँ स्थानमा र ३४ गन्तव्यमा visa-free access सहित देखाइएको छ। यो यात्रा पहुँचसम्बन्धी अन्तर्राष्ट्रिय सूचक हो; राहदानी आवेदन वा सरकारी शुल्क निर्धारण गर्ने निकाय होइन।</> : <>The available Henley Passport Index 2026 ranking lists Nepal at 98th, with access to 34 destinations without a prior visa. This is an international travel-access index, not an authority for passport applications or government fees.</>}</p>
          <a href="https://www.henleyglobal.com/passport-index/ranking" target="_blank" rel="noopener noreferrer">{np ? "Henley Passport Index 2026 को पछिल्लो ranking हेर्नुहोस्" : "View the latest Henley Passport Index 2026 ranking"} <ExternalLink size={14} /></a>
        </section>

        <section className="passport-updates-note">
          <h2>{np ? "Passport system update र processing pause सम्बन्धी सूचना" : "Passport system updates and processing pauses"}</h2>
          <p>{np ? <>राहदानी प्रणालीको update, सेवा अवरुद्ध वा processing pause हुन सक्ने सूचना समयअनुसार बदलिन्छ। कुनै pause भएको अनुमान नगर्नुहोस्; आवेदन वा कार्यालय जानुअघि <a href="https://nepalpassport.gov.np/" target="_blank" rel="noopener noreferrer">राहदानी विभागको आधिकारिक सूचना</a> जाँच्नुहोस्।</> : <>System updates, service interruptions and processing pauses are time-sensitive. Do not rely on old social posts; check the <a href="https://nepalpassport.gov.np/en" target="_blank" rel="noopener noreferrer">Department of Passports’ official notices</a> before applying or visiting.</>}</p>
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
