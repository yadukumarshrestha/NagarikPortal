export const UPDATE_BEFORE_PRINT_PORTAL_URLS = {
  citizenPortalNp: "https://citizenportal.donidcr.gov.np/np/check-nid-card-status",
  citizenPortalEn: "https://citizenportal.donidcr.gov.np/en/check-nid-card-status",
};

export const nidUpdateBeforePrintContent = {
  np: {
    backLabel: "राष्ट्रिय परिचयपत्र सेवामा फर्कनुहोस्",
    eyebrow: "राष्ट्रिय परिचयपत्र · अनुसूची–८ (नियम १२ उपनियम २)",
    title: "कार्ड नछापिँदै विवरण फेरबदल वा अद्यावधिक गर्नु परेमा",
    subtitle:
      "राष्ट्रिय परिचयपत्रको विवरण दर्ता भइसकेको तर भौतिक कार्ड अझै छापिएको छैन भने नियमावलीको अनुसूची–८ बमोजिम निवेदन र सक्कल प्रमाण पेश गरी नाम, ठेगाना, वैवाहिक विवरण वा अन्य व्यक्तिगत विवरण अद्यावधिक/संशोधन गर्न सकिन्छ।",
    flowSteps: [
      "कार्ड नछापिएको यकिन",
      "सक्कल प्रमाण सङ्कलन",
      "अनुसूची–८ निवेदन भर्ने",
      "DAO / एकाइमा रुजु",
      "अद्यावधिक कार्ड छपाइ",
    ],
    tocTitle: "प्रक्रिया र विवरण",
    sections: {
      whenApplicable: {
        num: "01",
        id: "when-applicable",
        title: "१. कहिले र कुन अवस्थामा विवरण अद्यावधिक गर्न सकिन्छ?",
        subtitle: "भौतिक कार्ड छपाइ (Card Print) हुनुअघिको अवस्था",
        paragraphs: [
          "यदि तपाईंले राष्ट्रिय परिचयपत्रका लागि बायोमेट्रिक विवरण दर्ता गराइसक्नुभएको छ र Citizen Portal मा Status हेर्दा कार्ड अझै छापिएको छैन (जस्तै Plan for Production वा प्रणालीमा विवरण रुजुको चरणमा छ) भने कार्ड छापिनुअघि नै विवरण सच्याउन वा थप विवरण अद्यावधिक गर्न सकिन्छ।",
          "विवाहपछि पति/पत्नीको नाम थप्ने, बसाइँसराइपछि स्थायी ठेगाना अद्यावधिक गर्ने, वा दर्ता गर्दा छुटेको/गलत भएको नाम, जन्ममिति वा अभिभावकको विवरण मिलाउन 'राष्ट्रिय परिचयपत्र तथा पञ्जीकरण नियमावली, २०७७' को अनुसूची–८ (नियम १२ को उपनियम २) बमोजिम निवेदन दिनुपर्छ।",
        ],
        portalTitle: "पहिले कार्ड छापिएको छ कि छैन जाँच गर्नुहोस्",
        portalDesc:
          "कार्ड पहिल्यै छापिएर कार्यालयमा आइसकेको छ भने 'कार्ड आइसकेपछि विवरण फेरबदल' प्रक्रिया लाग्छ। त्यसैले पहिले Status यकिन गर्नुहोस्।",
        btnNp: "Citizen Portal मा Status हेर्नुहोस्",
        btnStatusGuide: "Status Check र SMS गाइड",
      },
      process: {
        num: "02",
        id: "update-process",
        title: "२. कार्ड नछापिँदै विवरण सच्याउने / अद्यावधिक गर्ने चरणबद्ध प्रक्रिया",
        subtitle: "कार्यालयमा निवेदन पेश गर्ने र प्रणालीमा विवरण सच्याउने तरिका",
        steps: [
          "Citizen Portal बाट आफ्नो Request Number (RSN) वा NIN प्रयोग गरी कार्ड अझै नछापिएको सुनिश्चित गर्नुहोस्।",
          "तल दिइएको आधिकारिक 'अनुसूची–८ (थप विवरण अद्यावधिक गर्ने निवेदन)' डिजिटल फाराम भरेर A4 पेपरमा प्रिन्ट गर्नुहोस्।",
          "आफ्नै सक्कल नागरिकता र अद्यावधिक गर्नुपर्ने विवरण प्रमाणित गर्ने सक्कल कागजात लिएर दर्ता गराएको कार्यालय, नजिकको जिल्ला प्रशासन कार्यालय (DAO), इलाका प्रशासन कार्यालय वा राष्ट्रिय परिचयपत्र एकाइमा स्वयं जानुहोस्।",
          "सम्बन्धित अधिकारीले सक्कल कागजातसँग निवेदन रुजु/प्रमाणित गरेपछि प्रणालीमा तपाईंको विवरण अद्यावधिक गरिन्छ र सोही अद्यावधिक विवरणअनुसार नयाँ कार्ड छपाइ हुन्छ।",
        ],
        calloutTitle: "नोट (अवस्थाअनुसार सही फाराम छान्नुहोस्):",
        calloutText:
          "यदि पोर्टलमा Status 'Not Approved' वा 'Terminated' देखिएको छ भने कार्ड परिवर्तन (Card Rejection Form) प्रयोग गर्नुहोस्; कार्ड स्वीकृत भएर छापिन बाँकी छ र थप विवरण अद्यावधिक गर्नुपरेमा यो 'अनुसूची–८' निवेदन प्रयोग गर्नुहोस्।",
        calloutLinkLabel: "Not Approved / कार्ड नछापिएमा गाइड हेर्नुहोस्",
      },
      requiredDocs: {
        num: "03",
        id: "required-documents",
        title: "३. विवरण अद्यावधिक गर्दा चाहिने आवश्यक कागजात",
        subtitle: "आफ्नै सक्कल नागरिकता र जे विवरण अद्यावधिक गर्ने हो त्यहीसम्बन्धी सक्कल प्रमाण",
        mandatoryTitle: "अनिवार्य कागजातहरू",
        mandatoryItems: [
          "आफ्नै सक्कल नेपाली नागरिकता प्रमाणपत्र (Original Nepali Citizenship Certificate) र १ प्रति फोटोकपी।",
          "भरिएको अनुसूची–८ निवेदन फाराम (तलको A4 डिजिटल फाराम प्रिन्ट गरी सही गरेको)।",
          "पहिले दर्ता गर्दा पाएको Confirmation Page / दर्ता स्लिप र १०-अङ्कको NIN नम्बर (उपलब्ध भएमा)।",
        ],
        editIntro: "थप वा संशोधन गर्नुपर्ने विवरणअनुसार चाहिने सक्कल प्रमाणपत्र:",
        tableHeaders: ["कुन विवरण अद्यावधिक / फेरबदल गर्ने हो?", "चाहिने सक्कल कागजात (Original Document)"],
        rows: [
          {
            field: "विवाह भई पति/पत्नीको नाम थप्ने, सच्याउने वा मृत्यु विवरण अद्यावधिक",
            docs: "श्रीमती/पति को सक्कल नागरिकता प्रमाणपत्र र सक्कल विवाह दर्ता प्रमाणपत्र; श्रीमान् वा श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्र (Death Certificate) अनिवार्य।",
          },
          {
            field: "स्थायी ठेगाना अद्यावधिक / परिवर्तन (बसाइँसराइ)",
            docs: "सक्कल बसाइँसराइ प्रमाणपत्र (Migration Certificate) र अद्यावधिक ठेगाना खुलेको नागरिकता।",
          },
          {
            field: "नाम, थर वा अंग्रेजी हिज्जे (Spelling) सच्याउने",
            docs: "आफ्नै सक्कल नागरिकता, राहदानी (Passport) वा शैक्षिक प्रमाणपत्रको सक्कल प्रति।",
          },
          {
            field: "जन्ममिति (Date of Birth) अद्यावधिक / मिलान",
            docs: "सक्कल जन्म दर्ता प्रमाणपत्र, शैक्षिक प्रमाणपत्र (SEE/SLC वा सोसरह) वा राहदानी।",
          },
          {
            field: "बुबा वा आमाको विवरण सच्याउने / थप्ने",
            docs: "बुबा/आमाको सक्कल नागरिकता प्रमाणपत्र वा आधिकारिक नाता/जन्म प्रमाणपत्र।",
          },
          {
            field: "अन्य विवरण (शैक्षिक योग्यता, आदि) अद्यावधिक",
            docs: "सोही विवरण प्रमाणित गर्ने सम्बद्ध आधिकारिक सक्कल प्रमाणपत्र।",
          },
        ],
      },
      anusuchiForm: {
        num: "04",
        id: "anusuchi-8-form",
        title: "४. अनुसूची–८: थप विवरण अद्यावधिक गर्ने निवेदन (A4 डिजिटल ढाँचा)",
        subtitle:
          "नियम १२ को उपनियम (२) सँग सम्बन्धित आधिकारिक 'राष्ट्रिय परिचयपत्रको थप विवरण अद्यावधिक गर्ने निवेदनको ढाँचा' — भरेर A4 पेपरमा प्रिन्ट वा PDF डाउनलोड गर्नुहोस्।",
      },
    },
    ctaTitle: "सम्बन्धित राष्ट्रिय परिचयपत्र गाइडहरू",
    ctaDesc:
      "कार्डको अवस्था हेर्न, Not Approved भएमा Card Rejection Form भर्न वा कार्ड सङ्कलन प्रक्रिया बुझ्न तल हेर्नुहोस्।",
    ctaNotPrinted: "कार्ड नछापिएमा / Rejected फाराम",
    ctaStatus: "अवस्था जाँच (Status Check)",
    ctaCollect: "कार्ड लिने प्रक्रिया",
  },
  en: {
    backLabel: "Back to National ID Services",
    eyebrow: "National ID · Schedule-8 (Rule 12 Sub-rule 2)",
    title: "Update or Amend Details Before Card Printing",
    subtitle:
      "If you have completed biometric enrollment for your National ID card and your physical card has not yet been printed, you can request updates or corrections using the official Schedule-8 (अनुसूची–८) application and original supporting documents.",
    flowSteps: [
      "Confirm Card Not Printed",
      "Prepare Original Proofs",
      "Fill Schedule-8 Form",
      "Verify at DAO / NID Unit",
      "Print Updated Card",
    ],
    tocTitle: "Process & Form",
    sections: {
      whenApplicable: {
        num: "01",
        id: "when-applicable",
        title: "1. When Can You Update Details Before Printing?",
        subtitle: "Applicable while the physical card is still unprinted",
        paragraphs: [
          "If your biometric registration is complete and the DONIDCR Citizen Portal shows your physical card has not yet been printed (e.g., Plan for Production or awaiting approval), you can apply to update or correct your personal details before card printing.",
          "Under Rule 12(2) / Schedule-8 (अनुसूची–८) of the National ID and Civil Registration Regulations, applicants may add newly applicable details (such as spouse name after marriage, migrated address) or fix minor typos in name, birth date, or parent details prior to printing.",
        ],
        portalTitle: "Check If Your Card Is Already Printed First",
        portalDesc:
          "If your card is already printed and dispatched, post-print amendment/replacement rules apply instead. Verify your status first.",
        btnNp: "Check Status on Citizen Portal",
        btnStatusGuide: "Full Status & SMS Guide",
      },
      process: {
        num: "02",
        id: "update-process",
        title: "2. Step-by-Step Procedure to Update Details Before Printing",
        subtitle: "How to submit Schedule-8 and verify supporting records",
        steps: [
          "Check your National ID status on the Citizen Portal using your Request Number (RSN) or NIN to confirm your card has not been printed yet.",
          "Fill out the official digital Schedule-8 (अनुसूची–८) A4 form provided below and print it out (or save as PDF).",
          "Visit your enrollment office, District Administration Office (DAO), Ilaka Administration Office, or NID unit in person with your Original Citizenship Certificate and original supporting documents.",
          "An authorized officer verifies your original proofs against the application and updates your record in the system so your card prints with the corrected details.",
        ],
        calloutTitle: "Note (Choose the Right Form for Your Status):",
        calloutText:
          "If your portal status explicitly shows 'Not Approved' or 'Terminated', use the Card Rejection Form on our If Card Is Not Printed page; for standard pre-print detail updates or additions, submit this Schedule-8 form.",
        calloutLinkLabel: "Go to If Card Is Not Printed / Rejection Guide",
      },
      requiredDocs: {
        num: "03",
        id: "required-documents",
        title: "3. Required Original Documents for Pre-Print Updates",
        subtitle: "Carry your own Original Citizenship plus original proof for every change requested",
        mandatoryTitle: "Mandatory Documents",
        mandatoryItems: [
          "Applicant's Original Nepali Citizenship Certificate (plus 1 photocopy).",
          "Completed Schedule-8 (अनुसूची–८) Application Form — printable A4 format below.",
          "Enrollment Confirmation Page / Registration Slip and 10-digit NIN (if available).",
        ],
        editIntro: "Original Supporting Documents Based on the Update Requested:",
        tableHeaders: ["Detail to Update / Add", "Required Original Supporting Document"],
        rows: [
          {
            field: "Add, correct Spouse's name, or update deceased spouse status",
            docs: "Spouse's Original Citizenship Certificate + Original Marriage Registration Certificate (विवाह दर्ता); if spouse has passed away, Original Death Certificate (मृत्यु दर्ता प्रमाणपत्र) is required.",
          },
          {
            field: "Update permanent address (Migration)",
            docs: "Original Migration Certificate (बसाइँसराइ) and Citizenship reflecting the updated address.",
          },
          {
            field: "Fix Name, Surname, or English spelling",
            docs: "Applicant's Original Citizenship Certificate, Original Passport, or Academic Certificate.",
          },
          {
            field: "Add or correct Date of Birth",
            docs: "Original Birth Registration Certificate, Academic Certificate (SEE/SLC or equivalent), or Passport.",
          },
          {
            field: "Update Father's or Mother's details",
            docs: "Parent's Original Citizenship Certificate or official Birth / Relationship Verification.",
          },
          {
            field: "Other details (education, etc.)",
            docs: "Whichever official original certificate verifies the specific update requested.",
          },
        ],
      },
      anusuchiForm: {
        num: "04",
        id: "anusuchi-8-form",
        title: "4. Schedule-8 (अनुसूची–८): Application Form to Update Details (A4 Digital Format)",
        subtitle:
          "Exact A4 replica of the official 'राष्ट्रिय परिचयपत्रको थप विवरण अद्यावधिक गर्ने निवेदनको ढाँचा' under Rule 12(2) — fill digitally, print on A4, or download as PDF.",
      },
    },
    ctaTitle: "Related National ID Guides",
    ctaDesc:
      "Check card printing status, access the Card Rejection Form, or review the Card Collection checklist.",
    ctaNotPrinted: "If Card Is Not Printed / Rejected",
    ctaStatus: "Check National ID Status",
    ctaCollect: "Card Collection Process",
  },
};
