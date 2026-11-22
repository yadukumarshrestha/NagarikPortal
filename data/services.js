// नयाँ सेवा थप्न यहाँ एउटा object थप्नुहोस् — card, detail page, sitemap सबै आफैं बन्छ।
// तस्बिर: public/images/services/<slug>.jpg (नभए emoji fallback देखिन्छ)।

export const services = [
  {
    slug: "national-id",
    emoji: "🪪",
    accent: "#c8283c",
    image: "/images/services/national-id.jpg",
    site: "https://donidcr.gov.np",
    formUrl: "https://donidcr.gov.np",
    name: { en: "National ID", np: "राष्ट्रिय परिचयपत्र" },
    office: { en: "Department of National ID and Civil Registration", np: "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग" },
    short: {
      en: "Register your details and biometrics to receive a single national identity number and card.",
      np: "नागरिकको विवरण र बायोमेट्रिक दर्ता गरी एकल परिचय नम्बर लिने सेवा।",
    },
    keywords: ["national id", "nid", "id card", "परिचयपत्र", "राष्ट्रिय परिचय पत्र"],
    documents: {
      en: [
        "Nepali citizenship certificate (original and copy)",
        "For minors: birth registration certificate",
        "For minors: citizenship of a parent",
        "Proof of any change in name or address (for example, a marriage registration)",
      ],
      np: [
        "नेपाली नागरिकताको प्रमाणपत्र (सक्कल र प्रतिलिपि)",
        "नाबालकका लागि: जन्म दर्ताको प्रमाणपत्र",
        "नाबालकका लागि: आमा/बुबाको नागरिकता",
        "नाम वा ठेगाना फेरिएको भए सम्बन्धित प्रमाण (जस्तै: विवाह दर्ता)",
      ],
    },
    steps: {
      en: [
        { title: "Fill in the online form", text: "Enter your personal details on the department's website." },
        { title: "Prepare your documents", text: "Keep the originals and copies of the documents above with you." },
        { title: "Visit the registration centre", text: "Give your photo and fingerprints at the assigned ward office or registration centre." },
        { title: "Receive your ID number", text: "After processing you receive your national ID number and card." },
      ],
      np: [
        { title: "अनलाइन फारम भर्नुहोस्", text: "विभागको वेबसाइटमा गएर आफ्नो व्यक्तिगत विवरण भर्नुहोस्।" },
        { title: "कागजात तयार गर्नुहोस्", text: "माथिका कागजातको सक्कल र प्रतिलिपि साथमा राख्नुहोस्।" },
        { title: "दर्ता केन्द्रमा जानुहोस्", text: "तोकिएको वडा कार्यालय वा दर्ता केन्द्रमा फोटो र औंठाछाप दिनुहोस्।" },
        { title: "परिचय नम्बर प्राप्त गर्नुहोस्", text: "प्रक्रिया सकिएपछि राष्ट्रिय परिचय नम्बर र कार्ड पाइन्छ।" },
      ],
    },
  },
  {
    slug: "driving-licence",
    emoji: "🚗",
    accent: "#173b63",
    image: "/images/services/driving-licence.png",
    site: "https://dotm.gov.np",
    formUrl: "https://dotm.gov.np",
    name: { en: "Driving Licence", np: "सवारी चालक अनुमतिपत्र" },
    office: { en: "Department of Transport Management", np: "यातायात व्यवस्था विभाग" },
    short: {
      en: "Apply for, take the exams for and renew the licence needed to drive a motorcycle, car or other vehicle.",
      np: "मोटरसाइकल, कार वा अन्य सवारी चलाउन चाहिने लाइसेन्स बनाउने र नवीकरण गर्ने सेवा।",
    },
    keywords: ["driving licence", "driving license", "license", "licence", "लाइसेन्स", "ड्राइभिङ", "चालक अनुमतिपत्र"],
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
        { title: "Apply online", text: "Fill in your details and submit the application on the department's system." },
        { title: "Pay the fee", text: "Pay the prescribed fee and keep the receipt safe." },
        { title: "Take the written and trial exams", text: "Attend the exams on the date and at the office assigned to you." },
        { title: "Collect your licence", text: "If you pass, the licence is printed and distributed." },
      ],
      np: [
        { title: "अनलाइन आवेदन दिनुहोस्", text: "यातायात व्यवस्था विभागको प्रणालीमा विवरण भरेर आवेदन दिनुहोस्।" },
        { title: "शुल्क बुझाउनुहोस्", text: "तोकिएको शुल्क बुझाई रसिद सुरक्षित राख्नुहोस्।" },
        { title: "लिखित र ट्रायल परीक्षा दिनुहोस्", text: "तोकिएको मितिमा तोकिएको कार्यालयमा परीक्षा दिनुहोस्।" },
        { title: "लाइसेन्स बुझ्नुहोस्", text: "उत्तीर्ण भएपछि लाइसेन्स छापिएर वितरण हुन्छ।" },
      ],
    },
  },
  {
    slug: "pan-card",
    emoji: "🧾",
    accent: "#f4b63f",
    image: "/images/services/pan-card.png",
    site: "https://ird.gov.np",
    formUrl: "https://taxpayerportal.ird.gov.np",
    name: { en: "PAN Card", np: "स्थायी लेखा नम्बर (प्यान)" },
    office: { en: "Inland Revenue Department", np: "आन्तरिक राजस्व विभाग" },
    short: {
      en: "Register for a Permanent Account Number (PAN) used for paying tax and doing business.",
      np: "कर तिर्ने र कारोबार गर्न चाहिने स्थायी लेखा नम्बर लिने सेवा।",
    },
    keywords: ["pan", "pan card", "pan number", "tax", "प्यान", "स्थायी लेखा नम्बर", "कर"],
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
        { title: "Apply on the taxpayer portal", text: "Fill in your or your business details in the online form." },
        { title: "Upload your documents", text: "Attach scanned copies of the requested documents." },
        { title: "Verify at the tax office", text: "If asked, visit the nearest tax office to confirm your details." },
        { title: "Collect your PAN certificate", text: "Once approved you receive your PAN and certificate." },
      ],
      np: [
        { title: "करदाता पोर्टलमा आवेदन दिनुहोस्", text: "अनलाइन फारममा आफ्नो वा व्यवसायको विवरण भर्नुहोस्।" },
        { title: "कागजात अपलोड गर्नुहोस्", text: "माग भएका कागजातको स्क्यान प्रति जोड्नुहोस्।" },
        { title: "कर कार्यालयमा प्रमाणीकरण गर्नुहोस्", text: "आवश्यक परे नजिकको कर कार्यालयमा गई विवरण पुष्टि गर्नुहोस्।" },
        { title: "प्यान प्रमाणपत्र लिनुहोस्", text: "स्वीकृत भएपछि प्यान नम्बर र प्रमाणपत्र पाइन्छ।" },
      ],
    },
  },
  {
    slug: "police-report",
    emoji: "🛡️",
    accent: "#0e2a47",
    image: "/images/services/police-report.png",
    site: "https://nepalpolice.gov.np",
    formUrl: "https://nepalpolice.gov.np",
    name: { en: "Police Report", np: "प्रहरी रिपोर्ट" },
    office: { en: "Nepal Police", np: "नेपाल प्रहरी" },
    short: {
      en: "Get a police clearance (character certificate) or a report related to a complaint.",
      np: "चारित्रिक प्रमाणपत्र (पुलिस क्लियरेन्स) वा उजुरी सम्बन्धी रिपोर्ट लिने सेवा।",
    },
    keywords: ["police report", "police clearance", "character certificate", "प्रहरी", "चारित्रिक", "क्लियरेन्स"],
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
        { title: "Fill in the application form", text: "Enter your details in the Nepal Police system." },
        { title: "Pay the fee", text: "Pay the prescribed fee and keep the receipt." },
        { title: "Submit your documents", text: "Show your documents at the assigned office." },
        { title: "Receive the report", text: "Collect your report or certificate once it is ready." },
      ],
      np: [
        { title: "आवेदन फारम भर्नुहोस्", text: "नेपाल प्रहरीको प्रणालीमा आफ्नो विवरण भर्नुहोस्।" },
        { title: "शुल्क बुझाउनुहोस्", text: "तोकिएको शुल्क तिरी रसिद राख्नुहोस्।" },
        { title: "कागजात बुझाउनुहोस्", text: "तोकिएको कार्यालयमा कागजात देखाउनुहोस्।" },
        { title: "रिपोर्ट प्राप्त गर्नुहोस्", text: "प्रक्रिया पुगेपछि रिपोर्ट वा प्रमाणपत्र लिनुहोस्।" },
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
    site: s.site,
    formUrl: s.formUrl,
    name: s.name[lang],
    altName: s.name[other],
    office: s.office[lang],
    short: s.short[lang],
    documents: s.documents[lang],
    steps: s.steps[lang],
    keywords: [...s.keywords, s.name.en, s.name.np],
  };
}

export const getServices = (lang) => services.map((s) => localize(s, lang));
export const getService = (slug, lang) => {
  const s = services.find((x) => x.slug === slug);
  return s ? localize(s, lang) : null;
};
