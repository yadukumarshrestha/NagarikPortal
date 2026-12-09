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
    seoTitle: {
      en: "National ID Nepal (NID): Status, eNID & Forms — NagarikPortal",
      np: "राष्ट्रिय परिचयपत्र (NID): अवस्था जाँच, eNID र फाराम — NagarikPortal",
    },
    seoDesc: {
      en: "Complete Nepal National ID guide: DONIDCR status check, SMS 30001, eNID download & password, card collection, 1147 helpline & A4 PDF forms.",
      np: "राष्ट्रिय परिचयपत्र (NID) गाइड: अवस्था जाँच, SMS 30001, eNID डाउनलोड र पासवर्ड, कार्ड लिने तरिका, ११४७ टोल फ्री र A4 PDF फाराम।",
    },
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
      "national id nepal",
      "national id card nepal",
      "national id card nepal status check",
      "nid",
      "nid nepal",
      "nid status check nepal",
      "nid number check nepal",
      "check nid status by sms 30001",
      "donidcr",
      "donidcr citizen portal",
      "citizenportal donidcr gov np",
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
      "nid help nepal",
      "nid status",
      "nid card rejection",
      "card rejection form",
      "not approved",
      "terminated",
      "plan for production nid",
      "receive at delivery location nid",
      "card kasari liney",
      "card line prakriya",
      "card collection",
      "card not printed",
      "how to download enid nepal",
      "enid download",
      "enid pdf password",
      "sms 30001",
      "anusuchi 8",
      "schedule 8",
      "nid card reprint nepal 500",
      "id card",
      "परिचयपत्र",
      "राष्ट्रिय परिचय पत्र",
      "राष्ट्रिय परिचयपत्र",
      "राष्ट्रिय परिचयपत्र अनलाइन फारम",
      "राष्ट्रिय परिचयपत्र अवस्था जाँच",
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
    seoTitle: {
      en: "Driving Licence Nepal (DoTM): Documents & EDLVRS — NagarikPortal",
      np: "सवारी चालक अनुमतिपत्र (लाइसेन्स): कागजात र अनलाइन फाराम — NagarikPortal",
    },
    seoDesc: {
      en: "Apply or renew a Nepal driving licence via DoTM EDLVRS: required documents, blood group, Rs. 500 application fee, written & trial exam steps.",
      np: "यातायात व्यवस्था विभाग (EDLVRS) बाट सवारी लाइसेन्स नयाँ दर्ता र नवीकरण: आवश्यक कागजात, रक्त समूह, शुल्क र लिखित/ट्रायल परीक्षा प्रक्रिया।",
    },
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
      "driving license nepal",
      "edlvrs dotm gov np",
      "license nepal",
      "licence",
      "लाइसेन्स",
      "ड्राइभिङ",
      "चालक अनुमतिपत्र",
      "driving licence online form nepal",
      "driving license apply nepal online",
      "dotm edlvrs application",
      "bike license nepal",
      "car driving licence nepal",
      "driving licence trial date nepal",
      "driving licence written exam nepal",
      "driving licence renewal nepal",
      "vehicle category add licence nepal",
      "smart driving license status nepal",
      "bike ko license kasari banaune",
      "car ko license kasari banaune",
      "license ko online form kasari bharne",
      "सवारी चालक अनुमतिपत्र अनलाइन फाराम",
      "बाइक लाइसेन्स कसरी बनाउने",
      "लाइसेन्स ट्रायल र लिखित परीक्षा",
      "सवारी लाइसेन्स नवीकरण प्रक्रिया",
      "सवारी वर्ग थप गर्ने तरिका",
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
          title: "Register online on DoTM EDLVRS",
          text: "Create a profile on dotm.gov.np using your citizenship details, pick your nearest Transport Management Office, select your vehicle category (e.g., A/K for bike/scooter, B for car), and print the appointment slip.",
        },
        {
          title: "Complete biometric verification & medical",
          text: "Visit the assigned transport office on your appointment date with your original citizenship, printed slip, and blood group proof for photo, fingerprints, and vision/medical check.",
        },
        {
          title: "Pay the Rs. 500 exam fee & sit the written test",
          text: "Pay the application and written exam fee at the counter or designated bank/payment gateway and pass the 25-question traffic & road rules exam (Likhit).",
        },
        {
          title: "Pass the practical driving trial",
          text: "After passing the written exam, attend the practical trial on the assigned date; retrial attempts are available upon paying the retrial fee if needed.",
        },
        {
          title: "Pay smart card fee & collect your licence",
          text: "Pay the category-wise licence issuance fee after passing the trial, keep the revenue receipt (valid for driving temporarily), and collect your printed smart licence once notified.",
        },
      ],
      np: [
        {
          title: "EDLVRS प्रणालीमा अनलाइन आवेदन दिनुहोस्",
          text: "dotm.gov.np मा गई नागरिकता विवरण, नजिकको यातायात कार्यालय र सवारी वर्ग (जस्तै A/K बाइक/स्कुटर, B कार) छानी मिति बुक गरेर स्लिप प्रिन्ट गर्नुहोस्।",
        },
        {
          title: "बायोमेट्रिक र स्वास्थ्य परीक्षण पूरा गर्नुहोस्",
          text: "तोकिएको मितिमा सक्कल नागरिकता, आवेदन स्लिप र रक्त समूह प्रमाण लिएर यातायात कार्यालयमा फोटो, औंठाछाप र आँखा/स्वास्थ्य जाँच गराउनुहोस्।",
        },
        {
          title: "रु. ५०० शुल्क तिरेर लिखित परीक्षा (Likhit) दिनुहोस्",
          text: "तोकिएको परीक्षा दस्तुर बुझाई ट्राफिक नियम र सवारी सम्बन्धी लिखित परीक्षामा सहभागी भई उत्तीर्ण हुनुहोस्।",
        },
        {
          title: "प्रयोगात्मक ट्रायल परीक्षा दिनुहोस्",
          text: "लिखित पास भएपछि तोकिएको मितिमा ट्रायल मैदानमा प्रयोगात्मक परीक्षा दिनुहोस्; अनुत्तीर्ण भएमा तोकिएको मौकामा रि-ट्रायल दिन सकिन्छ।",
        },
        {
          title: "राजस्व शुल्क बुझाई स्मार्ट लाइसेन्स लिनुहोस्",
          text: "ट्रायल पास भएपछि सवारी वर्ग अनुसारको कार्ड शुल्क बुझाएर रसिद सुरक्षित राख्नुहोस् र कार्ड छापिएपछि कार्यालयबाट स्मार्ट लाइसेन्स बुझ्नुहोस्।",
        },
      ],
    },
    categories: [
      {
        slug: "new-licence",
        icon: "user-plus",
        title: { en: "New Driving Licence", np: "नयाँ सवारी चालक अनुमतिपत्र" },
        summary: {
          en: "Online EDLVRS registration, biometrics, written (Likhit), and trial guide for bike/scooter & car.",
          np: "बाइक, स्कुटर वा कारको नयाँ लाइसेन्सका लागि EDLVRS दर्ता, लिखित र ट्रायल प्रक्रिया।",
        },
      },
      {
        slug: "category-add",
        icon: "file-pen",
        title: { en: "Add Vehicle Category", np: "सवारी वर्ग थप (Category Add)" },
        summary: {
          en: "Add a new vehicle class (e.g. Car/B on top of Bike/A) to an existing valid licence.",
          np: "पहिले नै भएको लाइसेन्समा अर्को सवारी वर्ग (जस्तै बाइकपछि कार) थप्ने प्रक्रिया।",
        },
      },
      {
        slug: "licence-renewal",
        icon: "refresh",
        title: { en: "Driving Licence Renewal", np: "लाइसेन्स नवीकरण (Renewal)" },
        summary: {
          en: "Renew an expired or expiring smart licence, medical check-up, and late fee rules.",
          np: "म्याद सकिएको वा सकिन लागेको लाइसेन्स नवीकरण, स्वास्थ्य जाँच र जरिवाना नियम।",
        },
      },
      {
        slug: "retrial-and-status",
        icon: "search-check",
        title: { en: "Re-Trial & Smart Card Print Status", np: "रि-ट्रायल र स्मार्ट कार्ड अवस्था" },
        summary: {
          en: "Re-apply after failing trial, check smart card printing status, or replace a lost licence.",
          np: "ट्रायल फेल भएपछि रि-ट्रायल भर्ने, कार्ड प्रिन्ट अवस्था हेर्ने र प्रतिलिपि लिने तरिका।",
        },
      },
    ],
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
    seoTitle: {
      en: "PAN Card Nepal (IRD): Free Online Registration — NagarikPortal",
      np: "प्यान कार्ड (PAN) दर्ता: निःशुल्क अनलाइन प्रक्रिया — NagarikPortal",
    },
    seoDesc: {
      en: "Register free for a Personal or Business PAN Card on IRD Taxpayer Portal: citizenship, photo, address documents & 4-step online guide.",
      np: "आन्तरिक राजस्व विभागको करदाता पोर्टलबाट निःशुल्क व्यक्तिगत वा व्यावसायिक प्यान (PAN) दर्ता: आवश्यक कागजात र चरणबद्ध अनलाइन प्रक्रिया।",
    },
    office: { en: "Inland Revenue Department", np: "आन्तरिक राजस्व विभाग" },
    short: {
      en: "Register for a Permanent Account Number (PAN) used for paying tax and doing business.",
      np: "कर तिर्ने र कारोबार गर्न चाहिने स्थायी लेखा नम्बर लिने सेवा।",
    },
    keywords: [
      "pan",
      "pan card nepal",
      "personal pan online nepal",
      "ird taxpayer portal",
      "pan number",
      "tax",
      "प्यान",
      "स्थायी लेखा नम्बर",
      "कर",
      "online pan registration nepal",
      "personal pan card apply online nepal",
      "business pan registration nepal",
      "pan number check nepal",
      "pan card download nepal",
      "pan certificate print nepal",
      "ird taxpayer portal pan registration",
      "permanent account number nepal",
      "pan card for salary nepal",
      "business firm pan number nepal",
      "personal pan kasari banaune",
      "business pan kasari banaune",
      "pan number kasari herne",
      "प्यान कार्ड अनलाइन बनाउने तरिका",
      "व्यक्तिगत प्यान दर्ता",
      "व्यावसायिक प्यान दर्ता",
      "प्यान नम्बर कसरी हेर्ने",
      "प्यान प्रमाणपत्र प्रिन्ट",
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
          title: "Open IRD Taxpayer Portal & generate submission number",
          text: "Visit taxpayerportal.ird.gov.np, select Personal PAN or Business PAN registration, enter your mobile number and details, and save the temporary submission number.",
        },
        {
          title: "Enter personal, address & business details",
          text: "Fill in your citizenship/passport information, permanent and temporary address, and (for Business PAN) firm registration, nature of business, and office location.",
        },
        {
          title: "Upload clear scanned documents & photo",
          text: "Attach clear images of your citizenship certificate, passport-size photograph, and business registration certificate or address proof if applying for Business PAN.",
        },
        {
          title: "Submit & verify with the nearest Inland Revenue Office",
          text: "Submit the application online (Rs. 0 fee) and, if prompted by the selected tax office, visit with original documents to complete verification.",
        },
        {
          title: "Download or collect your 9-digit PAN Certificate",
          text: "Once verified and approved, your 9-digit Permanent Account Number (PAN) is issued and can be printed directly from the Taxpayer Portal or tax office.",
        },
      ],
      np: [
        {
          title: "करदाता पोर्टलमा गई Submission नम्बर बनाउनुहोस्",
          text: "taxpayerportal.ird.gov.np मा गई व्यक्तिगत वा व्यावसायिक प्यान दर्ता छान्नुहोस्, मोबाइल नम्बर राखी Submission नम्बर सुरक्षित गर्नुहोस्।",
        },
        {
          title: "व्यक्तिगत, ठेगाना वा व्यवसायको विवरण भर्नुहोस्",
          text: "नागरिकता वा राहदानी अनुसारको विवरण, स्थायी/अस्थायी ठेगाना र व्यावसायिक प्यान भए व्यवसाय दर्ता तथा कारोबार स्थानको विवरण प्रविष्ट गर्नुहोस्।",
        },
        {
          title: "स्पष्ट कागजात र फोटो अपलोड गर्नुहोस्",
          text: "नागरिकताको प्रमाणपत्र, पासपोर्ट साइज फोटो र व्यावसायिक भए व्यवसाय दर्ता प्रमाणपत्र वा ठेगाना प्रमाण स्क्यान गरी अपलोड गर्नुहोस्।",
        },
        {
          title: "आवेदन पेश गरी कर कार्यालयमा प्रमाणीकरण गर्नुहोस्",
          text: "निःशुल्क (रु. ०) अनलाइन आवेदन पेश गर्नुहोस् र छानिएको कर कार्यालय वा करदाता सेवा कार्यालयले माग गरेमा सक्कल कागजात देखाई रुजु गराउनुहोस्।",
        },
        {
          title: "९ अंकको प्यान प्रमाणपत्र प्राप्त गर्नुहोस्",
          text: "विवरण स्वीकृत भएपछि तपाईंको ९ अंकको स्थायी लेखा नम्बर (PAN) जारी हुन्छ, जसलाई करदाता पोर्टल वा कार्यालयबाट प्रिन्ट गर्न सकिन्छ।",
        },
      ],
    },
    categories: [
      {
        slug: "personal-pan",
        icon: "user-plus",
        title: { en: "Personal PAN Registration (Free)", np: "व्यक्तिगत प्यान (Personal PAN) दर्ता" },
        summary: {
          en: "Step-by-step IRD Taxpayer Portal form for individuals and salaried employees (Rs. 0).",
          np: "व्यक्ति वा जागिरेका लागि आन्तरिक राजस्व विभागको पोर्टलबाट निःशुल्क प्यान दर्ता।",
        },
      },
      {
        slug: "business-pan",
        icon: "credit-card",
        title: { en: "Business / Firm PAN Registration", np: "व्यावसायिक प्यान (Business PAN)" },
        summary: {
          en: "Register a PAN for shops, firms, or companies with business registration & office documents.",
          np: "पसल, फर्म वा कम्पनीका लागि व्यवसाय दर्ता प्रमाणपत्रसहित व्यावसायिक प्यान लिने प्रक्रिया।",
        },
      },
      {
        slug: "pan-update",
        icon: "file-pen",
        title: { en: "Update PAN Details or Address", np: "प्यान विवरण वा ठेगाना संशोधन" },
        summary: {
          en: "Correct name, phone number, business address, or office jurisdiction on IRD portal.",
          np: "प्यानमा नाम, मोबाइल नम्बर, व्यवसायको ठेगाना वा कर कार्यालय सच्याउने प्रक्रिया।",
        },
      },
      {
        slug: "pan-reprint",
        icon: "search-check",
        title: { en: "Check PAN Number & Lost Certificate", np: "प्यान नम्बर जाँच र प्रतिलिपि" },
        summary: {
          en: "Look up your existing 9-digit PAN and print a replacement copy of your certificate.",
          np: "हराएको प्यान नम्बर पत्ता लगाउने र प्यान प्रमाणपत्रको प्रतिलिपि प्रिन्ट गर्ने तरिका।",
        },
      },
    ],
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
    seoTitle: {
      en: "Police Clearance Report Nepal (PCC): Online Guide — NagarikPortal",
      np: "प्रहरी रिपोर्ट / चारित्रिक प्रमाणपत्र: अनलाइन प्रक्रिया — NagarikPortal",
    },
    seoDesc: {
      en: "Apply online for a Nepal Police Clearance Certificate (Police Report): required citizenship & passport documents, fee receipt & portal steps.",
      np: "नेपाल प्रहरी चारित्रिक प्रमाणपत्र (Police Report) अनलाइन आवेदन: चाहिने नागरिकता र राहदानी, शुल्क र प्रमाणपत्र लिने चरणबद्ध विधि।",
    },
    office: { en: "Nepal Police", np: "नेपाल प्रहरी" },
    short: {
      en: "Get a police clearance (character certificate) or a report related to a complaint.",
      np: "चारित्रिक प्रमाणपत्र (पुलिस क्लियरेन्स) वा उजुरी सम्बन्धी रिपोर्ट लिने सेवा।",
    },
    keywords: [
      "police report nepal",
      "police clearance certificate nepal",
      "pcc online nepal police",
      "character certificate",
      "प्रहरी",
      "चारित्रिक",
      "क्लियरेन्स",
      "online police clearance nepal",
      "police clearance certificate online nepal",
      "police report for abroad nepal",
      "pcc for visa nepal",
      "nepal police character certificate",
      "police clearance status check",
      "police clearance certificate download nepal",
      "police report application documents",
      "pcc application nepal police portal",
      "police verification for foreign employment",
      "police report kasari banaune",
      "police clearance kasari line",
      "bidesh jana police report",
      "प्रहरी रिपोर्ट अनलाइन आवेदन",
      "चारित्रिक प्रमाणपत्र कसरी बनाउने",
      "विदेश जान प्रहरी रिपोर्ट",
      "अनलाइन पुलिस क्लियरेन्स नेपाल",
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
          title: "Register on Nepal Police Online PCC Portal",
          text: "Access the Online Police Clearance Registration System via nepalpolice.gov.np, choose Nepali citizen (or foreign national if applicable), and sign up with email/OTP verification.",
        },
        {
          title: "Fill personal, citizenship & passport details",
          text: "Enter accurate personal, family, and permanent/current address history; include valid passport details if the clearance certificate is for foreign employment, study, or visa.",
        },
        {
          title: "Upload clear scanned documents & photo",
          text: "Upload high-resolution scans of your Nepali citizenship (front & back), passport bio page (for abroad), and a clean recent passport-size photograph.",
        },
        {
          title: "Pay prescribed fee & track verification status",
          text: "Submit the form and pay any applicable verification fee as instructed on the portal, then monitor verification status online.",
        },
        {
          title: "Download QR-verified Police Clearance Certificate",
          text: "Once approved by Nepal Police Criminal Record Verification, download the official digital certificate with QR verification (and follow embassy/MOFA attestation steps if required abroad).",
        },
      ],
      np: [
        {
          title: "नेपाल प्रहरीको अनलाइन PCC पोर्टलमा दर्ता गर्नुहोस्",
          text: "nepalpolice.gov.np अन्तर्गत अनलाइन पुलिस क्लियरेन्स प्रणालीमा गई इमेल/OTP मार्फत खाता खोल्नुहोस्।",
        },
        {
          title: "नागरिकता, ठेगाना र राहदानी विवरण भर्नुहोस्",
          text: "नागरिकता अनुसार व्यक्तिगत, पारिवारिक र ठेगाना विवरण भर्नुहोस्; विदेश जाने प्रयोजन भए वैध राहदानी (Passport) को विवरण अनिवार्य लेख्नुहोस्।",
        },
        {
          title: "कागजात र पासपोर्ट फोटो अपलोड गर्नुहोस्",
          text: "नागरिकताको अगाडि-पछाडिको स्पष्ट स्क्यान, राहदानीको फोटो पेज (विदेशका लागि) र हालसालै खिचेको फोटो अपलोड गर्नुहोस्।",
        },
        {
          title: "आवेदन पेश गरी अवस्था (Status) जाँच गर्नुहोस्",
          text: "लाग्ने शुल्क वा प्रक्रिया पूरा गरी आवेदन पेश गर्नुहोस् र पोर्टलमा अभिलेख रुजु भएको अवस्था हेर्नुहोस्।",
        },
        {
          title: "QR कोडसहितको डिजिटल प्रमाणपत्र डाउनलोड गर्नुहोस्",
          text: "प्रहरी अभिलेखबाट स्वीकृत भएपछि पोर्टलबाटै QR कोडसहितको डिजिटल चारित्रिक प्रमाणपत्र डाउनलोड गर्न सकिन्छ।",
        },
      ],
    },
    categories: [
      {
        slug: "abroad-pcc",
        icon: "user-plus",
        title: { en: "Police Clearance for Abroad / Visa", np: "विदेश / भिसा प्रयोजन पुलिस रिपोर्ट" },
        summary: {
          en: "Online PCC application with Nepali citizenship and valid passport for foreign employment or study.",
          np: "वैदेशिक रोजगारी, अध्ययन वा भिसाका लागि नागरिकता र राहदानीसहित अनलाइन आवेदन।",
        },
      },
      {
        slug: "domestic-pcc",
        icon: "shield-alert",
        title: { en: "Police Report Inside Nepal", np: "नेपालभित्र कामका लागि पुलिस रिपोर्ट" },
        summary: {
          en: "Domestic character certificate guide for jobs, licensing, or institutional verification.",
          np: "नेपालभित्र जागिर वा संस्थागत प्रमाणीकरणका लागि चारित्रिक प्रमाणपत्र प्रक्रिया।",
        },
      },
      {
        slug: "pcc-status-download",
        icon: "search-check",
        title: { en: "Track PCC Status & Download QR Certificate", np: "अवस्था जाँच र QR प्रमाणपत्र डाउनलोड" },
        summary: {
          en: "Check criminal record verification progress and download your QR-verified PDF.",
          np: "आवेदनको अवस्था हेर्ने र स्वीकृत भएपछि QR कोडसहितको प्रमाणपत्र डाउनलोड गर्ने विधि।",
        },
      },
    ],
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
    seoTitle: s.seoTitle ? s.seoTitle[lang] : "",
    seoDesc: s.seoDesc ? s.seoDesc[lang] : "",
    helpline: s.helpline || "",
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
      icon: g.icon,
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
