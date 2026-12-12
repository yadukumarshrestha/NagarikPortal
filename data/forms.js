// नयाँ प्रिन्ट गर्न मिल्ने A4 फाराम थप्न यहाँ एउटा object थप्नुहोस् —
// /forms, /forms/[slug], site search, HTML /sitemap र XML /sitemap.xml सबैमा स्वतः थपिन्छ।

export const forms = [
  {
    slug: "nid-replacement-form",
    formKey: "nid-replacement",
    serviceSlug: "national-id",
    emoji: "🛡️",
    pages: { en: "1 Page A4", np: "१ पेज A4" },
    fee: { en: "Rs. 500", np: "रु. ५००" },
    office: {
      en: "Department of National ID and Civil Registration (DONIDCR)",
      np: "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग (DONIDCR)",
    },
    serviceName: { en: "National ID", np: "राष्ट्रिय परिचयपत्र" },
    guideHref: "/services/national-id/card-pratilipi",
    guideLabel: {
      en: "Read Lost / Damaged / Post-Card Update Guide",
      np: "कार्ड हराए/बिग्रिए वा फेरबदल गाइड पढ्नुहोस्",
    },
    secondaryGuideHref: "/services/national-id/card-aayapachhi-ferbadal",
    secondaryGuideLabel: {
      en: "After Receiving Card Update Guide",
      np: "कार्ड आएपछि विवरण सच्याउने गाइड",
    },
    portalUrl: "https://citizenportal.donidcr.gov.np/en/nid-card-reprint",
    name: {
      en: "NID Replacement Form (Card Copy & Post-Print Update)",
      np: "राष्ट्रिय परिचयपत्र प्रतिलिपि तथा विवरण परिवर्तन फाराम",
    },
    short: {
      en: "Official printable A4 application form for lost, stolen, damaged, or unusable National ID cards, and for updating details after card issuance (Rs. 500 reprint receipt required).",
      np: "राष्ट्रिय परिचयपत्र हराएको, चोरी भएको, बिग्रिएको वा कार्ड आइसकेपछि विवरण सच्याउन रु. ५०० दस्तुर रसिदसँगै बुझाउने प्रिन्ट गर्न मिल्ने A4 दरखास्त फाराम।",
    },
    seoTitle: {
      en: "NID Replacement Form Nepal (A4 PDF) — NagarikPortal",
      np: "राष्ट्रिय परिचयपत्र प्रतिलिपि फाराम (NID Replacement Form A4 PDF) — NagarikPortal",
    },
    seoDesc: {
      en: "Fill and print the official Nepal National ID Replacement Form (A4 PDF) in Romanized Nepali for lost, damaged, stolen cards or post-card detail updates (Rs. 500 fee).",
      np: "कार्ड हराएमा, बिग्रिएमा वा कार्ड आएपछि विवरण सच्याउन रोमन नेपालीमा टाइप गरी प्रिन्ट गर्न मिल्ने राष्ट्रिय परिचयपत्र प्रतिलिपि दरखास्त फाराम (A4 PDF)।",
    },
    highlights: {
      en: [
        "Type in Roman English to convert automatically into Nepali Devanagari",
        "Attach Rs. 500 online reprint receipt or bank revenue voucher",
        "Export clean 1-page A4 PDF or print directly from your browser",
      ],
      np: [
        "रोमन अङ्ग्रेजीमा टाइप गर्दा स्वतः नेपाली युनिकोड बन्ने सुविधा",
        "रु. ५०० अनलाइन भुक्तानी रसिद वा बैंक राजस्व भौचरसँगै बुझाउन मिल्ने",
        "सिधै १ पेजको A4 PDF डाउनलोड वा ब्राउजरबाट प्रिन्ट गर्ने सुविधा",
      ],
    },
    keywords: [
      "nid replacement form",
      "national id replacement form",
      "national id card replacement form nepal",
      "nid card replacement form pdf",
      "nid pratilipi form",
      "rastriya parichayapatra pratilipi form",
      "lost national id card form nepal",
      "nid reprint application form",
      "nid card copy form",
      "nid form after card received",
      "राष्ट्रिय परिचयपत्र प्रतिलिपि फाराम",
      "प्रतिलिपि दरखास्त फाराम",
      "कार्ड हराएको फाराम",
      "NID replacement form printable PDF Nepal",
      "National ID lost or damaged card replacement application",
      "if i lost my national id can i get another one",
      "what happens when i lose my id",
      "broken National ID card replacement form",
      "राष्ट्रिय परिचयपत्र हराएमा प्रतिलिपि फाराम",
    ],
    guide: {
      whenToUse: {
        en: "Use this 1-page A4 application form when your printed National ID card is lost, stolen, physically damaged/unusable, or when you need to update details (such as adding spouse details, changing address, or correcting errors) after receiving the physical card.",
        np: "छापिएर आइसकेको राष्ट्रिय परिचयपत्र कार्ड हराएमा, चोरी भएमा, भाँचिए/बिग्रिएमा वा कार्ड हातमा आइसकेपछि विवरण सच्याउन र पति/पत्नीको नाम थप्न यो १ पेजको दरखास्त फाराम प्रयोग गरिन्छ।",
      },
      attachDocs: {
        en: [
          "Original Nepali Citizenship Certificate + clear photocopy",
          "Rs. 500 reprint revenue payment receipt (paid online via DONIDCR Citizen Portal or designated bank voucher)",
          "Original supporting proof for updates (Marriage Certificate + spouse's original citizenship; and Spouse's Death Certificate if deceased)",
          "Old damaged physical card (if damaged) or Police report (if lost/stolen and requested by DAO)",
        ],
        np: [
          "आवेदकको सक्कल नेपाली नागरिकता प्रमाणपत्र र स्पष्ट प्रतिलिपि",
          "रु. ५०० प्रतिलिपि राजस्व बुझाएको रसिद (Citizen Portal बाट अनलाइन तिरेको वा तोकिएको बैंक भौचर)",
          "विवरण सच्याउने वा विवाह सम्बन्धी भए सक्कल प्रमाण (विवाह दर्ता र पति/पत्नीको नागरिकता; श्रीमान् वा श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्र अनिवार्य)",
          "बिग्रिएको भए पुरानो सक्कल कार्ड (वा हराएको/चोरी भएकोमा कार्यालयले मागेमा प्रहरी रिपोर्ट)",
        ],
      },
      steps: {
        en: [
          "Pay the NPR 500 card reprint fee via citizenportal.donidcr.gov.np or bank revenue voucher as instructed by your DAO.",
          "Type your 10-digit NIN, mismatched/replacement details, and applicant info above in Romanized Nepali and download the A4 PDF.",
          "Print on A4 paper, sign and place thumbprints in person at your District Administration Office (DAO) NID unit.",
        ],
        np: [
          "जिल्ला प्रशासन कार्यालयको निर्देशन अनुसार Citizen Portal वा बैंक राजस्व खातामा रु. ५०० दस्तुर तिरेर रसिद लिनुहोस्।",
          "माथिको फाराममा १० अङ्कको NIN, प्रतिलिपि/संशोधनको कारण र विवरण रोमन नेपालीमा भरेर A4 PDF डाउनलोड गर्नुहोस्।",
          "A4 पेपरमा प्रिन्ट गरी सक्कल कागजात र रु. ५०० रसिद सहित सम्बन्धित कार्यालयको राष्ट्रिय परिचयपत्र शाखामा बुझाउनुहोस्।",
        ],
      },
    },
  },
  {
    slug: "nid-offline-form",
    formKey: "nid-offline",
    serviceSlug: "national-id",
    emoji: "🖨️",
    pages: { en: "2 Pages A4", np: "२ पेज A4" },
    fee: { en: "Free (Rs. 0)", np: "निःशुल्क (रु. ०)" },
    office: {
      en: "Department of National ID and Civil Registration (DONIDCR)",
      np: "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग (DONIDCR)",
    },
    serviceName: { en: "National ID", np: "राष्ट्रिय परिचयपत्र" },
    guideHref: "/services/national-id/naya-darta",
    guideLabel: {
      en: "Read New NID Registration Guide",
      np: "नयाँ परिचयपत्र दर्ता गाइड पढ्नुहोस्",
    },
    secondaryGuideHref: "/services/national-id/naya-darta/required-documents",
    secondaryGuideLabel: {
      en: "Required Documents Checklist",
      np: "आवश्यक कागजात सूची",
    },
    portalUrl: "https://citizenportal.donidcr.gov.np",
    name: {
      en: "NID Offline Registration Form (2-Page A4 PDF)",
      np: "राष्ट्रिय परिचयपत्र अफलाइन दर्ता निवेदन फाराम (२ पेज A4)",
    },
    short: {
      en: "Official 2-page A4 offline National ID enrollment form for ward offices, District Administration Offices (DAO), or when online pre-enrollment is unavailable.",
      np: "वडा कार्यालय, जिल्ला वा इलाका प्रशासन कार्यालयमा भौतिक रूपमा बुझाउने २ पेजको आधिकारिक राष्ट्रिय परिचयपत्र अफलाइन निवेदन फाराम।",
    },
    seoTitle: {
      en: "NID Offline Registration Form Nepal (2-Page A4 PDF) — NagarikPortal",
      np: "राष्ट्रिय परिचयपत्र अफलाइन दर्ता फाराम (A4 PDF) — NagarikPortal",
    },
    seoDesc: {
      en: "Fill and download the 2-page A4 Nepal National ID Offline Registration Form PDF with Romanized-to-Nepali Devanagari typing and blank PDF option.",
      np: "रोमन अङ्ग्रेजीमा टाइप गरी २ पेजको A4 साइजमा डाउनलोड वा प्रिन्ट गर्न मिल्ने राष्ट्रिय परिचयपत्र अफलाइन दर्ता फाराम।",
    },
    highlights: {
      en: [
        "Complete 2-page official layout including family, citizenship & address boxes",
        "Auto-populates Nepali fields from Romanized typing + copy permanent address shortcut",
        "Download filled PDF, print blank template, or save draft locally in browser",
      ],
      np: [
        "पारिवारिक, नागरिकता र ठेगाना विवरणसहितको पूर्ण २ पेजको आधिकारिक ढाँचा",
        "रोमन टाइपबाट नेपाली भरिने तथा स्थायी ठेगाना एक क्लिकमा कपी हुने सुविधा",
        "भरिएको PDF डाउनलोड वा खाली A4 फाराम प्रिन्ट गर्न मिल्ने",
      ],
    },
    keywords: [
      "nid offline form",
      "nid registration form pdf",
      "national id offline application form nepal",
      "rastriya parichayapatra form download",
      "nid a4 pdf form",
      "nid form roman nepali",
      "nid application form download nepal",
      "राष्ट्रिय परिचयपत्र अफलाइन फाराम",
      "राष्ट्रिय परिचयपत्र निवेदन फाराम",
      "नयाँ दर्ता फाराम",
      "National ID new enrollment offline form Nepal",
      "first time NID registration form A4 PDF",
      "National ID offline application form printable",
      "नयाँ राष्ट्रिय परिचयपत्र दर्ता अफलाइन फाराम",
    ],
    guide: {
      whenToUse: {
        en: "Use this 2-page A4 offline enrollment form when applying for a new National ID card directly through a ward camp, District Administration Office (DAO), Ilaka Office, or when online Citizen Portal pre-enrollment is unavailable.",
        np: "वडामा सञ्चालन हुने घुम्ती शिविर, इलाका प्रशासन कार्यालय वा जिल्ला प्रशासन कार्यालयमा अनलाइन Pre-Enrollment बिना नै नयाँ राष्ट्रिय परिचयपत्र दर्ता गर्दा यो २ पेजको आधिकारिक अफलाइन निवेदन फाराम बुझाइन्छ।",
      },
      attachDocs: {
        en: [
          "Original Nepali Citizenship Certificate (plus clear photocopy)",
          "If married and spouse details are not on citizenship: Original Marriage Certificate + spouse's citizenship (or Spouse's Death Certificate if deceased)",
          "If permanently migrated: Original Migration Registration Certificate (बसाइँसराइ दर्ता)",
          "If exact birth date is missing on older citizenship: SLC/SEE marksheet, passport, or birth registration certificate",
        ],
        np: [
          "आवेदकको सक्कल नेपाली नागरिकताको प्रमाणपत्र र प्रतिलिपि",
          "नागरिकतामा पति/पत्नीको नाम नभए सक्कल विवाह दर्ता प्रमाणपत्र र पति/पत्नीको नागरिकता (श्रीमान् वा श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्रसमेत अनिवार्य)",
          "स्थायी ठेगाना बसाइँ सरी आएको भए सक्कल बसाइँसराइ दर्ता प्रमाणपत्र",
          "पुरानो नागरिकतामा जन्ममिति पूरा नखुलेको भए शैक्षिक प्रमाणपत्र, राहदानी वा जन्म दर्ता प्रमाणपत्र",
        ],
      },
      steps: {
        en: [
          "Fill both pages accurately matching your citizenship, family, and permanent/temporary address (you can copy permanent address in one click).",
          "Download the 2-page A4 PDF and print on standard A4 paper (double-sided or 2 sheets).",
          "Bring the signed form and all original supporting certificates in person for photo, iris scan, and fingerprint biometrics.",
        ],
        np: [
          "नागरिकता र पारिवारिक विवरण अनुसार माथिका दुवै पेज भर्नुहोस् (स्थायी ठेगाना एक क्लिकमा अस्थायीमा कपी गर्न सकिन्छ)।",
          "२ पेजको A4 PDF डाउनलोड गरी A4 पेपरमा प्रिन्ट गर्नुहोस् र दस्तखत तथा औंठाछाप स्थान खाली राख्नुहोस्।",
          "सक्कल कागजात र प्रिन्ट गरेको फाराम लिएर फोटो, आँखा र औंठाछाप बायोमेट्रिकका लागि कार्यालयमा उपस्थित हुनुहोस्।",
        ],
      },
    },
  },
  {
    slug: "nid-card-rejection-form",
    formKey: "nid-rejection",
    serviceSlug: "national-id",
    emoji: "⏳",
    pages: { en: "1 Page A4", np: "१ पेज A4" },
    fee: { en: "Free (Rs. 0)", np: "निःशुल्क (रु. ०)" },
    office: {
      en: "Department of National ID and Civil Registration (DONIDCR)",
      np: "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग (DONIDCR)",
    },
    serviceName: { en: "National ID", np: "राष्ट्रिय परिचयपत्र" },
    guideHref: "/services/national-id/card-na-chhapiyema",
    guideLabel: {
      en: "Read Card Not Printed / Rejection Guide",
      np: "कार्ड नछापिएमा / अस्वीकृत गाइड पढ्नुहोस्",
    },
    portalUrl: "https://citizenportal.donidcr.gov.np",
    name: {
      en: "NID Card Rejection Form (Not Approved / Terminated A4 PDF)",
      np: "राष्ट्रिय परिचयपत्र कार्ड परिवर्तन (अस्वीकृत) फाराम",
    },
    short: {
      en: "Official Card Change / Rejection Form submitted at DAO/NID unit when your NID status shows Not Approved or Terminated due to mismatched details or document errors.",
      np: "अवस्था जाँचमा Not Approved वा Terminated देखिएमा र विवरण नमिलेको कारण कार्ड नछापिएमा जिल्ला प्रशासन कार्यालयमा बुझाउने A4 कार्ड परिवर्तन फाराम।",
    },
    seoTitle: {
      en: "NID Card Rejection Form Nepal (Not Approved A4 PDF) — NagarikPortal",
      np: "राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम (Rejection Form A4 PDF) — NagarikPortal",
    },
    seoDesc: {
      en: "Fill and print the Nepal National ID Card Rejection / Correction Form (A4 PDF) to resolve Not Approved or Terminated status at DAO with supporting documents.",
      np: "Not Approved वा Terminated भएको राष्ट्रिय परिचयपत्र सच्याउन जिल्ला प्रशासन कार्यालयमा बुझाउने A4 कार्ड परिवर्तन (Rejection) फाराम।",
    },
    highlights: {
      en: [
        "10-digit NIN entry boxes + side-by-side Wrong vs. Correct detail table",
        "Pre-formatted reason selector for Not Approved / Terminated cases",
        "Print-ready 1-page A4 Nepali form with live Romanized conversion",
      ],
      np: [
        "१० अङ्कको परिचय नम्बर (NIN) र गलत बनाम सही विवरण तालिका",
        "Not Approved वा Terminated अवस्थाको कारण छान्ने स्पष्ट खण्ड",
        "रोमन नेपाली टाइपिङ र १ क्लिकमा A4 PDF प्रिन्ट सुविधा",
      ],
    },
    keywords: [
      "nid card rejection form",
      "card rejection form nepal",
      "nid not approved form",
      "nid terminated correction form",
      "rastriya parichayapatra card parivartan form",
      "nid correction form not printed",
      "राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम",
      "अस्वीकृत परिचयपत्र फाराम",
      "National ID Not Approved application form",
      "NID Terminated card correction form PDF",
      "National ID card not printed correction application",
      "कार्ड नछापिएको परिचयपत्र परिवर्तन फाराम",
    ],
    guide: {
      whenToUse: {
        en: "Use this Card Rejection (Card Change) A4 form if DONIDCR status lookup shows 'Not Approved' or 'Terminated', preventing your card from being printed due to mismatched data, incorrect spouse/parent spelling, or blurred supporting documents.",
        np: "DONIDCR पोर्टलमा अवस्था जाँच गर्दा 'Not Approved' वा 'Terminated' देखिएको र विवरण नमिलेको वा कागजात त्रुटिले गर्दा कार्ड नछापिएमा पुनः प्रमाणित गरी कार्ड छपाइमा पठाउन यो फाराम प्रयोग गरिन्छ।",
      },
      attachDocs: {
        en: [
          "Original Nepali Citizenship Certificate + photocopy + Enrollment Slip / NIN number",
          "Original proof matching the exact detail being corrected (e.g., Spouse's citizenship + Marriage Registration; Spouse's Death Certificate if deceased)",
          "Migration or academic transcript certificate if address or date of birth caused rejection",
        ],
        np: [
          "आवेदकको सक्कल नागरिकता प्रमाणपत्र, प्रतिलिपि र आवेदन/NIN नम्बर विवरण",
          "कुन विवरण सच्याउनुपर्ने हो सोको सक्कल प्रमाण (पति/पत्नीको नाम त्रुटि भए सक्कल विवाह दर्ता र पति/पत्नीको नागरिकता; श्रीमान् वा श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्र)",
          "जन्ममिति वा ठेगाना त्रुटि भए शैक्षिक प्रमाणपत्र वा सक्कल बसाइँसराइ दर्ता प्रमाणपत्र",
        ],
      },
      steps: {
        en: [
          "Enter your 10-digit NIN and list the mismatched detail alongside the exact correct detail in the two comparison columns.",
          "Leave the bottom staff reason section blank unless verified directly by the enrollment counter officer.",
          "Submit the printed A4 sheet with your original documents at the DAO NID counter so your file is re-approved for printing.",
        ],
        np: [
          "माथि १० अङ्कको परिचय नम्बर र बायाँ/दायाँ महलमा फरक परेको तथा हुनुपर्ने सही विवरण प्रविष्ट गर्नुहोस्।",
          "तलको 'कर्मचारीले भर्ने' र 'रुजु गर्ने अधिकारी' खण्ड कार्यालयमै प्रमाणित गर्न खाली छोड्नुहोस्।",
          "प्रिन्ट गरेको फाराम र सक्कल प्रमाणहरू जिल्ला प्रशासन कार्यालयको परिचयपत्र इकाइमा बुझाएर पुनः स्वीकृत गराउनुहोस्।",
        ],
      },
    },
  },
  {
    slug: "nid-schedule-8-form",
    formKey: "nid-schedule-8",
    serviceSlug: "national-id",
    emoji: "✏️",
    pages: { en: "1 Page A4", np: "१ पेज A4" },
    fee: { en: "Free (Rs. 0)", np: "निःशुल्क (रु. ०)" },
    office: {
      en: "Department of National ID and Civil Registration (DONIDCR)",
      np: "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग (DONIDCR)",
    },
    serviceName: { en: "National ID", np: "राष्ट्रिय परिचयपत्र" },
    guideHref: "/services/national-id/chhapinu-aghi-ferbadal",
    guideLabel: {
      en: "Read Update Before Printing Guide",
      np: "छापिनुअघि विवरण अद्यावधिक गाइड पढ्नुहोस्",
    },
    portalUrl: "https://citizenportal.donidcr.gov.np",
    name: {
      en: "NID Schedule-8 (Anusuchi-8) Pre-Print Update Form (Rule 12(2))",
      np: "राष्ट्रिय परिचयपत्र अनुसूची–८ विवरण अद्यावधिक फाराम (नियम १२(२))",
    },
    short: {
      en: "Official Schedule-8 (Rule 12(2)) application form to update or correct name, date of birth, address, or family details before your physical NID card is printed.",
      np: "भौतिक कार्ड छापिनुअघि नै नाम, जन्ममिति, ठेगाना वा पारिवारिक विवरण अद्यावधिक वा सच्याउन नियम १२(२) अनुसार बुझाउने अनुसूची–८ A4 फाराम।",
    },
    seoTitle: {
      en: "NID Schedule-8 Form Nepal (Anusuchi-8 Update A4 PDF) — NagarikPortal",
      np: "राष्ट्रिय परिचयपत्र अनुसूची–८ फाराम (Schedule-8 A4 PDF) — NagarikPortal",
    },
    seoDesc: {
      en: "Fill and print the official Nepal NID Schedule-8 (Anusuchi-8, Rule 12(2)) A4 PDF application form to correct details before card printing.",
      np: "राष्ट्रिय परिचयपत्र नियमावली नियम १२(२) अनुसार कार्ड छापिनुअघि विवरण सच्याउने अनुसूची–८ A4 PDF फाराम।",
    },
    highlights: {
      en: [
        "Official Rule 12(2) Schedule-8 format addressed to DAO / registration officer",
        "10-digit NIN boxes and structured detail change lines",
        "Saves automatically in browser with blank & filled A4 PDF download",
      ],
      np: [
        "नियमावलीको नियम १२(२) अनुसार आधिकारिक अनुसूची–८ को पूरा ढाँचा",
        "१० अङ्कको NIN कोठा तथा सच्याउनुपर्ने विवरणको स्पष्ट पङ्क्ति",
        "रोमन नेपाली टाइपिङ र खाली वा भरिएको A4 PDF डाउनलोड सुविधा",
      ],
    },
    keywords: [
      "nid schedule 8 form",
      "anusuchi 8 form nepal",
      "schedule 8 national id form pdf",
      "nid update before printing form",
      "nid rule 12 2 form",
      "nid detail correction form",
      "अनुसूची ८ फाराम",
      "विवरण अद्यावधिक फाराम",
      "राष्ट्रिय परिचयपत्र अनुसूची ८",
      "Schedule 8 National ID correction form A4 PDF",
      "NID details correction before printing form Nepal",
      "National ID Rule 12(2) application form",
      "कार्ड छापिनुअघि विवरण सच्याउने अनुसूची ८ फाराम",
    ],
    guide: {
      whenToUse: {
        en: "Use Schedule-8 (Rule 12(2)) when your National ID Number (NIN) has already been issued, your physical card has NOT yet been printed, and you need to add or correct name, date of birth, address, or marital/spouse details.",
        np: "राष्ट्रिय परिचयपत्र नम्बर (NIN) आइसकेको तर भौतिक कार्ड अझै छापिन बाँकी रहेको अवस्थामा नियम १२(२) अनुसार नाम, जन्ममिति, ठेगाना वा पति/पत्नीको विवरण थप्न वा सच्याउन यो अनुसूची–८ फाराम प्रयोग गरिन्छ।",
      },
      attachDocs: {
        en: [
          "Original Nepali Citizenship Certificate and Enrollment Confirmation / NIN slip",
          "Marriage Certificate & spouse's citizenship (plus Spouse's Death Certificate if husband or wife is deceased)",
          "Migration certificate or academic certificate proving the requested correction",
        ],
        np: [
          "सक्कल नेपाली नागरिकता प्रमाणपत्र र परिचयपत्र नम्बर (NIN) खुलेको रसिद",
          "विवाह दर्ता र पति/पत्नीको नागरिकता (श्रीमान् वा श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्रसमेत)",
          "ठेगाना वा जन्ममिति संशोधन भए सक्कल बसाइँसराइ वा शैक्षिक प्रमाणपत्र",
        ],
      },
      steps: {
        en: [
          "Check DONIDCR status first to confirm your physical card has not entered printing or delivery dispatch.",
          "Fill the addressee officer, date, 10-digit NIN, and 1–3 clear lines describing the exact updates requested.",
          "Submit this A4 application for free (Rs. 0 before card printing) at your District Administration Office.",
        ],
        np: [
          "कार्ड छपाइमा नगएको वा नछापिएको अवस्था Citizen Portal बाट यकिन गर्नुहोस् (नछापिँदै अद्यावधिक गर्दा रु. ५०० शुल्क लाग्दैन)।",
          "फाराममा कार्यालय प्रमुख, मिति, १० अङ्कको NIN र सच्याउनुपर्ने विवरण १, २, ३ बुँदामा स्पष्ट लेख्नुहोस्।",
          "प्रिन्ट गरी सक्कल प्रमाणहरू सहित जिल्ला प्रशासन कार्यालयमा बुझाई सिस्टममा अद्यावधिक गराउनुहोस्।",
        ],
      },
    },
  },
  {
    slug: "driving-licence-medical-form",
    formKey: "dl-medical",
    serviceSlug: "driving-licence",
    emoji: "🩺",
    pages: { en: "1 Page A4", np: "१ पेज A4" },
    fee: { en: "Free Template (Rs. 0)", np: "निःशुल्क फाराम (रु. ०)" },
    office: {
      en: "Department of Transport Management (DoTM)",
      np: "यातायात व्यवस्था विभाग (DoTM)",
    },
    serviceName: { en: "Driving Licence", np: "सवारी चालक अनुमतिपत्र" },
    guideHref: "/services/driving-licence",
    guideLabel: {
      en: "Read Driving Licence Guide",
      np: "सवारी लाइसेन्स गाइड पढ्नुहोस्",
    },
    portalUrl: "https://dotm.gov.np",
    name: {
      en: "Driving Licence Medical & Blood Group Form (A4 PDF)",
      np: "सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम",
    },
    short: {
      en: "Printable 1-page A4 medical, vision, colour-blindness, and blood group fitness certificate for DoTM new driving licence applications and renewals.",
      np: "नयाँ सवारी लाइसेन्स आवेदन र नवीकरणका लागि आँखाको दृष्टि, रङ पहिचान, स्वास्थ्य जाँच र रक्त समूह प्रमाणित गर्न यातायात कार्यालयमा बुझाउने A4 फाराम।",
    },
    seoTitle: {
      en: "Driving Licence Medical & Blood Group Form Nepal (A4 PDF) — NagarikPortal",
      np: "सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह फाराम (A4 PDF) — NagarikPortal",
    },
    seoDesc: {
      en: "Fill and print the Nepal Driving Licence Medical & Blood Group Fitness Form (A4 PDF) in Romanized Nepali for DoTM new licence, trial, and renewal.",
      np: "यातायात व्यवस्था कार्यालयमा लाइसेन्स नयाँ दर्ता र नवीकरणका लागि रोमन नेपालीमा भरेर प्रिन्ट गर्न मिल्ने स्वास्थ्य परीक्षण र रक्त समूह A4 फाराम।",
    },
    highlights: {
      en: [
        "Dedicated vehicle category checkboxes (A Bike, K Scooter, B Car, Heavy) & Blood Group strip",
        "Complete 4-point doctor eye, colour-blindness, hearing & BP evaluation table",
        "Auto-converts Romanized English to Nepali Devanagari with blank & filled A4 PDF download",
      ],
      np: [
        "सवारी वर्ग (A बाइक, K स्कुटर, B कार, हेभी) र रक्त समूह (Blood Group) छान्ने स्पष्ट खण्ड",
        "आँखा, रङ पहिचान, श्रवण र सामान्य स्वास्थ्य जाँचको चिकित्सकीय तालिका",
        "रोमन नेपाली टाइपिङ, खाली वा भरिएको १ पेज A4 PDF डाउनलोड र प्रिन्ट सुविधा",
      ],
    },
    keywords: [
      "driving licence medical form nepal",
      "driving license medical certificate nepal pdf",
      "dotm medical form nepal",
      "blood group certificate driving license nepal",
      "driving licence eye test form",
      "सवारी चालक स्वास्थ्य परीक्षण फाराम",
      "लाइसेन्स मेडिकल फाराम",
      "रक्त समूह प्रमाणपत्र फाराम",
      "DoTM driving licence medical fitness form A4",
      "driving licence eyesight test certificate Nepal",
      "driving licence blood group form printable PDF",
      "सवारी चालक अनुमतिपत्र मेडिकल फाराम A4",
    ],
    guide: {
      whenToUse: {
        en: "Submit this medical, eyesight, colour-blindness, and blood group certificate when appearing for biometrics on a new DoTM EDLVRS driving licence application, adding a vehicle category, or renewing an expired smart driving licence.",
        np: "नयाँ सवारी चालक अनुमतिपत्रको बायोमेट्रिक दिँदा, सवारी वर्ग थप गर्दा वा लाइसेन्स नवीकरण (Renewal) गर्दा आँखाको दृष्टि, रङ पहिचान, शारीरिक स्वास्थ्य र रक्त समूह प्रमाणित गर्न यो फाराम आवश्यक पर्छ।",
      },
      attachDocs: {
        en: [
          "Original Nepali Citizenship Certificate + photocopy + 1 recent passport-size colour photograph",
          "Official Blood Group card/lab report (or verified at the medical check-up counter)",
          "Printed DoTM EDLVRS online application/appointment slip (or existing licence for renewal)",
        ],
        np: [
          "सक्कल नेपाली नागरिकता प्रमाणपत्र, प्रतिलिपि र १ थान हालसालै खिचेको पासपोर्ट साइज फोटो",
          "रक्त समूह (Blood Group) खुलेको आधिकारिक रिपोर्ट वा प्रयोगशाला कार्ड",
          "EDLVRS अनलाइन आवेदनको प्रिन्ट स्लिप (वा नवीकरण/वर्ग थप भए हालको सक्कल स्मार्ट लाइसेन्स)",
        ],
      },
      steps: {
        en: [
          "Fill in your Transport Management Office name, applicant details, requested vehicle categories (A/K/B/Heavy), and blood group above.",
          "Print cleanly on A4 paper and leave the middle clinical evaluation table and bottom doctor signature box for examination.",
          "Present the sheet to the registered medical practitioner (or DoTM counter doctor) for vision, Ishihara colour test, and stamp verification.",
        ],
        np: [
          "माथिको फाराममा यातायात व्यवस्था कार्यालय, व्यक्तिगत विवरण, आवेदन सवारी वर्ग र रक्त समूह रोमन नेपालीमा भर्नुहोस्।",
          "A4 पेपरमा प्रिन्ट गरी फोटो टाँस्नुहोस् र बीचको 'चिकित्सकीय परीक्षण तालिका' तथा डाक्टरको हस्ताक्षर खण्ड जाँचको लागि खाली राख्नुहोस्।",
          "स्वीकृत चिकित्सक वा यातायात कार्यालयकै मेडिकल डेस्कबाट आँखा र रङ पहिचान जाँच गराई NMC नम्बर र छाप सहित प्रमाणित गराउनुहोस्।",
        ],
      },
    },
  },
  {
    slug: "driving-licence-application-form",
    formKey: "dl-application",
    serviceSlug: "driving-licence",
    emoji: "🪪",
    pages: { en: "1 Page A4", np: "१ पेज A4" },
    fee: { en: "Free Template (Rs. 0)", np: "निःशुल्क फाराम (रु. ०)" },
    office: {
      en: "Department of Transport Management (DoTM)",
      np: "यातायात व्यवस्था विभाग (DoTM)",
    },
    serviceName: { en: "Driving Licence", np: "सवारी चालक अनुमतिपत्र" },
    guideHref: "/services/driving-licence",
    guideLabel: {
      en: "Read Driving Licence Guide",
      np: "सवारी लाइसेन्स गाइड पढ्नुहोस्",
    },
    portalUrl: "https://dotm.gov.np",
    name: {
      en: "Driving Licence Renewal, Category Add & Replacement Form (A4 PDF)",
      np: "सवारी चालक अनुमतिपत्र नवीकरण / वर्ग थप / प्रतिलिपि दरखास्त फाराम",
    },
    short: {
      en: "Official 1-page A4 application format addressed to the Transport Management Office Chief for smart licence renewal, adding a vehicle category, or replacing a lost/damaged card.",
      np: "लाइसेन्स नवीकरण (Renewal), सवारी वर्ग थप (Category Add) वा हराएको/बिग्रिएको प्रतिलिपि निकाल्न यातायात व्यवस्था कार्यालय प्रमुखलाई बुझाउने A4 निवेदन फाराम।",
    },
    seoTitle: {
      en: "Driving Licence Renewal & Replacement Application Form Nepal (A4 PDF) — NagarikPortal",
      np: "लाइसेन्स नवीकरण, वर्ग थप र प्रतिलिपि निवेदन फाराम (A4 PDF) — NagarikPortal",
    },
    seoDesc: {
      en: "Fill and download the DoTM Nepal Driving Licence Renewal, Category Add, and Duplicate Replacement Application Form (A4 PDF) in Romanized Nepali.",
      np: "सवारी चालक अनुमतिपत्र नवीकरण, वर्ग थप र प्रतिलिपिका लागि रोमन नेपालीमा टाइप गरी प्रिन्ट गर्न मिल्ने यातायात व्यवस्था कार्यालयको A4 निवेदन फाराम।",
    },
    highlights: {
      en: [
        "One unified A4 format supporting Renewal, Category Add & Lost Replacement requests",
        "Includes EDLVRS reference/token field, licence dates & attached documents checklist",
        "Export ready-to-submit A4 PDF with thumbprint & office verification boxes",
      ],
      np: [
        "नवीकरण, वर्ग थप र हराएको प्रतिलिपि तीनै प्रयोजनका लागि एउटै आधिकारिक A4 ढाँचा",
        "EDLVRS दर्ता नं., लाइसेन्स म्याद र संलग्न कागजात टिक लगाउने खण्ड",
        "औंठाछाप र कार्यालय प्रयोजन कोठासहित १ पेज A4 PDF डाउनलोड वा सिधै प्रिन्ट सुविधा",
      ],
    },
    keywords: [
      "driving licence renewal form nepal",
      "driving license application form nepal pdf",
      "driving licence category add form",
      "lost driving licence replacement form nepal",
      "dotm application form pdf",
      "लाइसेन्स नवीकरण फाराम",
      "सवारी वर्ग थप निवेदन",
      "लाइसेन्स प्रतिलिपि फाराम",
      "driving licence renewal application form PDF Nepal",
      "duplicate driving licence application form Nepal",
      "driving licence category addition form printable",
      "सवारी लाइसेन्स नवीकरण र वर्ग थप निवेदन फाराम",
    ],
    guide: {
      whenToUse: {
        en: "Use this 1-page Transport Management Office application format when renewing an expired or expiring smart driving licence, requesting a duplicate copy for a lost/damaged card, or submitting an office counter application for adding a new vehicle category.",
        np: "सवारी चालक अनुमतिपत्र नवीकरण (Renewal) गर्न, हराएको वा भाँचिएको कार्डको प्रतिलिपि निकाल्न वा पहिलेको लाइसेन्समा अर्को सवारी वर्ग थप (Category Add) गर्न यातायात व्यवस्था कार्यालय प्रमुख समक्ष पेश गर्न यो निवेदन फाराम प्रयोग गरिन्छ।",
      },
      attachDocs: {
        en: [
          "Original Nepali Citizenship Certificate + photocopy and recent passport-size photograph",
          "Original existing Driving Licence (or Traffic Police loss/recommendation letter if lost/stolen)",
          "Completed Driving Licence Medical & Blood Group Certificate Form",
          "EDLVRS online booking slip (where applicable) and paid government revenue fee receipt",
        ],
        np: [
          "सक्कल नेपाली नागरिकता प्रमाणपत्र, प्रतिलिपि र पासपोर्ट साइजको फोटो",
          "पुरानो सक्कल सवारी चालक अनुमतिपत्र (हराएको वा चोरी भएको भए ट्राफिक प्रहरीको सिफारिस पत्र)",
          "प्रमाणित स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम",
          "EDLVRS अनलाइन स्लिप (लागू हुने अवस्थामा) र तोकिएको राजस्व शुल्क बुझाएको रसिद",
        ],
      },
      steps: {
        en: [
          "Select the exact Application Type (Renewal, Category Add, or Replacement) and enter your existing licence dates and citizenship number.",
          "Tick the attached documents you are bringing, download the A4 PDF, and sign + place thumbprints on the printed sheet.",
          "Submit at your Transport Management Office counter, pay the prescribed fee (e.g., Rs. 1,500 A/K or Rs. 2,000 B renewal), and retain your official receipt.",
        ],
        np: [
          "निवेदनको प्रकार (नवीकरण / वर्ग थप / प्रतिलिपि) छान्नुहोस् र पुरानो लाइसेन्स नं., जारी/म्याद मिति तथा नागरिकता विवरण भर्नुहोस्।",
          "संलग्न कागजातमा टिक लगाई A4 PDF डाउनलोड र प्रिन्ट गर्नुहोस् र निवेदकको दस्तखत तथा दायाँ/बायाँ औंठाछाप लगाउनुहोस्।",
          "यातायात व्यवस्था कार्यालयको सम्बन्धित फाँटमा बुझाई राजस्व तिरेको रसिद सुरक्षित राख्नुहोस्।",
        ],
      },
    },
  },
];

export const onlineOnlyFormServices = [
  {
    serviceSlug: "pan-card",
    name: { en: "PAN Card Registration (IRD Taxpayer Portal)", np: "स्थायी लेखा नम्बर (PAN) दर्ता" },
    status: { en: "100% Online Portal · Rs. 0 Fee", np: "पूर्ण अनलाइन पोर्टल · निःशुल्क (रु. ०)" },
    desc: {
      en: "Personal and Business PAN registrations in Nepal are submitted directly on the Inland Revenue Department Taxpayer Portal — no separate paper form is required before submission.",
      np: "नेपालमा व्यक्तिगत र व्यावसायिक प्यान दर्ता आन्तरिक राजस्व विभागको करदाता पोर्टलबाटै सिधै अनलाइन गरिन्छ — छुट्टै कागजी फाराम चाहिँदैन।",
    },
    guideHref: "/services/pan-card",
    portalUrl: "https://taxpayerportal.ird.gov.np",
  },
  {
    serviceSlug: "police-report",
    name: { en: "Police Clearance Certificate (Nepal Police PCC)", np: "प्रहरी चारित्रिक प्रमाणपत्र (Police Report)" },
    status: { en: "100% Online Portal · QR Verified", np: "पूर्ण अनलाइन पोर्टल · QR प्रमाणपत्र" },
    desc: {
      en: "Nepal Police character certificates for domestic jobs or foreign visas are applied for and downloaded directly as QR-verified PDFs through the online PCC portal.",
      np: "नेपालभित्र काम वा विदेश भिसाका लागि प्रहरी रिपोर्ट अनलाइन प्रणालीबाटै आवेदन दिई QR कोडसहित डाउनलोड गर्न सकिन्छ — छुट्टै कागजी फाराम आवश्यक पर्दैन।",
    },
    guideHref: "/services/police-report",
    portalUrl: "https://nepalpolice.gov.np",
  },
];

// Backward-compatible alias if imported elsewhere
export const upcomingFormServices = onlineOnlyFormServices;

export function localizeForm(item, lang = "en") {
  const l = lang === "np" ? "np" : "en";
  return {
    slug: item.slug,
    formKey: item.formKey,
    serviceSlug: item.serviceSlug,
    emoji: item.emoji,
    pages: item.pages[l],
    fee: item.fee[l],
    office: item.office[l],
    serviceName: item.serviceName[l],
    guideHref: item.guideHref,
    guideLabel: item.guideLabel[l],
    secondaryGuideHref: item.secondaryGuideHref || null,
    secondaryGuideLabel: item.secondaryGuideLabel ? item.secondaryGuideLabel[l] : null,
    portalUrl: item.portalUrl,
    name: item.name[l],
    short: item.short[l],
    seoTitle: item.seoTitle[l],
    seoDesc: item.seoDesc[l],
    highlights: item.highlights[l],
    guide: item.guide
      ? {
          whenToUse: item.guide.whenToUse[l],
          attachDocs: item.guide.attachDocs[l],
          steps: item.guide.steps[l],
        }
      : null,
    keywords: item.keywords,
  };
}

export function getForms(lang = "en") {
  return forms.map((item) => localizeForm(item, lang));
}

export function getForm(slug, lang = "en") {
  const item = forms.find((entry) => entry.slug === slug);
  return item ? localizeForm(item, lang) : null;
}
