const official = {
  en: [
    ["Department of Passports", "https://nepalpassport.gov.np/"],
    ["e-Passport Pre-enrollment Portal", "https://online.nepalpassport.gov.np/"],
    ["Application procedure", "https://nepalpassport.gov.np/en/process/process-40"],
    ["Required documents for e-Passport applications", "https://nepalpassport.gov.np/en/process/process-23"],
    ["Passport revenue / fees", "https://nepalpassport.gov.np/en/process/process-25"],
    ["Frequently asked questions", "https://nepalpassport.gov.np/en/process/process-26"],
    ["Passport photo guidance", "https://nepalpassport.gov.np/en/process/what-kind-of-photo-is-required-for-the-passport"],
    ["Online payment portal (Department expedited service)", "https://nepalpassport.gov.np/online-payment"],
    ["Department system notice (updated 4 July 2026)", "https://nepalpassport.gov.np/updates/update-54"],
    ["Passport Act and Rules (official downloads)", "https://nepalpassport.gov.np/downloads"],
    ["National Identity Number requirement", "https://nepalpassport.gov.np/en/process/is-national-identity-card-mandatory-for-passport"],
  ],
  np: [
    ["राहदानी विभाग", "https://nepalpassport.gov.np/"],
    ["e-Passport अनलाइन Pre-enrollment", "https://online.nepalpassport.gov.np/"],
    ["आवेदन प्रक्रिया", "https://nepalpassport.gov.np/process/-6"],
    ["नेपालभित्र आवेदन गर्दा आवश्यक कागजात", "https://nepalpassport.gov.np/process/-8"],
    ["राहदानी दस्तुर", "https://nepalpassport.gov.np/process/-41"],
    ["आधिकारिक FAQ", "https://nepalpassport.gov.np/process/-27"],
    ["राहदानीको फोटो सम्बन्धी निर्देशन", "https://nepalpassport.gov.np/process/process-47"],
    ["विभागको अनलाइन भुक्तानी पोर्टल (द्रुत सेवा)", "https://nepalpassport.gov.np/online-payment"],
    ["विभागको नयाँ प्रणालीसम्बन्धी सूचना (४ जुलाई २०२६)", "https://nepalpassport.gov.np/updates/update-54"],
    ["राहदानी ऐन २०७६ र नियमावली २०७७ (आधिकारिक डाउनलोड)", "https://nepalpassport.gov.np/downloads"],
    ["राष्ट्रिय परिचय नम्बर (NIN) सम्बन्धी निर्देशन", "https://nepalpassport.gov.np/process/process-46"],
  ],
};

export default function PassportGuideSections({ lang }) {
  const np = lang === "np";
  const links = official[lang] || official.en;
  return (
    <div className="passport-guide-sections">
      <section className="panel">
        <h2>{np ? "आवेदन कहाँबाट दिने?" : "Where should you apply?"}</h2>
        <p className="passport-docs-quick-link"><a href={np ? "/np/services/passport/passport-required-document" : "/services/passport/passport-required-document"}>{np ? "राहदानी बनाउन आवश्यक सबै कागजातको छुट्टै चेकलिस्ट हेर्नुहोस्" : "Open the complete passport required documents checklist"}</a></p>
        <ul>
          <li>{np ? "नियमित सेवा: २०८३ साउन १४ को नियमावली संशोधनपछि नेपालका जुनसुकै जिल्लाको योग्य दर्ता केन्द्रबाट आवेदन दिन सकिन्छ। Live Portal मा उपलब्ध केन्द्र छान्नुहोस्।" : "Regular service: following the amendment to Schedule 1 of the Passport Regulations on 2083 Saun 14, applicants may use an eligible enrolment centre in any district in Nepal. Select an available centre in the live portal."}</li>
          <li>{np ? "द्रुत सेवा: तत्काल आवश्यक भए राहदानी विभाग, त्रिपुरेश्वर, काठमाडौंमा आवेदन दिन सकिन्छ। DAO/AAO र विदेशस्थित नेपाली नियोगमा द्रुत सेवा उपलब्ध हुँदैन।" : "Expedited service: apply directly at the Department of Passports in Tripureshwor, Kathmandu. DAOs/AAOs and Nepali missions abroad do not offer fast-track service."}</li>
          <li>{np ? "विदेशमा रहेका नेपालीले सम्बन्धित नेपाली दूतावास/नियोगको निर्देशनअनुसार आवेदन दिनुपर्छ।" : "Nepali citizens abroad should follow the instructions of the relevant Nepali embassy or mission."}</li>
        </ul>
        <p className="notice">{np ? "विभागका आधिकारिक पृष्ठहरूमा नियमित सेवाको अवधि १०–३० दिन र FAQ मा १५–४५ दिन उल्लेख भएकाले निश्चित मिति ग्यारेन्टी गर्न मिल्दैन। द्रुत सेवाका लागि विभागले सामान्यतया दर्तापछि दुई कार्यदिन उल्लेख गरेको छ।" : "The Department’s official pages differ on regular-service timing: one says 10–30 days and its FAQ says 15–45 days. Do not treat either as a guaranteed date. The Department states around two working days after enrollment for expedited service."}</p>
      </section>

      <section className="panel">
        <h2>{np ? "आवश्यक कागजात: अवस्था अनुसार" : "Required documents by applicant type"}</h2>
        <h3>{np ? "१६ वर्ष वा सोभन्दा माथिका वयस्क" : "Adults aged 16 or above"}</h3>
        <ul>
          <li>{np ? "नागरिकताको सक्कल प्रमाणपत्र।" : "Original Nepali citizenship certificate."}</li>
          <li>{np ? "नेपालभित्र आवेदन गर्दा राष्ट्रिय परिचय नम्बर (NIN) अनिवार्य।" : "National Identity Number (NIN) is mandatory when applying in Nepal."}</li>
          <li>{np ? "नवीकरण/प्रतिस्थापन भए हालको वा पुरानो राहदानीको सक्कल प्रति।" : "Original current/previous passport for renewal or replacement."}</li>
        </ul>
        <h3>{np ? "१६ वर्षमुनिका नाबालक" : "Minors under 16"}</h3>
        <ul>
          <li>{np ? "सक्कल नाबालक परिचयपत्र।" : "Original Minor Identity Card."}</li>
          <li>{np ? "पहिलो आवेदनमा सम्बन्धित जिल्ला/इलाका प्रशासन कार्यालयबाट फोटोसहितको नाबालक परिचयपत्र प्रमाणीकरण आवश्यक पर्न सक्छ।" : "For first issuance, district/area administration verification of the Minor Identity Card with the child’s photograph may be required."}</li>
          <li>{np ? "बाबु र आमाको नागरिकता तथा विवाह दर्ता प्रमाणपत्र लगायतका थप कागजात आवेदनको अवस्थाअनुसार लैजानुहोस्।" : "Carry parents’ citizenship certificates and marriage registration certificate, plus other documents applicable to the child’s case."}</li>
          <li>{np ? "नाबालकको नवीकरणमा पुरानो राहदानी र नाबालक परिचयपत्रसम्बन्धी कागजात पनि चाहिन्छ।" : "For a minor’s renewal, bring the previous passport and the applicable Minor Identity Card documents."}</li>
        </ul>
        <h3>{np ? "सबै आवेदकले ध्यान दिनुपर्ने" : "For all applicants"}</h3>
        <ul>
          <li>{np ? "बारकोड र QR कोड भएको आवेदन फारामको पूरा PDF (प्रिन्ट वा मोबाइलमा मूल PDF; Screenshot होइन)।" : "Complete application PDF with barcode and QR code (printed or original PDF on a phone; not a screenshot)."}</li>
          <li>{np ? "सम्बन्धित सेवाअनुसार राजस्व भुक्तानीको भौचर/रसिद।" : "Revenue payment voucher/receipt as required for the selected service."}</li>
          <li>{np ? "अवस्था अनुसार थप प्रमाणपत्र चाहिन सक्छ; विभागको कागजात सूची हेर्नुहोस्।" : "Additional supporting documents may be required depending on the case; consult the Department’s document list."}</li>
        </ul>
      </section>

      <section className="panel">
        <h2>{np ? "अनलाइन Pre-enrollment फाराम भर्ने तरिका" : "How to complete online pre-enrollment"}</h2>
        <ol>
          <li>{np ? "आधिकारिक e-Passport Pre-enrollment Portal खोल्नुहोस्।" : "Open the official e-Passport Pre-enrollment Portal."}</li>
          <li>{np ? "निर्देशन पढेर नयाँ आवेदन सुरु गर्नुहोस्।" : "Read the instructions and start a new application."}</li>
          <li>{np ? "First Issuance, Renewal, Lost/Stolen वा Damaged मध्ये सही विकल्प छान्नुहोस्।" : "Choose the correct option: First Issuance, Renewal, Lost/Stolen or Damaged."}</li>
          <li>{np ? "३४ वा ६६ पृष्ठ छानी आवेदन गर्ने स्थान र Appointment मिति/समय छान्नुहोस्।" : "Choose 34 or 66 pages, then select the application location and appointment date/time."}</li>
          <li>{np ? "व्यक्तिगत, पारिवारिक, नागरिकता/NIN र राहदानीसम्बन्धी विवरण कागजातसँग मिलाएर भर्नुहोस्।" : "Enter personal, family, citizenship/NIN and passport details exactly as shown on your documents."}</li>
          <li>{np ? "मागिएका कागजात स्पष्ट स्क्यान गरी पोर्टलले स्वीकार गर्ने ढाँचा र आकारमा अपलोड गर्नुहोस्।" : "Upload clear scans in the file format and size accepted by the portal."}</li>
          <li>{np ? "सबै विवरण फेरि जाँचेर Save/Submit गर्नुहोस्।" : "Review all details carefully and Save/Submit the form."}</li>
          <li>{np ? "डाउनलोड भएको पूरा PDF सुरक्षित राख्नुहोस् र तोकिएको समयमा दर्ता केन्द्र जानुहोस्।" : "Save the complete downloaded PDF and attend the enrollment centre at the booked time."}</li>
        </ol>
        <p className="notice">{np ? "विभागको हाल उपलब्ध आवेदन निर्देशनमा स्क्यान फाइल ३०० KB वा सोभन्दा कम र JPEG/PNG ढाँचामा हुनुपर्ने उल्लेख छ। Submit अघि Live Portal मा देखिएको सीमा पुनः जाँच गर्नुहोस्।" : "The Department’s current application instructions specify scanned files of 300 KB or less in JPEG/PNG format. Recheck the live portal’s displayed limit before submission."}</p>
      </section>

      <section className="panel">
        <h2>{np ? "३४ पृष्ठ र ६६ पृष्ठमध्ये कुन छान्ने?" : "Choosing between 34 and 66 pages"}</h2>
        <ul>
          <li>{np ? "३४ पृष्ठको पुस्तिकामा कम पृष्ठ हुन्छ।" : "The 34-page booklet has fewer visa/stamp pages."}</li>
          <li>{np ? "६६ पृष्ठको पुस्तिकामा थप पृष्ठ हुन्छ; धेरै यात्रा गर्नेले आवश्यकता अनुसार रोज्न सक्छन्।" : "The 66-page booklet has more visa/stamp pages; frequent travellers may choose it based on their needs."}</li>
        </ul>
      </section>

      <section className="panel">
        <h2>{np ? "राहदानी विभागमा प्रकाशित दस्तुर" : "Fees published for the Department of Passports"}</h2>
        <p>{np ? "जिल्ला/इलाका प्रशासन कार्यालयको नियमित नयाँ/नवीकरण सेवामा ३४ पृष्ठको रु. ५,००० र ६६ पृष्ठको रु. १०,००० दर सरकारी जिल्ला प्रशासन कार्यालयको सेवा पृष्ठमा प्रकाशित छ। कार्यालयअनुसार आवेदन अघि पुष्टि गर्नुहोस्। तलको छुट्टै तालिका राहदानी विभाग, त्रिपुरेश्वरको शुल्क हो; जिल्लाको शुल्क होइन।" : "A government DAO service page publishes regular new/renewal fees of NPR 5,000 for 34 pages and NPR 10,000 for 66 pages. Confirm with your own DAO before applying. The separate table below is for the Department of Passports in Tripureshwor, not DAO/AAO regular service."}</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>{np ? "आवेदन प्रकार" : "Application type"}</th><th>34 {np ? "पृष्ठ" : "pages"}</th><th>66 {np ? "पृष्ठ" : "pages"}</th></tr></thead>
            <tbody>
              <tr><td>{np ? "नयाँ / नवीकरण (१० वर्ष वा माथि)" : "New / Renewal (age 10+)"}</td><td>रु. १२,०००</td><td>रु. २०,०००</td></tr>
              <tr><td>{np ? "नयाँ / नवीकरण (१० वर्षमुनि)" : "New / Renewal (under 10)"}</td><td>रु. ९,५००</td><td>रु. १४,५००</td></tr>
              <tr><td>{np ? "हराएको / बिग्रिएको (१० वर्ष वा माथि)" : "Lost / Damaged (age 10+)"}</td><td>रु. १७,०००</td><td>रु. २५,०००</td></tr>
              <tr><td>{np ? "हराएको / बिग्रिएको (१० वर्षमुनि)" : "Lost / Damaged (under 10)"}</td><td>रु. १४,५००</td><td>रु. १९,५००</td></tr>
              <tr><td>{np ? "कार्यालयको गल्ती (Official Error)" : "Official Error"}</td><td>{np ? "निःशुल्क" : "Free"}</td><td>{np ? "निःशुल्क" : "Free"}</td></tr>
            </tbody>
          </table>
        </div>
        <p className="notice">{np ? "द्रुत सेवाको थप दस्तुरबारे विभागको नेपाली र अंग्रेजी पृष्ठमा ६६ पृष्ठको राहदानीका लागि फरक रकम उल्लेख छ। कुल रकम यहाँ अनुमान गरिएको छैन; भुक्तानीअघि विभागको हालको सूचना र आधिकारिक भुक्तानी स्क्रिन जाँच गर्नुहोस्। विभागको अनलाइन भुक्तानी पोर्टल द्रुत सेवाका लागि मात्र हो; DAO/AAO को नियमित सेवाका आवेदकले उक्त पोर्टल प्रयोग नगर्नुहोस्। राजस्व खातामा रकम जम्मा भएपछि भुक्तानी फिर्ता/रद्द नहुने विभागको सर्त छ।" : "The Department’s Nepali and English pages show different 66-page expedited surcharges. No total is calculated here; verify the latest Department notice and official payment screen before paying. The Department’s online payment portal says online payment is only for its expedited service; regular DAO/AAO applicants should not use that portal. Once revenue is deposited, the payment cannot be reversed or refunded."}</p>
      </section>

      <section className="panel">
        <h2>{np ? "दर्ता केन्द्रमा के हुन्छ?" : "What happens at the enrollment centre?"}</h2>
        <ol>
          <li>{np ? "बारकोड/QR सहितको फाराम र सक्कल कागजात रुजु हुन्छ।" : "The application form and original documents are verified."}</li>
          <li>{np ? "सम्बन्धित सेवाको राजस्व भुक्तानी प्रक्रिया पूरा गरिन्छ।" : "The applicable revenue payment is completed."}</li>
          <li>{np ? "फोटो, औंठाछाप तथा आवश्यक जैविक विवरण संकलन गरिन्छ।" : "The photograph, fingerprints and required biometric details are captured."}</li>
          <li>{np ? "फाराममा भएको नाम, जन्ममिति र अन्य विवरण अन्तिम पटक जाँच गरी स्वीकृति दिनुहोस्।" : "Review the name, date of birth and all other details one final time before approving/signing the form."}</li>
        </ol>
        <p>{np ? "सामान्यतया फोटो Enrollment Center मै खिचिन्छ। तर फोटो खिच्दा शान्त बस्न नसक्ने पाँच वर्षमुनिका बालबालिका तथा नवजात शिशुका लागि ३५ × ४५ मि.मी. को सेतो पृष्ठभूमि भएको फोटो ल्याउनुपर्ने विभागको निर्देशन छ।" : "The photograph is normally captured at the Enrollment Center. Newborns and children under five who cannot sit calmly for the photo must bring a 35 × 45 mm photograph with a plain white background."}</p>
      </section>

      <section className="panel">
        <h2>{np ? "गल्ती, हराएको वा बिग्रिएको राहदानीबारे सावधानी" : "Important corrections and replacement rules"}</h2>
        <ul>
          <li>{np ? "Submit गरेपछि आवेदकले आफैं अनलाइन विवरण परिवर्तन गर्न पाउँदैन; दर्ता केन्द्रमा समयमै अनुरोध गर्नुहोस्।" : "After submission, applicants cannot edit the form themselves online; request correction at the enrollment centre promptly."}</li>
          <li>{np ? "फोटो/फाराम स्वीकृत हुनुअघि विवरण पुनः जाँच गर्नुहोस्। स्वीकृत भएपछि गल्ती सच्याउन नयाँ प्रक्रिया लाग्न सक्छ।" : "Review details before photo/form approval. Once approved, correcting an error may require a new application."}</li>
          <li>{np ? "हराएको/चोरी भएको राहदानीबारे नजिकको आवेदन केन्द्रमा तुरुन्त सम्पर्क गरी रद्द गराउने प्रक्रिया अपनाउनुहोस्।" : "If a passport is lost or stolen, contact the nearest application centre promptly to report it and request cancellation."}</li>
          <li>{np ? "नयाँ राहदानी जारी भएपछि भेटिएको पुरानो हराएको राहदानी प्रयोग नगर्नुहोस्।" : "Do not use an old lost passport if it is found after a replacement has been issued."}</li>
          <li>{np ? "राहदानी जारी भइसकेपछि त्यसमा भएको विवरण सच्याउन सोही राहदानीमा सम्पादन हुँदैन; विभागको निर्देशनअनुसार नयाँ आवेदन प्रक्रिया आवश्यक पर्न सक्छ।" : "An already-issued passport cannot simply be edited; the Department says a new passport application may be required to correct issued details."}</li>
        </ul>
      </section>

      <section className="panel passport-contact-panel">
        <h2>{np ? "राहदानी विभागमा सम्पर्क" : "Contact the Department of Passports"}</h2>
        <p>{np ? "विभागको आधिकारिक वेबसाइटमा प्रकाशित सोधपुछ/हटलाइन नम्बर:" : "Enquiry/hotline number published on the Department’s official website:"}</p>
        <p><a className="passport-phone" href="tel:+97715970330">01-5970330</a></p>
        <p>{np ? "यो प्रकाशित टेलिफोन नम्बर हो। आधिकारिक वेबसाइटले यसलाई टोल फ्री नम्बर भनेको छैन।" : "This is a published telephone number. The official website does not describe it as toll-free."}</p>
        <p>{np ? "कार्यालय: राहदानी विभाग, त्रिपुरेश्वर, काठमाडौं। प्रकाशित कार्यालय समय: सोमबार–शुक्रबार, बिहान ९ देखि दिउँसो ४ बजेसम्म।" : "Office: Department of Passports, Tripureshwor, Kathmandu. Published office hours: Monday–Friday, 9:00 AM–4:00 PM."}</p>
        <p><a href="mailto:info@nepalpassport.gov.np">info@nepalpassport.gov.np</a></p>
      </section>

      <section className="panel">
        <h2>{np ? "आधिकारिक वेबसाइट तथा थप जानकारी" : "Official websites and further information"}</h2>
        <ul>
          {links.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}
        </ul>
        <p className="notice">{np ? "NagarikPortal नेपाल सरकारको आधिकारिक वेबसाइट होइन। यो स्वतन्त्र नागरिक सूचना तथा मार्गदर्शन प्लेटफर्म हो। शुल्क, कागजात र नियम परिवर्तन हुन सक्ने भएकाले आवेदन/भुक्तानी गर्नुअघि राहदानी विभाग वा सम्बन्धित दर्ता केन्द्रको पछिल्लो सूचना जाँच गर्नुहोस्।" : "NagarikPortal is not an official Government of Nepal website. It is an independent citizen information guide. Fees, documents and procedures may change; verify the latest instructions with the Department of Passports or your enrollment centre before applying or paying."}</p>
      </section>
    </div>
  );
}
