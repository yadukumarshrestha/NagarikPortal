// नयाँ सेवा थप्न यहाँ एउटा object थप्नुहोस् — card, detail page, sitemap सबै आफैं बन्छ।
// तस्बिर: public/images/services/<slug>.jpg (नभए emoji fallback देखिन्छ)।

export const services = [
  {
    slug: "national-id",
    emoji: "🪪",
    accent: "#c8283c",
    image: "/images/services/national-id.jpg",
    imageFit: "cover",
    site: "https://donidcr.gov.np",
    formUrl: "https://donidcr.gov.np",
    formName: {
      en: "National ID Pre-Enrollment Form",
      np: "राष्ट्रिय परिचयपत्र पूर्व-दर्ता (Pre-Enrollment) फारम",
    },
    name: { en: "National ID", np: "राष्ट्रिय परिचयपत्र" },
    helpline: "1147",
    office: {
      en: "Department of National ID and Civil Registration",
      np: "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग",
    },
    short: {
      en: "Register your details and biometrics to receive a single national identity number and card. Official toll-free helpline: 1147.",
      np: "नागरिकको विवरण र बायोमेट्रिक दर्ता गरी एकल परिचय नम्बर लिने सेवा। विभागको आधिकारिक टोल फ्री नम्बर: ११४७।",
    },
    keywords: [
      "national id",
      "nid",
      "1147",
      "११४७",
      "toll free 1147",
      "toll free",
      "helpline 1147",
      "donidcr helpline",
      "टोल फ्री ११४७",
      "टोल फ्री",
      "हेल्पलाइन",
      "nid help",
      "nid status",
      "nid card rejection",
      "card rejection form",
      "not approved",
      "terminated",
      "card kasari liney",
      "card line prakriya",
      "card collection",
      "card not printed",
      "enid download",
      "enid password",
      "sms 30001",
      "anusuchi 8",
      "schedule 8",
      "id card",
      "परिचयपत्र",
      "राष्ट्रिय परिचय पत्र",
      "राष्ट्रिय परिचयपत्र",
      "कार्ड हरायो",
      "कार्ड बिग्रियो",
      "कार्ड नष्ट भयो",
      "प्रतिलिपि कार्ड",
      "कार्ड परिवर्तन फाराम",
      "कार्ड कसरी लिने",
      "card replacement",
      "lost national id",
    ],
    documents: {
      en: [
        "Original Nepali citizenship certificate",
        "Migration certificate (if migrated from district of citizenship)",
        "Marriage certificate (if updating marital status or spouse name)",
        "Academic certificate or passport (if citizenship shows year only without full DOB)",
      ],
      np: [
        "सक्कल नेपाली नागरिकताको प्रमाणपत्र",
        "बसाइँसराइ दर्ता प्रमाणपत्र (नागरिकता जारी जिल्ला भन्दा बाहिर बसाइँसराइ गरेको भए)",
        "विवाह दर्ता प्रमाणपत्र (विवाहित र नागरिकतामा पति/पत्नीको नाम नखुलेको भए)",
        "शैक्षिक प्रमाणपत्र वा राहदानी (नागरिकतामा जन्ममिति पूरा नखुलेको भए)",
      ],
    },
    steps: {
      en: [
        {
          title: "Fill in the online form",
          text: "Enter your personal details on the department's website.",
        },
        {
          title: "Prepare your documents",
          text: "Keep the originals and copies of the documents above with you.",
        },
        {
          title: "Visit the registration centre",
          text: "Give your photo and fingerprints at the assigned ward office or registration centre.",
        },
        {
          title: "Receive your ID number",
          text: "After processing you receive your national ID number and card.",
        },
      ],
      np: [
        {
          title: "अनलाइन फारम भर्नुहोस्",
          text: "विभागको वेबसाइटमा गएर आफ्नो व्यक्तिगत विवरण भर्नुहोस्।",
        },
        {
          title: "कागजात तयार गर्नुहोस्",
          text: "माथिका कागजातको सक्कल र प्रतिलिपि साथमा राख्नुहोस्।",
        },
        {
          title: "दर्ता केन्द्रमा जानुहोस्",
          text: "तोकिएको वडा कार्यालय वा दर्ता केन्द्रमा फोटो र औंठाछाप दिनुहोस्।",
        },
        {
          title: "परिचय नम्बर प्राप्त गर्नुहोस्",
          text: "प्रक्रिया सकिएपछि राष्ट्रिय परिचय नम्बर र कार्ड पाइन्छ।",
        },
      ],
    },
    // पछि छुट्टै पृष्ठ/लिङ्क थप्न प्रत्येक category मा href: "/services/national-id/<slug>" राख्नुहोस्।
    categories: [
      {
        slug: "naya-darta",
        icon: "user-plus",
        href: "/services/national-id/naya-darta",
        title: {
          en: "New Registration",
          np: "नयाँ दर्ता",
        },
        summary: {
          en: "Apply for your first National ID, submit online pre-enrollment, and complete biometric registration.",
          np: "पहिलो पटक राष्ट्रिय परिचयपत्रका लागि अनलाइन पूर्व-दर्ता र बायोमेट्रिक विवरण बुझाउने प्रक्रिया।",
        },
      },
      {
        slug: "awastha-jach",
        icon: "search-check",
        href: "/services/national-id/awastha-jach",
        title: {
          en: "Check National ID Status",
          np: "राष्ट्रिय परिचयपत्रको अवस्था जाँच गर्ने",
        },
        summary: {
          en: "Track whether your National ID application is approved, printed, or ready for collection.",
          np: "तपाईंको परिचयपत्र आवेदन स्वीकृत भयो वा कार्ड छापियो कि छापिएन भनी जाँच गर्ने प्रक्रिया।",
        },
      },
      {
        slug: "card-line-prakriya",
        icon: "credit-card",
        href: "/services/national-id/card-line-prakriya",
        title: {
          en: "Card Collection Process",
          np: "राष्ट्रिय परिचयपत्रको कार्ड लिने प्रक्रिया",
        },
        summary: {
          en: "Find out where to collect your printed National ID card and what documents to carry with you.",
          np: "छापिएर आएको परिचयपत्र कार्ड कुन कार्यालयबाट र कुन कागजात देखाएर लिने भन्ने प्रक्रिया।",
        },
      },
      {
        slug: "card-na-chhapiyema",
        icon: "clock",
        href: "/services/national-id/card-na-chhapiyema",
        title: {
          en: "If Card Is Not Printed",
          np: "राष्ट्रिय परिचयपत्रको कार्ड नछापिएमा",
        },
        summary: {
          en: "Steps to follow and where to inquire if your National ID card printing is delayed or pending.",
          np: "लामो समयसम्म कार्ड नछापिएमा वा प्रक्रिया अड्किएमा कहाँ सम्पर्क गर्ने र के गर्ने भन्ने जानकारी।",
        },
      },
      {
        slug: "chhapinu-aghi-ferbadal",
        icon: "file-pen",
        href: "/services/national-id/chhapinu-aghi-ferbadal",
        title: {
          en: "Update Details Before Printing",
          np: "कार्ड नछापिँदै विवरण फेरबदल गर्नु परेमा",
        },
        summary: {
          en: "How to correct or update personal details such as name, date of birth, or address before card printing.",
          np: "कार्ड छापिनुअघि नै नाम, जन्म मिति, ठेगाना वा अन्य विवरण सच्याउन अपनाइने प्रक्रिया।",
        },
      },
      {
        slug: "card-aayapachhi-ferbadal",
        icon: "refresh",
        href: "/services/national-id/card-aayapachhi-ferbadal",
        title: {
          en: "Update Details After Receiving Card",
          np: "कार्ड आइसकेपछि विवरण फेरबदल गर्नु परेमा",
        },
        summary: {
          en: "How to amend details or request a replacement card after receiving your physical National ID card.",
          np: "भौतिक कार्ड हातमा आइसकेपछि विवरण सच्याउन वा नयाँ कार्ड निकाल्न आवश्यक प्रक्रिया।",
        },
      },
      {
        slug: "card-pratilipi",
        icon: "shield-alert",
        href: "/services/national-id/card-pratilipi",
        title: {
          en: "Lost, Damaged, Destroyed or Unusable Card",
          np: "कार्ड हरायो, बिग्रियो, नष्ट भयो वा प्रयोग गर्न नमिल्ने भएमा",
        },
        summary: {
          en: "Same replacement process (NPR 500 fee & A4 form) if your card is lost, damaged, destroyed, unusable, or needs details fixed.",
          np: "कार्ड हरायो, बिग्रियो, नष्ट भयो, विवरण सच्याउनु छ वा प्रयोग गर्न नमिल्ने भयो भने रु. ५०० दस्तुर र प्रतिलिपि फारामबाट नयाँ कार्ड लिने प्रक्रिया।",
        },
      },
    ],
    quickGuides: [
      {
        href: "/services/national-id/naya-darta/required-documents",
        badge: { en: "Required Documents", np: "आवश्यक कागजात" },
        title: {
          en: "Required Documents for New National ID Registration",
          np: "नयाँ राष्ट्रिय परिचयपत्र बनाउन आवश्यक कागजात (पूरा सूची)",
        },
        desc: {
          en: "Mandatory citizenship rules & conditional documents (migration, marriage certificate, DOB proof) for both online & offline applications.",
          np: "अनलाइन र अफलाइन दुवै दर्ताका लागि अनिवार्य नागरिकता तथा बसाइँसराइ, विवाह दर्ता र जन्ममिति सम्बन्धी सम्पूर्ण कागजात।",
        },
      },
      {
        href: "/services/national-id/naya-darta",
        badge: { en: "Online & Offline Forms", np: "अनलाइन र अफलाइन फाराम" },
        title: {
          en: "New Registration — 9-Step Pre-Enrollment Guide & Digital Form",
          np: "नयाँ दर्ता — Pre-Enrollment गाइड र डिजिटल अफलाइन निवेदन फाराम",
        },
        desc: {
          en: "Step-by-step online form walkthrough plus printable digital offline NID application form.",
          np: "चरणबद्ध अनलाइन फाराम भर्ने तरिका तथा प्रिन्ट गर्न मिल्ने डिजिटल अफलाइन फाराम।",
        },
      },
      {
        href: "/services/national-id/download-enid",
        icon: "download",
        badge: { en: "Download eNID", np: "eNID डाउनलोड" },
        title: {
          en: "Download eNID (Digital National ID Card)",
          np: "Download eNID — डिजिटल परिचयपत्र कार्ड डाउनलोड",
        },
        desc: {
          en: "Requirements, 6-digit SMS OTP verification steps, and PDF password formula from the official manual.",
          np: "आवश्यक विवरण, ६ अंकको मोबाइल OTP प्रमाणीकरण प्रक्रिया र PDF पासवर्ड खोल्ने तरिका।",
        },
      },
    ],
  },
  {
    slug: "driving-licence",
    emoji: "🚗",
    accent: "#173b63",
    image: "/images/services/driving-licence.png",
    imageFit: "contain",
    site: "https://dotm.gov.np",
    formUrl: "https://dotm.gov.np",
    formName: {
      en: "Online Driving Licence Application (EDLVRS)",
      np: "सवारी चालक अनुमतिपत्र अनलाइन आवेदन फारम",
    },
    name: { en: "Driving Licence", np: "सवारी चालक अनुमतिपत्र" },
    office: {
      en: "Department of Transport Management",
      np: "यातायात व्यवस्था विभाग",
    },
    short: {
      en: "Apply for, take the exams for and renew the licence needed to drive a motorcycle, car or other vehicle.",
      np: "मोटरसाइकल, कार वा अन्य सवारी चलाउन चाहिने लाइसेन्स बनाउने र नवीकरण गर्ने सेवा।",
    },
    keywords: [
      "driving licence",
      "driving license",
      "license",
      "licence",
      "लाइसेन्स",
      "ड्राइभिङ",
      "चालक अनुमतिपत्र",
    ],
    documents: {
      en: [
        "Nepali citizenship certificate (original and copy)",
        "Passport-size photo",
        "Proof of blood group",
        "Medical check-up proof (if requested)",
        "For renewal: your old licence",
      ],
      np: [
        "नेपाली नागरिकताको प्रमाणपत्र (सक्कल र प्रतिलिपि)",
        "पासपोर्ट साइजको फोटो",
        "रक्त समूह खुलेको प्रमाण",
        "स्वास्थ्य परीक्षणको प्रमाण (माग भएमा)",
        "नवीकरणका लागि: पुरानो लाइसेन्स",
      ],
    },
    steps: {
      en: [
        {
          title: "Apply online",
          text: "Fill in your details and submit the application on the department's system.",
        },
        {
          title: "Pay the fee",
          text: "Pay the prescribed fee and keep the receipt safe.",
        },
        {
          title: "Take the written and trial exams",
          text: "Attend the exams on the date and at the office assigned to you.",
        },
        {
          title: "Collect your licence",
          text: "If you pass, the licence is printed and distributed.",
        },
      ],
      np: [
        {
          title: "अनलाइन आवेदन दिनुहोस्",
          text: "यातायात व्यवस्था विभागको प्रणालीमा विवरण भरेर आवेदन दिनुहोस्।",
        },
        {
          title: "शुल्क बुझाउनुहोस्",
          text: "तोकिएको शुल्क बुझाई रसिद सुरक्षित राख्नुहोस्।",
        },
        {
          title: "लिखित र ट्रायल परीक्षा दिनुहोस्",
          text: "तोकिएको मितिमा तोकिएको कार्यालयमा परीक्षा दिनुहोस्।",
        },
        {
          title: "लाइसेन्स बुझ्नुहोस्",
          text: "उत्तीर्ण भएपछि लाइसेन्स छापिएर वितरण हुन्छ।",
        },
      ],
    },
  },
  {
    slug: "pan-card",
    emoji: "🧾",
    accent: "#d97706",
    image: "/images/services/pan-card.png",
    imageFit: "cover",
    site: "https://ird.gov.np",
    formUrl: "https://taxpayerportal.ird.gov.np",
    formName: {
      en: "Taxpayer Portal PAN Registration Form",
      np: "करदाता पोर्टल प्यान (PAN) दर्ता फारम",
    },
    name: { en: "PAN Card", np: "स्थायी लेखा नम्बर (प्यान)" },
    office: { en: "Inland Revenue Department", np: "आन्तरिक राजस्व विभाग" },
    short: {
      en: "Register for a Permanent Account Number (PAN) used for paying tax and doing business.",
      np: "कर तिर्ने र कारोबार गर्न चाहिने स्थायी लेखा नम्बर लिने सेवा।",
    },
    keywords: [
      "pan",
      "pan card",
      "pan number",
      "tax",
      "प्यान",
      "स्थायी लेखा नम्बर",
      "कर",
    ],
    documents: {
      en: [
        "Nepali citizenship certificate or passport",
        "Passport-size photo",
        "Proof of residential or business address",
        "For a business: business registration certificate",
      ],
      np: [
        "नेपाली नागरिकताको प्रमाणपत्र वा राहदानी",
        "पासपोर्ट साइजको फोटो",
        "बसोबास वा व्यवसायको ठेगाना खुल्ने कागज",
        "व्यवसायका लागि: व्यवसाय दर्ता प्रमाणपत्र",
      ],
    },
    steps: {
      en: [
        {
          title: "Apply on the taxpayer portal",
          text: "Fill in your or your business details in the online form.",
        },
        {
          title: "Upload your documents",
          text: "Attach scanned copies of the requested documents.",
        },
        {
          title: "Verify at the tax office",
          text: "If asked, visit the nearest tax office to confirm your details.",
        },
        {
          title: "Collect your PAN certificate",
          text: "Once approved you receive your PAN and certificate.",
        },
      ],
      np: [
        {
          title: "करदाता पोर्टलमा आवेदन दिनुहोस्",
          text: "अनलाइन फारममा आफ्नो वा व्यवसायको विवरण भर्नुहोस्।",
        },
        {
          title: "कागजात अपलोड गर्नुहोस्",
          text: "माग भएका कागजातको स्क्यान प्रति जोड्नुहोस्।",
        },
        {
          title: "कर कार्यालयमा प्रमाणीकरण गर्नुहोस्",
          text: "आवश्यक परे नजिकको कर कार्यालयमा गई विवरण पुष्टि गर्नुहोस्।",
        },
        {
          title: "प्यान प्रमाणपत्र लिनुहोस्",
          text: "स्वीकृत भएपछि प्यान नम्बर र प्रमाणपत्र पाइन्छ।",
        },
      ],
    },
  },
  {
    slug: "police-report",
    emoji: "🛡️",
    accent: "#0e2a47",
    image: "/images/services/police-report.png",
    imageFit: "contain",
    site: "https://nepalpolice.gov.np",
    formUrl: "https://nepalpolice.gov.np",
    formName: {
      en: "Online Police Clearance Certificate Form",
      np: "अनलाइन प्रहरी चारित्रिक प्रमाणपत्र आवेदन फारम",
    },
    name: { en: "Police Report", np: "प्रहरी रिपोर्ट" },
    office: { en: "Nepal Police", np: "नेपाल प्रहरी" },
    short: {
      en: "Get a police clearance (character certificate) or a report related to a complaint.",
      np: "चारित्रिक प्रमाणपत्र (पुलिस क्लियरेन्स) वा उजुरी सम्बन्धी रिपोर्ट लिने सेवा।",
    },
    keywords: [
      "police report",
      "police clearance",
      "character certificate",
      "प्रहरी",
      "चारित्रिक",
      "क्लियरेन्स",
    ],
    documents: {
      en: [
        "Nepali citizenship certificate (original and copy)",
        "Passport (if the report is needed for travel abroad)",
        "Passport-size photo",
        "Application form and fee receipt",
      ],
      np: [
        "नेपाली नागरिकताको प्रमाणपत्र (सक्कल र प्रतिलिपि)",
        "राहदानी (विदेश जानका लागि भए)",
        "पासपोर्ट साइजको फोटो",
        "आवेदन फारम र शुल्कको रसिद",
      ],
    },
    steps: {
      en: [
        {
          title: "Fill in the application form",
          text: "Enter your details in the Nepal Police system.",
        },
        {
          title: "Pay the fee",
          text: "Pay the prescribed fee and keep the receipt.",
        },
        {
          title: "Submit your documents",
          text: "Show your documents at the assigned office.",
        },
        {
          title: "Receive the report",
          text: "Collect your report or certificate once it is ready.",
        },
      ],
      np: [
        {
          title: "आवेदन फारम भर्नुहोस्",
          text: "नेपाल प्रहरीको प्रणालीमा आफ्नो विवरण भर्नुहोस्।",
        },
        {
          title: "शुल्क बुझाउनुहोस्",
          text: "तोकिएको शुल्क तिरी रसिद राख्नुहोस्।",
        },
        {
          title: "कागजात बुझाउनुहोस्",
          text: "तोकिएको कार्यालयमा कागजात देखाउनुहोस्।",
        },
        {
          title: "रिपोर्ट प्राप्त गर्नुहोस्",
          text: "प्रक्रिया पुगेपछि रिपोर्ट वा प्रमाणपत्र लिनुहोस्।",
        },
      ],
    },
  },
];

// धेरै खोजिएका सेवाको क्रम (अहिले static; पछि analytics बाट जोड्न सकिन्छ)
export const popularSlugs = ["national-id", "driving-licence", "pan-card", "police-report"];

// भाषा अनुसार flat object
export function localize(s, lang) {
  const other = lang === "np" ? "en" : "np";
  return {
    slug: s.slug,
    emoji: s.emoji,
    accent: s.accent,
    image: s.image,
    imageFit: s.imageFit || "cover",
    site: s.site,
    formUrl: s.formUrl,
    formName: s.formName ? s.formName[lang] : "",
    name: s.name[lang],
    altName: s.name[other],
    office: s.office[lang],
    short: s.short[lang],
    documents: s.documents[lang],
    steps: s.steps[lang],
    categories: (s.categories || []).map((c) => ({
      slug: c.slug,
      icon: c.icon,
      href: c.href,
      title: c.title[lang],
      summary: c.summary[lang],
    })),
    quickGuides: (s.quickGuides || []).map((g) => ({
      href: g.href,
      badge: g.badge[lang],
      title: g.title[lang],
      desc: g.desc[lang],
    })),
    keywords: [...s.keywords, s.name.en, s.name.np, s.office[lang], s.office[other]],
  };
}

export const getServices = (lang) => services.map((s) => localize(s, lang));
export const getService = (slug, lang) => {
  const s = services.find((x) => x.slug === slug);
  return s ? localize(s, lang) : null;
};
