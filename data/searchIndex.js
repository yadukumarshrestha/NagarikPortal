// सम्पूर्ण साइटका सेवा, उप-पृष्ठ, फाराम र उपकरणहरूको एकीकृत Search Index र Tags (English + नेपाली + Romanized)

export const GLOBAL_SEO_TAGS = {
  en: [
    "NagarikPortal",
    "Nagarik Portal Nepal",
    "Nepal government services",
    "Nepal government service guide",
    "Nepal citizen service guides",
    "government office procedures Nepal",
    "Nepal official government portal directory",
    "government forms Nepal",
    "printable A4 forms Nepal",
    "required documents for government services Nepal",
    "online government service guides Nepal",
    "Nepal public service information",
  ],
  np: [
    "NagarikPortal",
    "नागरिक पोर्टल",
    "नेपाल सरकारी सेवा जानकारी",
    "नेपालका सरकारी सेवा प्रक्रिया",
    "सरकारी कार्यालयको काम गर्ने तरिका",
    "सरकारी सेवाका आवश्यक कागजात",
    "नेपाल सरकारका अनलाइन पोर्टल",
    "सरकारी फाराम डाउनलोड नेपाल",
    "प्रिन्ट गर्न मिल्ने A4 फाराम",
    "नागरिक सेवा मार्गदर्शन",
    "सरकारी सेवा गाइड",
  ],
};

const TOPICS = [
  {
    id: "nid-hub",
    href: "/services/national-id",
    emoji: "🪪",
    badge: { en: "Main Service Hub", np: "मुख्य सेवा" },
    title: {
      en: "National ID Card (Rastriya Parichayapatra) — Complete Guide & Help",
      np: "राष्ट्रिय परिचयपत्र (NID) — सम्पूर्ण सेवा, सहयोग र गाइड",
    },
    desc: {
      en: "All 7 National ID services: new registration, status check, card collection, not printed/rejected help, updates, lost card replacement & eNID.",
      np: "नयाँ दर्ता, अवस्था जाँच, कार्ड लिने प्रक्रिया, कार्ड नछापिएमा/अस्वीकृत भएमा समाधान, विवरण अद्यावधिक, प्रतिलिपि र eNID डाउनलोड।",
    },
    tags: [
      "nid",
      "nid help",
      "nid healp",
      "1147",
      "११४७",
      "toll free",
      "toll free 1147",
      "tollfree",
      "helpline",
      "nid helpline",
      "donidcr helpline",
      "टोल फ्री",
      "टोल फ्री नम्बर ११४७",
      "हेल्पलाइन",
      "national id",
      "national id help",
      "national id nepal",
      "rastriya parichayapatra",
      "rastriya parichaya patra",
      "donidcr",
      "nin",
      "id card",
      "परिचयपत्र",
      "राष्ट्रिय परिचयपत्र",
      "राष्ट्रिय परिचय पत्र",
      "nid support",
      "nid guide",
      "nid all services",
      "nid samasya",
    ],
  },
  {
    id: "nid-card-rejection",
    href: "/services/national-id/card-na-chhapiyema",
    emoji: "⏳",
    badge: { en: "Not Printed & Rejection Form", np: "नछापिएमा / परिवर्तन फाराम" },
    title: {
      en: "If National ID Card Is Not Printed & Card Rejection Form (A4 PDF)",
      np: "राष्ट्रिय परिचयपत्र कार्ड नछापिएमा (Not Approved / Terminated) र A4 परिवर्तन फाराम",
    },
    desc: {
      en: "Fix Not Approved, Terminated, Plan for Production, or mobile camp delays; view required original documents & print the A4 Card Rejection Form.",
      np: "घुम्ती टोली वा कार्यालयबाट कार्ड नछापिएमा, Not Approved वा Terminated देखिएमा चाहिने सक्कल कागजात र प्रिन्ट गर्न मिल्ने A4 कार्ड परिवर्तन फाराम।",
    },
    tags: [
      "nid",
      "nid card rejection",
      "card rejection",
      "card rejection form",
      "rejection form",
      "not approved",
      "terminated",
      "rejected",
      "nid rejected",
      "nid not printed",
      "card not printed",
      "plan for production",
      "receive at delivery location",
      "card chhapiena",
      "card nachhapima",
      "card na chhapiyema",
      "parivartan form",
      "परिवर्तन फाराम",
      "कार्ड नछापिएमा",
      "अस्वीकृत",
      "ghumti toli",
      "mobile team",
      "घुम्ती टोली",
      "wife name mistake",
      "correction rejected",
    ],
  },
  {
    id: "nid-card-collection",
    href: "/services/national-id/card-line-prakriya",
    emoji: "💳",
    badge: { en: "Card Collection", np: "कार्ड लिने प्रक्रिया" },
    title: {
      en: "National ID Card Collection Process — Where & How to Collect",
      np: "राष्ट्रिय परिचयपत्रको कार्ड कसरी लिने? (कार्यालय र आवश्यक कागजात)",
    },
    desc: {
      en: "Check card readiness, find pickup location (DAO vs Ilaka office), and use the interactive card collection document checklist.",
      np: "कार्ड तयार भए नभएको जाँच, जिल्ला वा इलाका प्रशासन कार्यालयबाट कार्ड लिने स्थान र आवश्यक कागजात चेकलिस्ट।",
    },
    tags: [
      "nid",
      "card kasari liney",
      "card kasari line",
      "nid card kasari liney",
      "card lina",
      "card line",
      "card line prakriya",
      "card collection",
      "collect national id",
      "pickup card",
      "dao",
      "ilaka office",
      "card lina k k chainxa",
      "checklist",
      "कार्ड लिने",
      "कार्ड कसरी लिने",
      "कार्ड कहाँबाट लिने",
      "जिल्ला प्रशासन कार्यालय",
      "इलाका प्रशासन कार्यालय",
      "receive card",
    ],
  },
  {
    id: "nid-status-check",
    href: "/services/national-id/awastha-jach",
    emoji: "🔎",
    badge: { en: "Status & SMS 30001", np: "अवस्था जाँच र SMS" },
    title: {
      en: "Check National ID Status Online, Find NIN via SMS 30001",
      np: "राष्ट्रिय परिचयपत्रको अवस्था जाँच (Status Check) र SMS 30001",
    },
    desc: {
      en: "Track application status on DONIDCR Citizen Portal with RSN/NIN, check NIN via SMS 'N <AppNo>' to 30001, or recover lost application numbers.",
      np: "DONIDCR पोर्टलबाट RSN वा NIN जाँच गर्ने, 30001 मा SMS पठाएर NIN पत्ता लगाउने र आवेदन नम्बर हराएमा खोज्ने तरिका।",
    },
    tags: [
      "nid",
      "nid status",
      "status check",
      "awastha jach",
      "nid status check",
      "30001",
      "sms 30001",
      "find nin",
      "nin check",
      "rsn",
      "request number",
      "application number",
      "card banyo ki nai",
      "card print vayo ki nai",
      "citizenportal",
      "अवस्था जाँच",
      "परिचयपत्र नम्बर",
      "एसएमएस",
      "स्टाटस",
    ],
  },
  {
    id: "nid-download-enid",
    href: "/services/national-id/download-enid",
    emoji: "📲",
    badge: { en: "eNID & PDF Password", np: "eNID डाउनलोड" },
    title: {
      en: "Download eNID Card Online (OTP Manual & PDF Password Calculator)",
      np: "Download eNID — डिजिटल राष्ट्रिय परिचयपत्र डाउनलोड र PDF पासवर्ड",
    },
    desc: {
      en: "Step-by-step official OTP download walkthrough plus live PDF password generator (<FIRST4UPPER><BSYEAR>).",
      np: "आधिकारिक OTP म्यानुअल अनुसार ६ अंकको SMS OTP बाट eNID डाउनलोड गर्ने तरिका र PDF पासवर्ड पत्ता लगाउने उपकरण।",
    },
    tags: [
      "nid",
      "enid",
      "e-nid",
      "download enid",
      "enid download",
      "digital nid",
      "digital card",
      "enid password",
      "pdf password",
      "otp",
      "6 digit otp",
      "manual",
      "डिजिटल परिचयपत्र",
      "पासवर्ड",
      "ओटिपी",
      "ईएनआइडी",
    ],
  },
  {
    id: "nid-new-registration",
    href: "/services/national-id/naya-darta",
    emoji: "📝",
    badge: { en: "New Registration & Offline Form", np: "नयाँ दर्ता र फाराम" },
    title: {
      en: "National ID New Registration — 9-Step Online Guide & Offline A4 Form",
      np: "राष्ट्रिय परिचयपत्र नयाँ दर्ता — अनलाइन Pre-Enrollment र अफलाइन A4 फाराम",
    },
    desc: {
      en: "Book pre-enrollment online on Citizen Portal or fill our Romanized-to-Nepali 2-page A4 offline NID application PDF.",
      np: "अनलाइन Pre-Enrollment भर्ने ९ चरण र रोमन अंग्रेजीमा टाइप गरी प्रिन्ट गर्न मिल्ने २ पेजको A4 अफलाइन निवेदन फाराम।",
    },
    tags: [
      "nid",
      "new registration",
      "naya darta",
      "nid apply",
      "pre enrollment",
      "pre-enrollment",
      "online form",
      "offline form",
      "enrollment form",
      "biometric",
      "appointment",
      "नयाँ दर्ता",
      "पूर्व दर्ता",
      "बायोमेट्रिक",
      "अफलाइन फाराम",
      "निःशुल्क फाराम",
    ],
  },
  {
    id: "nid-replacement-form",
    href: "/forms/nid-replacement-form",
    emoji: "🖨️",
    badge: { en: "Printable A4 Form · Rs. 500", np: "प्रिन्ट A4 फाराम · रु. ५००" },
    title: {
      en: "NID Replacement Form (Lost / Damaged / Post-Card Update A4 PDF)",
      np: "राष्ट्रिय परिचयपत्र प्रतिलिपि तथा विवरण परिवर्तन फाराम (A4 PDF)",
    },
    desc: {
      en: "Fill the official National ID Replacement Form in Romanized Nepali and print or download clean 1-page A4 PDF for lost, damaged, or post-card updates.",
      np: "कार्ड हराएमा, बिग्रिएमा वा कार्ड आएपछि विवरण सच्याउन रोमन नेपालीमा टाइप गरी सिधै प्रिन्ट गर्न मिल्ने A4 प्रतिलिपि दरखास्त फाराम।",
    },
    tags: [
      "nid replacement form",
      "national id replacement form",
      "nid card replacement form",
      "card replacement form",
      "replacement form",
      "nid pratilipi form",
      "pratilipi form",
      "lost nid form",
      "nid reprint form",
      "nid form",
      "प्रतिलिपि फाराम",
      "कार्ड प्रतिलिपि फाराम",
      "राष्ट्रिय परिचयपत्र प्रतिलिपि फाराम",
      "कार्ड हराएको फाराम",
    ],
  },
  {
    id: "nid-offline-form",
    href: "/forms/nid-offline-form",
    emoji: "🖨️",
    badge: { en: "Printable A4 Form · Free", np: "डिजिटल A4 फाराम" },
    title: {
      en: "NID Offline Registration Form (2-Page A4 Romanized Nepali PDF)",
      np: "राष्ट्रिय परिचयपत्र अफलाइन दर्ता निवेदन फाराम (२ पेज A4 PDF)",
    },
    desc: {
      en: "Fill the official 2-page NID registration form digitally in Romanized Nepali and print or download clean A4 PDF.",
      np: "रोमन अंग्रेजीमा टाइप गर्दा नेपाली बन्ने र सिधै २ पेजको A4 साइजमा प्रिन्ट/PDF डाउनलोड गर्न मिल्ने अफलाइन फाराम।",
    },
    tags: [
      "nid",
      "nid form",
      "nid offline form",
      "offline nid form",
      "nid registration form",
      "nid pdf form",
      "a4 form",
      "romanized nepali",
      "roman to nepali",
      "nid form download",
      "nid application form",
      "फाराम डाउनलोड",
      "निःशुल्क फाराम",
      "परिचयपत्र फाराम",
    ],
  },
  {
    id: "nid-card-rejection-form",
    href: "/forms/nid-card-rejection-form",
    emoji: "🖨️",
    badge: { en: "Printable A4 Form · Not Approved", np: "डिजिटल A4 फाराम · अस्वीकृत" },
    title: {
      en: "NID Card Rejection Form (Not Approved / Terminated A4 PDF)",
      np: "राष्ट्रिय परिचयपत्र कार्ड परिवर्तन (अस्वीकृत) फाराम (A4 PDF)",
    },
    desc: {
      en: "Fill and print the A4 National ID Card Change / Rejection Form to resolve Not Approved or Terminated status at DAO.",
      np: "Not Approved वा Terminated देखिएमा र विवरण नमिलेमा जिल्ला प्रशासन कार्यालयमा बुझाउने प्रिन्ट गर्न मिल्ने A4 कार्ड परिवर्तन फाराम।",
    },
    tags: [
      "nid card rejection form",
      "card rejection form",
      "nid rejection form",
      "not approved form",
      "terminated nid form",
      "card change form",
      "parivartan form",
      "कार्ड परिवर्तन फाराम",
      "अस्वीकृत फाराम",
    ],
  },
  {
    id: "nid-schedule-8-form",
    href: "/forms/nid-schedule-8-form",
    emoji: "🖨️",
    badge: { en: "Printable A4 Form · Schedule-8", np: "डिजिटल A4 फाराम · अनुसूची–८" },
    title: {
      en: "NID Schedule-8 (Anusuchi-8) Pre-Print Update Form (Rule 12(2) PDF)",
      np: "राष्ट्रिय परिचयपत्र अनुसूची–८ विवरण अद्यावधिक फाराम (नियम १२(२))",
    },
    desc: {
      en: "Fill and print the official Schedule-8 Rule 12(2) A4 PDF application to correct NID details before physical card printing.",
      np: "भौतिक कार्ड छापिनुअघि विवरण अद्यावधिक गर्न नियम १२(२) अनुसार बुझाउने रोमन नेपाली A4 अनुसूची–८ फाराम।",
    },
    tags: [
      "nid schedule 8 form",
      "schedule 8 form",
      "anusuchi 8 form",
      "nid update form before printing",
      "rule 12 2 form",
      "अनुसूची ८ फाराम",
      "विवरण अद्यावधिक फाराम",
    ],
  },
  {
    id: "all-forms",
    href: "/forms",
    emoji: "📑",
    badge: { en: "All Printable Forms", np: "सबै फारामहरू" },
    title: {
      en: "All Printable Government A4 Forms (Forms Hub)",
      np: "सबै प्रिन्ट गर्न मिल्ने सरकारी A4 फारामहरू (Forms)",
    },
    desc: {
      en: "Browse separate National ID (4 A4 forms) and Driving Licence (2 A4 forms) Romanized-Nepali PDF generators including NID Replacement, Offline Registration, Rejection, Schedule-8, Medical & Licence Renewal.",
      np: "राष्ट्रिय परिचयपत्र (४ फाराम) र सवारी चालक अनुमतिपत्र (२ फाराम) का अलग–अलग रोमन नेपाली A4 PDF फारामहरूको एकीकृत सूची।",
    },
    tags: [
      "forms",
      "all forms",
      "government forms nepal",
      "driving licence forms nepal",
      "nid forms nepal",
      "printable forms",
      "a4 pdf forms",
      "फाराम",
      "सबै फाराम",
      "सरकारी फाराम",
      "लाइसेन्स फाराम",
    ],
  },
  {
    id: "nid-required-docs",
    href: "/services/national-id/required-documents",
    emoji: "📂",
    badge: { en: "Document Checklist", np: "आवश्यक कागजात" },
    title: {
      en: "National ID Required Documents in Nepal (Checklist)",
      np: "नयाँ राष्ट्रिय परिचयपत्र बनाउन चाहिने कागजात (पूरा सूची)",
    },
    desc: {
      en: "Complete National ID documents checklist for Nepal: citizenship, marriage, migration and date-of-birth proofs, with an interactive pre-visit checklist.",
      np: "अनिवार्य नागरिकता तथा विवाह दर्ता, बसाइँसराइ, जन्म मिति प्रमाण लगायत सम्पूर्ण कागजात र चेकलिस्ट।",
    },
    tags: [
      "nid",
      "required documents",
      "nid documents",
      "documents",
      "kagajat",
      "kk chainxa",
      "ke ke chainchha",
      "citizenship",
      "marriage certificate",
      "bibaha darta",
      "migration certificate",
      "basaisarai",
      "birth date",
      "national id required documents",
      "national id documents nepal",
      "documents required for national id",
      "documents needed for national id registration",
      "national id registration documents nepal",
      "national id document checklist",
      "nid required documents nepal",
      "nid registration documents",
      "what documents are needed for national id",
      "आवश्यक कागजात",
      "राष्ट्रिय परिचयपत्रका लागि आवश्यक कागजात",
      "राष्ट्रिय परिचयपत्र बनाउन के के कागजात चाहिन्छ",
      "कागजात सूची",
      "नागरिकता",
      "विवाह दर्ता",
      "बसाइँसराइ",
    ],
  },
  {
    id: "nid-update-before-print",
    href: "/services/national-id/chhapinu-aghi-ferbadal",
    emoji: "✏️",
    badge: { en: "Before Printing · Schedule-8", np: "छापिनुअघि · अनुसूची–८" },
    title: {
      en: "Update NID Details Before Printing (Schedule-8 / अनुसूची–८ A4 Form)",
      np: "कार्ड नछापिँदै विवरण फेरबदल वा अद्यावधिक (अनुसूची–८ A4 फाराम)",
    },
    desc: {
      en: "Fix name, date of birth, or family details before card printing using original proof and the printable A4 Schedule-8 form.",
      np: "कार्ड छापिनुअघि नै नाम, जन्म मिति, ठेगाना वा अन्य विवरण सच्याउने प्रक्रिया र नियम १२(२) को डिजिटल A4 अनुसूची–८ फाराम।",
    },
    tags: [
      "nid",
      "update before printing",
      "before printing",
      "chhapinu aghi",
      "ferbadal",
      "anusuchi 8",
      "anusuchi-8",
      "schedule 8",
      "schedule-8",
      "rule 12",
      "bibaran sachyaune",
      "name correction",
      "dob correction",
      "edit nid",
      "विवरण सच्याउने",
      "फेरबदल",
      "अनुसूची ८",
      "नछापिँदै",
    ],
  },
  {
    id: "nid-update-after-card",
    href: "/services/national-id/card-aayapachhi-ferbadal",
    emoji: "💳",
    badge: { en: "After Card · NPR 500", np: "कार्ड आएपछि · रु. ५००" },
    title: {
      en: "Update Details After Receiving NID Card (NPR 500 Payment & A4 Form)",
      np: "कार्ड आइसकेपछि विवरण फेरबदल वा सच्याउने प्रक्रिया (रु. ५०० र A4 फाराम)",
    },
    desc: {
      en: "Pay the NPR 500 reprint fee via Online Payment Portal or bank voucher, attach supporting proofs, and print the A4 Replacement Form.",
      np: "भौतिक कार्ड आएपछि विवरण सच्याउन रु. ५०० अनलाइन वा बैंक भौचरबाट तिर्ने तरिका, आवश्यक कागजात र प्रिन्ट गर्न मिल्ने A4 फाराम।",
    },
    tags: [
      "nid",
      "update after card",
      "after receive card",
      "card aayapachhi",
      "500",
      "rs 500",
      "npr 500",
      "reprint payment",
      "online payment portal",
      "nid card reprint",
      "esewa",
      "khalti",
      "connectips",
      "bank voucher",
      "marriage update",
      "wife name",
      "कार्ड आएपछि",
      "रु ५००",
      "दस्तुर",
      "भौचर",
      "अद्यावधिक",
    ],
  },
  {
    id: "nid-lost-damaged",
    href: "/services/national-id/card-pratilipi",
    emoji: "🛡️",
    badge: { en: "Card Replacement", np: "प्रतिलिपि कार्ड" },
    title: {
      en: "Lost, Stolen, Damaged or Destroyed National ID Card Replacement",
      np: "कार्ड हरायो, बिग्रियो, नष्ट भयो वा प्रयोग गर्न नमिल्ने भएमा (प्रतिलिपि)",
    },
    desc: {
      en: "Step-by-step NPR 500 card replacement payment guide, office verification checklist, and printable A4 Card Replacement Form.",
      np: "कार्ड हराएको, चोरी भएको, बिग्रिएको वा नष्ट भएको अवस्थामा रु. ५०० दस्तुर तिरेर प्रतिलिपि कार्ड लिने पूरा प्रक्रिया र A4 फाराम।",
    },
    tags: [
      "nid",
      "lost card",
      "lost national id",
      "damaged card",
      "destroyed card",
      "stolen card",
      "unusable card",
      "card replacement",
      "pratilipi",
      "card harayo",
      "card bigriyo",
      "card nast vayo",
      "harayo",
      "bigriyo",
      "chori vayo",
      "500",
      "कार्ड हरायो",
      "कार्ड बिग्रियो",
      "कार्ड नष्ट भयो",
      "प्रतिलिपि",
      "प्रयोग गर्न नमिल्ने",
    ],
  },

  {
    id: "passport",
    href: "/services/passport",
    emoji: "🛂",
    badge: { en: "Department of Passports", np: "राहदानी विभाग" },
    title: {
      en: "Nepal e-Passport — Online Application, Documents, Fees & Renewal",
      np: "नेपाल e-Passport — अनलाइन आवेदन, आवश्यक कागजात, शुल्क र नवीकरण",
    },
    desc: {
      en: "Complete Nepali e-Passport guide: first issuance, renewal, lost or damaged replacement, data correction, NIN, documents, appointment and passport fees.",
      np: "पहिलो राहदानी, नवीकरण, हराएको वा बिग्रिएको राहदानी, विवरण सच्याउने, NIN, आवश्यक कागजात, Appointment र शुल्कसम्बन्धी सम्पूर्ण जानकारी।",
    },
    tags: [
      "passport", "e passport", "e-passport", "nepal passport", "passport nepal",
      "passport apply", "passport online apply", "passport pre enrollment", "passport appointment",
      "passport renewal", "passport lost", "passport stolen", "passport damaged",
      "passport replacement", "passport data correction", "passport fee", "34 pages", "66 pages",
      "राहदानी", "पासपोर्ट", "ई पासपोर्ट", "विद्युतीय राहदानी", "राहदानी कसरी बनाउने",
      "राहदानी अनलाइन फाराम", "राहदानी नवीकरण", "राहदानी हरायो", "राहदानी बिग्रियो",
      "राहदानी बनाउन के के चाहिन्छ", "राहदानी शुल्क कति", "राहदानी मिति कसरी लिने",
      "राहदानीको अवस्था", "passport kasari banaune", "passport form kasari bharne",
      "passport banauna k k chaincha", "passport renew nepal", "passport harayo ke garne",
    ],
  },

  {
    id: "passport-required-documents",
    href: "/services/passport/passport-required-document",
    emoji: "📋",
    badge: { en: "Passport Documents", np: "राहदानी कागजात" },
    title: {
      en: "Nepal Passport Required Documents — Complete Checklist for Adults, Minors & Renewal",
      np: "नेपाल राहदानी बनाउन आवश्यक कागजात — वयस्क, नाबालक र नवीकरणको पूरा सूची",
    },
    desc: {
      en: "Find the documents for Nepali e-Passport applications in Nepal or abroad, including citizenship, Minor ID, NIN, previous passport and conditional certificates.",
      np: "नेपालभित्र वा विदेशबाट राहदानी बनाउन चाहिने नागरिकता, नाबालक परिचयपत्र, NIN, पुरानो राहदानी र विशेष अवस्थामा चाहिने प्रमाणपत्रको सूची।",
    },
    tags: [
      "passport required documents", "passport documents nepal", "documents required for passport",
      "e passport required documents", "passport document checklist", "passport renewal documents",
      "passport documents for minor", "minor passport documents nepal", "passport documents abroad",
      "passport nin requirement", "passport application documents",
      "राहदानी बनाउन आवश्यक कागजात", "पासपोर्ट बनाउन के के चाहिन्छ", "राहदानी कागजात सूची",
      "पासपोर्ट कागजात", "नाबालक राहदानी कागजात", "राहदानी नवीकरण कागजात",
      "पासपोर्टको लागि नागरिकता", "पासपोर्टको लागि NIN", "passport banauna k k chaincha",
      "passport ko lagi k k chaincha", "passport documents list nepal",
    ],
  },

  {
    id: "driving-licence",
    href: "/services/driving-licence",
    emoji: "🚗",
    badge: { en: "Transport · DoTM", np: "यातायात · DoTM" },
    title: {
      en: "Driving Licence (New Application, Written, Trial & Renewal)",
      np: "सवारी चालक अनुमतिपत्र (ड्राइभिङ लाइसेन्स) आवेदन र नवीकरण",
    },
    desc: {
      en: "Required documents, blood group & medical rules, DoTM EDLVRS online application steps, written/trial exams, and smart card renewal.",
      np: "मोटरसाइकल, कार आदिको नयाँ लाइसेन्स आवेदन, आवश्यक कागजात, लिखित/ट्रायल परीक्षा र लाइसेन्स नवीकरण प्रक्रिया।",
    },
    tags: [
      "driving licence",
      "driving license",
      "licence",
      "license",
      "dotm",
      "edlvrs",
      "bike licence",
      "car licence",
      "trial exam",
      "renew licence",
      "लाइसेन्स",
      "सवारी चालक अनुमतिपत्र",
      "ड्राइभिङ",
      "ट्रायल",
    ],
  },
  {
    id: "dl-medical-form",
    href: "/forms/driving-licence-medical-form",
    emoji: "🩺",
    badge: { en: "Driving Licence Form · A4 PDF", np: "लाइसेन्स फाराम · A4 PDF" },
    title: {
      en: "Driving Licence Medical & Blood Group Form (A4 PDF)",
      np: "सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम (A4 PDF)",
    },
    desc: {
      en: "Fill and print the DoTM medical, eyesight, colour-blindness, and blood group fitness certificate in Romanized Nepali for new driving licences and renewals.",
      np: "नयाँ सवारी लाइसेन्स आवेदन र नवीकरणका लागि आँखा, रङ पहिचान र रक्त समूह प्रमाणित गर्न यातायात कार्यालयमा बुझाउने A4 फाराम।",
    },
    tags: [
      "driving licence medical form",
      "driving license medical form nepal",
      "blood group certificate form",
      "dotm medical form",
      "eye test form driving license",
      "सवारी चालक स्वास्थ्य परीक्षण फाराम",
      "लाइसेन्स मेडिकल फाराम",
      "रक्त समूह प्रमाणपत्र",
    ],
  },
  {
    id: "dl-application-form",
    href: "/forms/driving-licence-application-form",
    emoji: "🪪",
    badge: { en: "Driving Licence Form · A4 PDF", np: "लाइसेन्स फाराम · A4 PDF" },
    title: {
      en: "Driving Licence Renewal, Category Add & Replacement Form (A4 PDF)",
      np: "सवारी चालक अनुमतिपत्र नवीकरण / वर्ग थप / प्रतिलिपि दरखास्त फाराम (A4 PDF)",
    },
    desc: {
      en: "Printable 1-page DoTM application form for smart driving licence renewal, adding a vehicle category, or replacing a lost/damaged card.",
      np: "लाइसेन्स नवीकरण, सवारी वर्ग थप वा हराएको/बिग्रिएको प्रतिलिपि निकाल्न यातायात कार्यालयमा बुझाउने रोमन नेपाली A4 निवेदन फाराम।",
    },
    tags: [
      "driving licence renewal form",
      "driving license application form nepal",
      "driving licence category add form",
      "lost driving licence replacement form",
      "dotm application form pdf",
      "लाइसेन्स नवीकरण फाराम",
      "सवारी वर्ग थप फाराम",
      "लाइसेन्स प्रतिलिपि फाराम",
    ],
  },
  {
    id: "pan-card",
    href: "/services/pan-card",
    emoji: "🧾",
    badge: { en: "Tax · IRD", np: "कर · आन्तरिक राजस्व" },
    title: {
      en: "PAN Card (Personal & Business Permanent Account Number)",
      np: "स्थायी लेखा नम्बर (प्यान कार्ड) अनलाइन दर्ता प्रक्रिया",
    },
    desc: {
      en: "Apply for Personal or Business PAN on the IRD Taxpayer Portal, required citizenship/photo/address documents & verification steps.",
      np: "आन्तरिक राजस्व विभागको करदाता पोर्टलबाट व्यक्तिगत वा व्यावसायिक प्यान नम्बर लिन चाहिने कागजात र अनलाइन आवेदन प्रक्रिया।",
    },
    tags: [
      "pan",
      "pan card",
      "pan number",
      "personal pan",
      "business pan",
      "ird",
      "taxpayer portal",
      "tax",
      "प्यान",
      "प्यान कार्ड",
      "स्थायी लेखा नम्बर",
      "कर",
    ],
  },
  {
    id: "police-report",
    href: "/services/police-report",
    emoji: "🛡️",
    badge: { en: "Police Clearance", np: "नेपाल प्रहरी" },
    title: {
      en: "Police Report / Online Police Clearance Certificate (Nepal Police)",
      np: "प्रहरी रिपोर्ट / अनलाइन चारित्रिक प्रमाणपत्र (Police Clearance)",
    },
    desc: {
      en: "Documents (citizenship, passport, photo), fee steps, and official Nepal Police online clearance certificate application guide.",
      np: "नेपाल तथा विदेश जान चाहिने अनलाइन पुलिस क्लियरेन्स (चारित्रिक प्रमाणपत्र) का लागि चाहिने कागजात र आवेदन प्रक्रिया।",
    },
    tags: [
      "police report",
      "police clearance",
      "character certificate",
      "pcc nepal",
      "nepal police",
      "abroad visa police report",
      "प्रहरी रिपोर्ट",
      "पुलिस क्लियरेन्स",
      "चारित्रिक प्रमाणपत्र",
    ],
  },
];

// Query-language aliases based on common Nepali, Roman Nepali and English search phrasing.
// These aliases power both the on-site search and page-level metadata without changing URLs.
const TOPIC_QUERY_ALIASES = {
  "nid-hub": [
    "rastriya parichaya patra", "rastriya parichayapatra", "rashtriya parichaya patra",
    "rastriya pahichan patra", "rashtriya pahichan patra", "national identity card nepal",
    "national id card nepal", "nepal nid card", "nid help in nepal", "nid information nepal",
    "nid service nepal", "national id department nepal", "DONIDCR Nepal services",
    "राष्ट्रिय परिचय पत्र", "राष्ट्रिय पहिचान पत्र", "राष्ट्रिय परिचयपत्र सेवा",
    "national id services nepal",
    "national identity services nepal",
    "DONIDCR citizen portal services",
    "national id nepal guide",
    "NID information and help Nepal",
    "national id card process Nepal",
    "राष्ट्रिय परिचयपत्रका सबै सेवा",
    "राष्ट्रिय परिचयपत्र सम्बन्धी जानकारी",
    "NID सेवा नेपाल"
  ],
  "nid-new-registration": [
    "nid kasari banaune", "nid banaune tarika", "rastriya parichaya patra kasari banaune",
    "national id online application nepal", "national id pre enrollment nepal",
    "nid form online nepal", "nid ko form kasari bharne", "nid banauna k k chaincha",
    "nid banauna k k chahincha", "nid registration appointment nepal",
    "nid biometric registration nepal", "national identity registration process",
    "पहिलो पटक राष्ट्रिय परिचयपत्र बनाउने", "राष्ट्रिय परिचयपत्र कसरी बनाउने",
    "राष्ट्रिय परिचयपत्रको अनलाइन फाराम", "राष्ट्रिय परिचयपत्र दर्ता प्रक्रिया",
    "new enrollment",
    "new enrollment Nepal",
    "new registration Nepal national ID",
    "how to apply for a new National ID in Nepal",
    "National ID first time registration",
    "National ID enrollment form Nepal",
    "NID biometric appointment Nepal",
    "online pre-enrollment National ID Nepal",
    "new NID application process",
    "राष्ट्रिय परिचयपत्र नयाँ दर्ता कसरी गर्ने",
    "पहिलो पटक NID बनाउने प्रक्रिया",
    "राष्ट्रिय परिचयपत्र नयाँ भर्ना",
    "नयाँ परिचयपत्र दर्ता"
  ],
  "nid-replacement-form": [
    "nid replacement form", "nid replacement form pdf", "national id card replacement form",
    "nid pratilipi form download", "lost nid card replacement form nepal",
    "nid reprint form nepal", "national id copy application form",
    "nid harayo form", "nid bigriyo form", "nid pratilipi darkhasta form",
    "राष्ट्रिय परिचयपत्र प्रतिलिपि फाराम", "प्रतिलिपि दरखास्त फाराम डाउनलोड",
    "NID replacement form A4 PDF download",
    "printable National ID card replacement application",
    "National ID lost card form Nepal",
    "NID duplicate card application form",
    "राष्ट्रिय परिचयपत्र हराएको प्रतिलिपि फाराम डाउनलोड",
    "कार्ड बिग्रिएको प्रतिलिपि दरखास्त"
  ],
  "nid-card-rejection-form": [
    "nid card rejection form", "nid card rejection form pdf", "nid not approved form",
    "nid terminated correction form", "nid card parivartan form", "nid card change form",
    "राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम",
    "National ID not approved correction form PDF",
    "NID terminated status change application",
    "National ID rejection appeal form Nepal",
    "राष्ट्रिय परिचयपत्र अस्वीकृत भएमा फाराम"
  ],
  "nid-schedule-8-form": [
    "nid schedule 8 form", "anusuchi 8 form pdf", "schedule 8 application form nepal",
    "nid rule 12(2) form", "nid update before printing form",
    "अनुसूची ८ फाराम डाउनलोड",
    "Schedule 8 NID correction form printable A4",
    "National ID Rule 12(2) Schedule 8 PDF",
    "राष्ट्रिय परिचयपत्र अनुसूची ८ निवेदन डाउनलोड",
    "कार्ड छापिनुअघि सच्याउने फाराम"
  ],
  "nid-offline-form": [
    "nid offline form pdf", "nid application form download nepal", "national id a4 form",
    "nid form print", "rastriya parichaya patra form download", "nid ko offline form",
    "nid form bharne tarika", "nid application pdf nepal", "national id printable form",
    "nid form roman nepali typing", "offline national id application nepal",
    "राष्ट्रिय परिचयपत्रको अफलाइन फाराम", "राष्ट्रिय परिचयपत्र निवेदन फाराम",
    "राष्ट्रिय परिचयपत्र फाराम डाउनलोड", "NID A4 PDF फाराम",
    "National ID offline application form printable A4",
    "NID first registration offline form Nepal",
    "NID registration form fill and print",
    "Roman Nepali National ID form PDF",
    "राष्ट्रिय परिचयपत्र पहिलो दर्ता अफलाइन फाराम",
    "NID निवेदन A4 PDF डाउनलोड"
  ],
  "nid-required-docs": [
    "nid banauna k k kagajat chaincha", "national id documents required nepal",
    "nid ko lagi k k chaincha", "rastriya parichaya patra required documents",
    "nid registration documents list", "documents for nid biometric nepal",
    "nid citizenship certificate original", "nid marriage certificate requirement",
    "nid migration certificate required", "nid date of birth proof documents",
    "राष्ट्रिय परिचयपत्र बनाउन के के चाहिन्छ", "राष्ट्रिय परिचयपत्रका लागि आवश्यक कागजात",
    "राष्ट्रिय परिचयपत्र दर्ता गर्दा चाहिने कागजात", "NID बनाउन नागरिकता बाहेक के चाहिन्छ",
    "National ID application required documents Nepal",
    "what documents do I need for National ID",
    "documents needed for NID enrollment",
    "NID citizenship original certificate requirement",
    "National ID marriage certificate migration certificate documents",
    "NID birth date proof documents Nepal",
    "राष्ट्रिय परिचयपत्रका लागि कुन कागजात चाहिन्छ",
    "NID दर्ता गर्दा चाहिने सक्कल कागजात"
  ],
  "nid-status-check": [
    "rastriya parichaya patra status check", "rastriya parichaya patra number kasari herne",
    "nid number kasari herne", "nin number kasari herne", "nid status kasari check garne",
    "application number bata nid number kasari herne", "card print vayo ki vayena",
    "card chhapiyo ki chhaina", "nid card ready status", "national id status by request number",
    "national identity number lookup nepal", "check nid status online nepal",
    "nid rsn status check", "nin lookup by application number", "nid check sms 30001",
    "राष्ट्रिय परिचयपत्र नम्बर कसरी हेर्ने", "आवेदन नम्बरबाट NIN कसरी हेर्ने",
    "कार्ड छापियो कि छापिएन", "राष्ट्रिय परिचयपत्रको स्टाटस कसरी हेर्ने",
    "राष्ट्रिय परिचयपत्र आवेदन अवस्था जाँच", "हराएको आवेदन नम्बरबाट NIN खोज्ने",
    "National ID card status check Nepal online",
    "check NID status using RSN",
    "check NID card printing status using NIN",
    "find National Identity Number using application number",
    "how to check my NID card is ready",
    "NID status check citizen portal Nepal",
    "राष्ट्रिय परिचयपत्र कार्ड तयार भयो कि भएन",
    "RSN बाट NID status जाँच",
    "NIN बाट कार्ड छपाइ अवस्था जाँच"
  ],
  "nid-card-collection": [
    "nid card kaha bata line", "nid card kaha lina jane", "national id card pickup location",
    "nid card collect kasari garne", "nid card receive process nepal",
    "rastriya parichaya patra card lina kaha jane", "card ready sms nepal",
    "nid card collection documents", "dao national id card collection",
    "ilaka administration office nid card pickup", "national id card collection checklist",
    "कार्ड कहाँबाट लिने", "राष्ट्रिय परिचयपत्र लिन कहाँ जाने",
    "राष्ट्रिय परिचयपत्र कार्ड लिन जाँदा के लैजाने", "छापिएको NID कार्ड बुझ्ने प्रक्रिया",
    "where to collect National ID card in Nepal",
    "National ID card pickup office Nepal",
    "NID card ready where to go",
    "what to bring to collect NID card",
    "collect NID from DAO or Ilaka office",
    "राष्ट्रिय परिचयपत्र कार्ड लिन कहाँ जाने",
    "कार्ड बुझ्न जाँदा के के लैजाने"
  ],
  "nid-card-rejection": [
    "nid card not printed what to do", "nid card pending for long time",
    "nid not approved solution", "nid terminated status nepal", "plan for production nid meaning",
    "receive at delivery location meaning", "nid card chhapiena ke garne",
    "nid card kina chhapiyena", "nid card reject bhayo", "nid application rejected nepal",
    "national id card printing delay nepal", "mobile camp nid card delay",
    "nid card rejection form pdf", "nid details mismatch correction",
    "राष्ट्रिय परिचयपत्र कार्ड किन छापिएन", "NID Not Approved समाधान",
    "NID Terminated देखायो के गर्ने", "कार्ड छपाइमा ढिलाइ भए के गर्ने",
    "National ID card not printed Nepal solution",
    "NID application not approved what to do",
    "NID terminated status meaning Nepal",
    "National ID card printing delay what to do",
    "mobile camp National ID card delay",
    "राष्ट्रिय परिचयपत्र नछापिएमा के गर्ने",
    "NID Not Approved आएमा समाधान",
    "NID Terminated देखाउँदा के गर्ने"
  ],
  "nid-download-enid": [
    "enid kasari download garne", "digital nid download nepal", "national id pdf download",
    "enid pdf password kasari kholne", "nid pdf password nepal", "citizen portal enid download",
    "enid otp not received", "enid download citizenship details", "provisional national id nepal",
    "digital national identity card nepal", "enid user manual nepal",
    "ईएनआईडी कसरी डाउनलोड गर्ने", "डिजिटल राष्ट्रिय परिचयपत्र डाउनलोड",
    "eNID PDF पासवर्ड कसरी खोल्ने", "eNID डाउनलोड गर्दा OTP नआएमा",
    "अनलाइन राष्ट्रिय परिचयपत्र PDF",
    "how to download eNID card in Nepal",
    "eNID download Nepal OTP",
    "National ID digital card PDF download",
    "eNID PDF password format Nepal",
    "eNID password first four letters birth year",
    "eNID OTP not received Nepal",
    "download digital National ID from Citizen Portal",
    "eNID PDF कसरी खोल्ने",
    "eNID डाउनलोड OTP नआएमा के गर्ने"
  ],
  "nid-update-before-print": [
    "nid details correction before printing", "nid correction form schedule 8",
    "rastriya parichaya patra bibaran sachyaune", "nid name correction before print",
    "nid date of birth correction nepal", "card chhapinu aghi bibaran sachyaune",
    "nid address correction before card print", "nid spouse name correction before printing",
    "schedule 8 national id application form", "nid rule 12(2) details correction",
    "राष्ट्रिय परिचयपत्र विवरण सच्याउने", "कार्ड छापिनुअघि विवरण सच्याउने",
    "अनुसूची ८ राष्ट्रिय परिचयपत्र", "कार्ड नछापिँदै नाम जन्ममिति सच्याउने",
    "राष्ट्रिय परिचयपत्रमा ठेगाना परिवर्तन",
    "NID details correction before card printing Nepal",
    "Schedule 8 National ID form download",
    "National ID name correction before printing",
    "NID date of birth correction before print",
    "NID address or spouse detail update before card print",
    "Rule 12(2) National ID correction",
    "राष्ट्रिय परिचयपत्र छापिनुअघि विवरण सच्याउने तरिका",
    "अनुसूची ८ राष्ट्रिय परिचयपत्र फाराम डाउनलोड"
  ],
  "nid-update-after-card": [
    "nid details correction after card received", "national id update after printing nepal",
    "nid card correction fee 500", "nid card reprint payment nepal",
    "card aayepachi bibaran sachyaune", "national id post print correction",
    "nid spouse name update after card", "nid address update after card issue",
    "national id correction application form", "NID card detail update receipt",
    "राष्ट्रिय परिचयपत्र कार्ड आएपछि विवरण सच्याउने", "कार्ड आएपछि नाम सच्याउने",
    "कार्ड आएपछि पति पत्नीको नाम थप्ने", "राष्ट्रिय परिचयपत्र विवरण संशोधन शुल्क",
    "National ID update after receiving card Nepal",
    "NID card correction after printing fee",
    "National ID spouse name update after card delivery",
    "NID address correction after card issue",
    "NID reprint fee 500 online payment Nepal",
    "NID detail update bank voucher NPR 500",
    "राष्ट्रिय परिचयपत्र कार्ड आएपछि नाम सच्याउने",
    "कार्ड आएपछि विवरण संशोधन रु ५००"
  ],
  "nid-lost-damaged": [
    "nid card lost what to do nepal", "national id duplicate card nepal",
    "nid card damaged replacement", "nid card harayo ke garne",
    "nid card bigriyo ke garne", "nid card ko pratilipi kasari line",
    "nid card stolen replacement nepal", "national id card destroyed reprint",
    "nid card replacement fee 500 nepal", "national id reprint online payment",
    "राष्ट्रिय परिचयपत्र हराएमा", "राष्ट्रिय परिचयपत्र बिग्रिएमा",
    "राष्ट्रिय परिचयपत्रको प्रतिलिपि", "कार्ड नष्ट भएमा नयाँ कार्ड",
    "राष्ट्रिय परिचयपत्र चोरी भएमा के गर्ने",
    "if i lost my national id can i get another one",
    "what happens when i lose my id",
    "broken id",
    "broken ID card replacement Nepal",
    "what to do if National ID card is broken",
    "lost National ID card replacement Nepal",
    "stolen National ID card replacement",
    "damaged National ID card reprint",
    "National ID duplicate card application Nepal",
    "NID replacement form Nepal",
    "NPR 500 National ID replacement fee",
    "राष्ट्रिय परिचयपत्र हराएपछि अर्को कार्ड पाइन्छ",
    "मेरो NID कार्ड हरायो अब के गर्ने",
    "NID कार्ड फुटेमा वा बिग्रिएमा के गर्ने",
    "हराएको परिचयपत्रको प्रतिलिपि कसरी लिने"
  ],
  "driving-licence": [
    "driving licence online form nepal", "driving license apply nepal online",
    "dotm edlvrs application", "bike license nepal", "car driving licence nepal",
    "driving licence trial date nepal", "driving licence written exam nepal",
    "driving licence renewal nepal", "vehicle category add licence nepal",
    "smart driving license status nepal", "bike ko license kasari banaune",
    "car ko license kasari banaune", "license ko online form kasari bharne",
    "सवारी चालक अनुमतिपत्र अनलाइन फाराम", "बाइक लाइसेन्स कसरी बनाउने",
    "लाइसेन्स ट्रायल र लिखित परीक्षा", "सवारी लाइसेन्स नवीकरण प्रक्रिया",
    "new driving licence application Nepal",
    "DoTM driving licence online application Nepal",
    "EDLVRS new driving licence registration",
    "how to apply for bike licence in Nepal",
    "how to apply for car driving licence Nepal",
    "driving licence written exam and trial Nepal",
    "driving licence renewal process Nepal",
    "driving licence category add Nepal",
    "online driving licence form Nepal 2026",
    "नेपालमा नयाँ सवारी चालक अनुमतिपत्र कसरी बनाउने",
    "बाइक लाइसेन्स अनलाइन फाराम",
    "कार लाइसेन्स आवेदन प्रक्रिया"
  ],
  "dl-medical-form": [
    "driving licence medical form nepal", "driving license medical certificate pdf",
    "blood group form for driving licence nepal", "dotm medical test form",
    "driving licence eye test form nepal", "license medical form download",
    "लाइसेन्स मेडिकल फाराम डाउनलोड", "सवारी चालक स्वास्थ्य परीक्षण फाराम",
    "DoTM driving licence medical certificate A4 form",
    "driving licence eye test and blood group form Nepal",
    "medical fitness form for driving licence Nepal",
    "लाइसेन्सका लागि मेडिकल र रक्त समूह फाराम"
  ],
  "dl-application-form": [
    "driving licence renewal form nepal", "driving license renewal application pdf",
    "driving licence category add form nepal", "lost driving licence duplicate form",
    "dotm office application form", "license renewal ko form",
    "लाइसेन्स नवीकरण निवेदन फाराम", "सवारी चालक अनुमतिपत्र प्रतिलिपि फाराम",
    "driving licence renewal application form PDF Nepal",
    "driving licence category addition application form",
    "duplicate driving licence form Nepal",
    "DoTM licence application printable form",
    "सवारी लाइसेन्स नवीकरण निवेदन PDF",
    "हराएको लाइसेन्स प्रतिलिपि फाराम"
  ],
  "pan-card": [
    "online pan registration nepal", "personal pan card apply online nepal",
    "business pan registration nepal", "pan number check nepal",
    "pan card download nepal", "pan certificate print nepal",
    "ird taxpayer portal pan registration", "permanent account number nepal",
    "pan card for salary nepal", "business firm pan number nepal",
    "personal pan kasari banaune", "business pan kasari banaune",
    "pan number kasari herne", "प्यान कार्ड अनलाइन बनाउने तरिका",
    "व्यक्तिगत प्यान दर्ता", "व्यावसायिक प्यान दर्ता", "प्यान नम्बर कसरी हेर्ने",
    "how to apply for personal PAN online Nepal",
    "Personal PAN registration Nepal IRD",
    "business PAN online application Nepal",
    "PAN number search Nepal",
    "PAN validation Nepal IRD",
    "how to print PAN certificate Nepal",
    "PAN registration documents Nepal",
    "व्यक्तिगत प्यान अनलाइन कसरी बनाउने",
    "व्यावसायिक PAN दर्ता प्रक्रिया",
    "प्यान नम्बर कसरी खोज्ने",
    "PAN प्रमाणपत्र कसरी प्रिन्ट गर्ने"
  ],
  "police-report": [
    "online police clearance nepal", "police clearance certificate online nepal",
    "police report for abroad nepal", "pcc for visa nepal",
    "nepal police character certificate", "police clearance status check",
    "police clearance certificate download nepal", "police report application documents",
    "pcc application nepal police portal", "police verification for foreign employment",
    "police report kasari banaune", "police clearance kasari line",
    "bidesh jana police report", "प्रहरी रिपोर्ट अनलाइन आवेदन",
    "चारित्रिक प्रमाणपत्र कसरी बनाउने", "विदेश जान प्रहरी रिपोर्ट",
    "how to apply for Police Clearance Certificate Nepal online",
    "Nepal Police PCC online application",
    "Police Clearance Certificate for abroad visa Nepal",
    "police report online apply Nepal",
    "PCC application status check Nepal",
    "download QR verified police clearance certificate",
    "verify Nepal Police clearance certificate QR",
    "police report documents for foreign employment",
    "नेपाल प्रहरी चारित्रिक प्रमाणपत्र अनलाइन आवेदन",
    "विदेश जान Police Clearance कसरी बनाउने",
    "Police Report को आवेदन अवस्था कसरी हेर्ने",
    "QR सहितको प्रहरी रिपोर्ट डाउनलोड"
  ],
  "all-forms": [
    "Nepal government application forms download",
    "Nepal government printable A4 PDF forms",
    "NID and driving licence forms Nepal",
    "free Nepali government forms PDF",
    "सरकारी फाराम डाउनलोड नेपाल",
    "नेपाल सरकारका निवेदन फारामहरू",
    "प्रिन्ट गर्न मिल्ने सरकारी A4 फाराम"
  ],
};
const STATIC_PAGE_TAGS = {
  about: [
    "about NagarikPortal", "NagarikPortal about Nepal", "Nepal government service guide",
    "independent citizen guide Nepal", "NagarikPortal services", "public service information Nepal",
    "government process guide Nepal", "NagarikPortal ke ho", "nagarik portal k ho",
    "नागरिक पोर्टल परिचय", "नेपाल सरकारी सेवा गाइड", "सरकारी सेवा जानकारी नेपाल",
    "सरकारी सेवा कसरी लिने", "स्वतन्त्र नागरिक सेवा जानकारी",
  ],
  contact: [
    "contact NagarikPortal", "NagarikPortal contact details", "NagarikPortal email support",
    "report an error NagarikPortal", "suggest a government service", "NagarikPortal feedback",
    "website support Nepal", "contact NagarikPortal Nepal", "nagarikportal whatsapp",
    "नागरिक पोर्टल सम्पर्क", "NagarikPortal email", "गल्ती सच्याउन सम्पर्क",
    "सेवा थप्न सुझाव", "नागरिक पोर्टलमा सुझाव पठाउने",
  ],
  "privacy-policy": [
    "NagarikPortal privacy policy", "NagarikPortal data privacy", "website privacy notice",
    "cookies policy Nepal website", "Google AdSense cookies", "personal information policy",
    "browser local data privacy", "third party advertising cookies", "NagarikPortal information handling",
    "गोपनीयता नीति", "कुकी नीति", "व्यक्तिगत विवरण सुरक्षा",
    "वेबसाइटमा डाटा कसरी प्रयोग हुन्छ", "NagarikPortal गोपनीयता",
  ],
  terms: [
    "NagarikPortal terms of use", "NagarikPortal terms and conditions",
    "website usage policy Nepal", "user responsibilities website", "content accuracy terms",
    "external links terms of use", "NagarikPortal user agreement", "government guide website terms",
    "प्रयोगका सर्तहरू", "वेबसाइट प्रयोग नियम", "नागरिक पोर्टल प्रयोग नीति",
    "जानकारी प्रयोग गर्दा ध्यान दिनुपर्ने कुरा", "वेबसाइटका नियम तथा सर्त",
  ],
  disclaimer: [
    "NagarikPortal disclaimer", "not official government website Nepal",
    "independent government service guide", "NagarikPortal not affiliated government",
    "information only notice", "verify official government portal Nepal",
    "government fees and procedures verification", "independent citizen information website",
    "अस्वीकरण", "सरकारी वेबसाइट होइन", "स्वतन्त्र जानकारी पोर्टल",
    "आधिकारिक स्रोतबाट जानकारी पुष्टि", "सरकारी सेवाको जानकारी सम्बन्धी सूचना",
  ],
  sitemap: [
    "NagarikPortal sitemap", "NagarikPortal all pages", "NagarikPortal service directory",
    "नागरिक पोर्टल साइटम्याप", "सबै सरकारी सेवा गाइड"
  ],
};

export function getStaticPageTags(page) {
  return STATIC_PAGE_TAGS[page] || [];
}

function topicTags(item) {
  return Array.from(new Set([...(item?.tags || []), ...(TOPIC_QUERY_ALIASES[item?.id] || [])]));
}

function normalize(str = "") {
  return str
    .toLowerCase()
    .replace(/[-_/.,!?()]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// हल्का typo सहन गर्ने edit distance (<=1 वा <=2 छोटो अक्षरका लागि, जस्तै healp -> help)
function isFuzzyWordMatch(queryWord, candidateWord) {
  if (candidateWord.includes(queryWord)) return true;
  if (queryWord.length < 4 || candidateWord.length < 4) return false;
  if (Math.abs(queryWord.length - candidateWord.length) > 2) return false;

  const a = queryWord;
  const b = candidateWord;
  let diffs = 0;
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else {
      diffs++;
      if (diffs > 2) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else {
        i++;
        j++;
      }
    }
  }
  diffs += (a.length - i) + (b.length - j);
  return diffs <= 2;
}

export function getSearchTopics(lang) {
  const isNp = lang === "np";
  return TOPICS.map((item) => ({
    id: item.id,
    href: item.href,
    emoji: item.emoji,
    badge: isNp ? item.badge.np : item.badge.en,
    title: isNp ? item.title.np : item.title.en,
    altTitle: isNp ? item.title.en : item.title.np,
    desc: isNp ? item.desc.np : item.desc.en,
    tags: topicTags(item),
  }));
}

export function searchTopics(topics, rawQuery) {
  const qNorm = normalize(rawQuery);
  if (!qNorm) return [];

  const tokens = qNorm.split(" ").filter(Boolean);

  const scored = topics
    .map((topic) => {
      const titleNorm = normalize(`${topic.title} ${topic.altTitle}`);
      const descNorm = normalize(topic.desc);
      const tagsNorm = topic.tags.map((tg) => normalize(tg));
      const allWords = Array.from(
        new Set([
          ...titleNorm.split(" "),
          ...tagsNorm.flatMap((t) => t.split(" ")),
        ])
      ).filter(Boolean);

      let score = 0;

      // Exact phrase boosts
      if (titleNorm.includes(qNorm)) score += 120;
      if (tagsNorm.some((tg) => tg === qNorm)) score += 140;
      if (tagsNorm.some((tg) => tg.includes(qNorm))) score += 85;
      if (descNorm.includes(qNorm)) score += 35;

      // Token-by-token scoring (handles multi-word Romanized Nepali queries like "nid card rejection" or "card kasari liney")
      let matchedTokens = 0;
      for (const tok of tokens) {
        if (titleNorm.includes(tok)) {
          score += 32;
          matchedTokens++;
        } else if (tagsNorm.some((tg) => tg.includes(tok))) {
          score += 24;
          matchedTokens++;
        } else if (descNorm.includes(tok)) {
          score += 10;
          matchedTokens++;
        } else if (allWords.some((w) => isFuzzyWordMatch(tok, w))) {
          score += 14;
          matchedTokens++;
        }
      }

      if (matchedTokens === 0) return null;

      // Bonus if ALL words in query matched
      if (tokens.length > 1 && matchedTokens === tokens.length) {
        score += 55;
      }

      return { topic, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score);

  return scored.map((s) => s.topic);
}

export function getTopicTags(id) {
  const found = TOPICS.find((item) => item.id === id);
  return found ? topicTags(found) : [];
}
