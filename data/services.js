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
      en: "National ID Nepal: Registration, Status & eNID",
      np: "राष्ट्रिय परिचयपत्र: दर्ता, अवस्था जाँच र eNID",
    },
    seoDesc: {
      en: "Nepal NID guide: new registration, required documents, status check, eNID download, card collection and NPR 500 replacement.",
      np: "राष्ट्रिय परिचयपत्र दर्ता, आवश्यक कागजात, अवस्था जाँच, eNID डाउनलोड, कार्ड संकलन र रु. ५०० प्रतिलिपि प्रक्रियाको गाइड।",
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
        "Marriage certificate (and spouse's death certificate if husband or wife has passed away)",
        "Academic certificate or passport (if citizenship shows year only without full DOB)",
      ],
      np: [
        "सक्कल नेपाली नागरिकताको प्रमाणपत्र",
        "बसाइँसराइ दर्ता प्रमाणपत्र (नागरिकता जारी जिल्ला भन्दा बाहिर बसाइँसराइ गरेको भए)",
        "विवाह दर्ता प्रमाणपत्र (श्रीमान् वा श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्रसमेत अनिवार्य)",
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
        href: "/services/national-id/required-documents",
        badge: { en: "Required Documents", np: "आवश्यक कागजात" },
        title: {
          en: "National ID Required Documents in Nepal",
          np: "नयाँ राष्ट्रिय परिचयपत्र बनाउन आवश्यक कागजात (पूरा सूची)",
        },
        desc: {
          en: "Checklist of citizenship and conditional marriage, migration and date-of-birth documents for National ID registration in Nepal.",
          np: "अनलाइन र अफलाइन दुवै दर्ताका लागि अनिवार्य नागरिकता तथा बसाइँसराइ, विवाह/मृत्यु दर्ता र जन्ममिति सम्बन्धी सम्पूर्ण कागजात।",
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
      en: "Driving Licence Nepal: Apply, Renew & Trial",
      np: "सवारी चालक अनुमतिपत्र: आवेदन, ट्रायल र नवीकरण",
    },
    seoDesc: {
      en: "Apply for or renew a Nepal driving licence: DoTM EDLVRS steps, required documents, written exam, trial process and fees.",
      np: "नेपालमा सवारी चालक अनुमतिपत्रको नयाँ आवेदन वा नवीकरण: EDLVRS प्रक्रिया, आवश्यक कागजात, लिखित परीक्षा, ट्रायल र शुल्कको जानकारी।",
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
        details: {
          fee: {
            en: "Application & Exam Fee: Rs. 500 · Card Issuance: Rs. 1,500 (Bike/Scooter A/K) / Rs. 2,000 (Car B)",
            np: "आवेदन/परीक्षा शुल्क: रु. ५०० · स्मार्ट कार्ड शुल्क: रु. १,५०० (A/K बाइक/स्कुटर) / रु. २,००० (B कार)",
          },
          bullets: {
            en: [
              "Apply on dotm.gov.np EDLVRS portal and print your biometric appointment slip.",
              "Bring original Nepali citizenship, blood group card, and medical/vision fitness certificate.",
              "Pass the 25-question traffic & road rules written test (Likhit) before your practical trial.",
            ],
            np: [
              "dotm.gov.np को EDLVRS पोर्टलमा अनलाइन फाराम भरी बायोमेट्रिक मिति स्लिप प्रिन्ट गर्नुहोस्।",
              "सक्कल नागरिकता, रक्त समूह प्रमाण र स्वास्थ्य परीक्षण (मेडिकल) प्रमाणपत्र साथमा लैजानुहोस्।",
              "२५ प्रश्नको लिखित परीक्षा पास गरेपछि तोकिएको मितिमा प्रयोगात्मक ट्रायल परीक्षा दिनुपर्छ।",
            ],
          },
          formHref: "/forms/driving-licence-medical-form",
          formLabel: {
            en: "Print Medical & Blood Group Form (A4)",
            np: "स्वास्थ्य तथा रक्त समूह फाराम (A4) खोल्नुहोस्",
          },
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
        details: {
          fee: {
            en: "Application Fee: Rs. 500 · Category Add Card Fee upon passing trial",
            np: "दर्ता/परीक्षा शुल्क: रु. ५०० · ट्रायल पास भएपछि वर्ग अनुसारको कार्ड शुल्क",
          },
          bullets: {
            en: [
              "Must hold an active, unexpired Nepal smart driving licence (written test is waived for eligible existing category add; direct practical trial applies).",
              "Submit online category-add request via EDLVRS along with citizenship copy, existing licence, and medical fitness form.",
              "Attach the printable DoTM application form if requested at your Transport Management Office counter.",
            ],
            np: [
              "हालको स्मार्ट लाइसेन्स बहाल हुनुपर्छ; मान्य लाइसेन्स भएकाले वर्ग थप गर्दा प्रायः लिखित नदिई सिधै ट्रायल दिन पाइन्छ।",
              "EDLVRS बाट वर्ग थप आवेदन दिई सक्कल नागरिकता, पुरानो लाइसेन्स र मेडिकल प्रमाणपत्र पेश गर्नुहोस्।",
              "यातायात कार्यालय काउन्टरमा माग भएमा प्रिन्ट गर्न मिल्ने वर्ग थप दरखास्त फाराम संलग्न गर्नुहोस्।",
            ],
          },
          formHref: "/forms/driving-licence-application-form",
          formLabel: {
            en: "Print Category Add Application Form (A4)",
            np: "वर्ग थप निवेदन फाराम (A4) खोल्नुहोस्",
          },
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
        details: {
          fee: {
            en: "Renewal Fee: Rs. 1,500 (A/K) / Rs. 2,000 (B) · Penalty starts 3 months after expiry (100% up to 1 yr, +100% per extra year, cancelled after 5 yrs)",
            np: "नवीकरण शुल्क: रु. १,५०० (A/K) / रु. २,००० (B) · म्याद सकिएको ३ महिनापछि जरिवाना लाग्ने र ५ वर्ष नाघेमा लाइसेन्स स्वतः खारेज हुने",
          },
          bullets: {
            en: [
              "Smart licences remain valid for 5 years (10 years under updated rules where applicable); renew within 3 months of expiry to avoid penalty.",
              "Complete eye/medical verification on the Transport Office form and bring your original smart licence + citizenship.",
              "Keep the revenue payment receipt safely — it serves as your valid temporary permit until the renewed smart card arrives.",
            ],
            np: [
              "लाइसेन्सको म्याद सकिएको ३ महिना (९० दिन) भित्र नवीकरण गरे जरिवाना लाग्दैन।",
              "कार्यालय वा चिकित्सकबाट आँखा र स्वास्थ्य परीक्षण प्रमाणित गराई सक्कल लाइसेन्स र नागरिकता पेश गर्नुहोस्।",
              "राजस्व बुझाएको रसिद सुरक्षित राख्नुहोस् — नयाँ स्मार्ट कार्ड नआउञ्जेल त्यही रसिदले काम गर्छ।",
            ],
          },
          formHref: "/forms/driving-licence-application-form",
          formLabel: {
            en: "Print Renewal Application Form (A4)",
            np: "लाइसेन्स नवीकरण फाराम (A4) खोल्नुहोस्",
          },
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
        details: {
          fee: {
            en: "Re-Trial Fee: Rs. 500 per attempt (within 18 months of passing written test) · Lost Card Duplicate Fee: Rs. 500",
            np: "रि-ट्रायल शुल्क: रु. ५०० (लिखित पास भएको १८ महिनाभित्र) · प्रतिलिपि शुल्क: रु. ५००",
          },
          bullets: {
            en: [
              "Written test results stay valid for 18 months with up to 3 practical trial opportunities without re-taking the written exam.",
              "Track smart card printing progress via official DoTM SMS updates or the EDLVRS status portal.",
              "For lost or damaged licences, obtain a traffic police recommendation if lost and submit the DoTM duplicate application form.",
            ],
            np: [
              "एकपटक लिखित पास भएपछि १८ महिनाभित्र तोकिएका मौकाहरूमा रु. ५०० शुल्क तिरी रि-ट्रायल दिन सकिन्छ।",
              "स्मार्ट कार्ड छापिएको छ कि छैन भन्ने EDLVRS पोर्टल वा आधिकारिक SMS बाट जाँच गर्न सकिन्छ।",
              "लाइसेन्स हराएमा ट्राफिक प्रहरीको सिफारिससहित प्रतिलिपि दरखास्त फाराम बुझाउनुपर्छ।",
            ],
          },
          formHref: "/forms/driving-licence-application-form",
          formLabel: {
            en: "Print Duplicate / Replacement Form (A4)",
            np: "प्रतिलिपि दरखास्त फाराम (A4) खोल्नुहोस्",
          },
        },
      },
    ],
    quickGuides: [
      {
        href: "/forms/driving-licence-medical-form",
        icon: "file-check",
        badge: { en: "Printable A4 Form · Free", np: "प्रिन्ट A4 फाराम · निःशुल्क" },
        title: {
          en: "Driving Licence Medical & Blood Group Certificate Form",
          np: "सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम",
        },
        desc: {
          en: "Fill applicant details, vehicle category (A/K/B/Heavy), and blood group in Romanized Nepali and print a clean A4 doctor check-up sheet.",
          np: "आवेदक विवरण, सवारी वर्ग र रक्त समूह रोमन नेपालीमा भरेर सिधै चिकित्सक प्रमाणित A4 फाराम प्रिन्ट गर्नुहोस्।",
        },
      },
      {
        href: "/forms/driving-licence-application-form",
        icon: "file-check",
        badge: { en: "Printable A4 Form · DoTM", np: "प्रिन्ट A4 फाराम · यातायात" },
        title: {
          en: "Licence Renewal, Category Add & Lost Replacement Form",
          np: "लाइसेन्स नवीकरण, वर्ग थप र प्रतिलिपि दरखास्त फाराम",
        },
        desc: {
          en: "Official Transport Management Office application format with EDLVRS token field, document checklist, and office verification box.",
          np: "यातायात व्यवस्था कार्यालयमा नवीकरण, वर्ग थप र प्रतिलिपिका लागि बुझाउने पूरा A4 निवेदन ढाँचा।",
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
      en: "PAN Card Nepal: Personal & Business Registration",
      np: "नेपालमा PAN दर्ता: व्यक्तिगत तथा व्यावसायिक प्यान",
    },
    seoDesc: {
      en: "Apply for Personal or Business PAN through the IRD Taxpayer Portal. Check required documents, online registration, PAN search and certificate printing.",
      np: "IRD करदाता पोर्टलबाट व्यक्तिगत वा व्यावसायिक PAN दर्ता गर्ने तरिका, चाहिने कागजात, PAN नम्बर खोजी र प्रमाणपत्र प्रिन्ट गर्ने जानकारी।",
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
        details: {
          fee: {
            en: "Government Fee: Rs. 0 (100% Free Online)",
            np: "सरकारी दस्तुर: रु. ० (पूर्ण रूपमा निःशुल्क)",
          },
          bullets: {
            en: [
              "Apply via taxpayerportal.ird.gov.np -> PAN Registration -> Application for PAN using mobile OTP.",
              "Required uploads: clear Nepali citizenship front/back scan and passport-size photograph.",
              "Once verified by your selected Inland Revenue Office (or online), download your 9-digit PAN card immediately.",
            ],
            np: [
              "taxpayerportal.ird.gov.np मा गई Application for PAN छान्नुहोस् र मोबाइल नम्बरबाट Submission नं. लिनुहोस्।",
              "नेपाली नागरिकताको अगाडि/पछाडि स्क्यान र हालसालै खिचेको फोटो अपलोड गर्नुहोस्।",
              "कर कार्यालयबाट रुजु भएपछि ९ अंकको व्यक्तिगत प्यान प्रमाणपत्र पोर्टलबाटै प्रिन्ट गर्न सकिन्छ।",
            ],
          },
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
        details: {
          fee: {
            en: "Government Fee: Rs. 0 (VAT threshold check applies depending on turnover)",
            np: "दर्ता दस्तुर: रु. ० (कारोबार सीमाअनुसार मूल्य अभिवृद्धि कर VAT नियम लागू हुन सक्छ)",
          },
          bullets: {
            en: [
              "Register your firm first at the Ward/Municipality, Cottage & Small Industries Office, or Office of the Company Registrar.",
              "Keep house rent agreement (घर बहाल सम्झौता), map/location sketch, proprietor citizenship, and company stamp ready.",
              "Submit Business PAN online on Taxpayer Portal and present originals at the assigned IRO office for physical verification.",
            ],
            np: [
              "पहिले वडा/स्थानीय तह, घरेलु वा कम्पनी रजिस्ट्रार कार्यालयबाट व्यवसाय दर्ता प्रमाणपत्र बनाउनुहोस्।",
              "घर बहाल सम्झौता, व्यवसाय स्थलको नक्सा, सञ्चालकको नागरिकता र संस्थाको छाप तयार राख्नुहोस्।",
              "करदाता पोर्टलमा व्यावसायिक प्यान आवेदन पेश गरी सम्बन्धित आन्तरिक राजस्व कार्यालयमा सक्कल कागजात रुजु गराउनुहोस्।",
            ],
          },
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
        details: {
          fee: {
            en: "Government Fee: Rs. 0",
            np: "संशोधन दस्तुर: रु. ०",
          },
          bullets: {
            en: [
              "Log in to Taxpayer Portal using your existing PAN number, username, and password (or request credentials at IRO).",
              "Submit Taxpayer Profile Amendment with updated citizenship, phone number, or business registration amendment.",
              "Jurisdiction/office transfer requires tax clearance and approval from the existing Inland Revenue Office.",
            ],
            np: [
              "आफ्नो PAN नम्बर र युजरनेम/पासवर्ड प्रयोग गरी करदाता पोर्टलमा लग-इन गर्नुहोस्।",
              "नाम, ठेगाना, फोन वा व्यवसाय विवरण परिवर्तनको प्रमाण (नागरिकता/नयाँ दर्ता) संलग्न गरी संशोधन अनुरोध पठाउनुहोस्।",
              "कर कार्यालय सार्नुपर्ने अवस्थामा पुरानो कर कार्यालयबाट कर चुक्ता वा सहमति रुजु गराउनुपर्छ।",
            ],
          },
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
        details: {
          fee: {
            en: "Online Lookup & Certificate Print: Free (Rs. 0)",
            np: "अनलाइन जाँच र प्रमाणपत्र प्रिन्ट: निःशुल्क (रु. ०)",
          },
          bullets: {
            en: [
              "Never apply for a duplicate Personal PAN — each Nepali citizen can legally hold only one 9-digit PAN.",
              "Check your existing PAN on ird.gov.np (PAN Search) or recover login credentials at the nearest Inland Revenue Office with original citizenship.",
              "Log in to Taxpayer Portal to download and colour-print your PAN certificate anytime.",
            ],
            np: [
              "प्यान हराएमा दोस्रो प्यान नम्बर नबनाउनुहोस् — एक व्यक्तिले जीवनभर एउटै मात्र ९ अंकको प्यान राख्न पाउँछ।",
              "ird.gov.np मा रहेको PAN Search बाट वा सक्कल नागरिकता लिएर नजिकको कर कार्यालयबाट पुरानो प्यान र लग-इन लिन सकिन्छ।",
              "करदाता पोर्टलमा लग-इन गरेपछि जतिबेला पनि प्यान प्रमाणपत्र डाउनलोड र प्रिन्ट गर्न सकिन्छ।",
            ],
          },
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
      en: "Police Clearance Certificate Nepal: Online Apply",
      np: "नेपाल Police Clearance: अनलाइन आवेदन र प्रमाणपत्र",
    },
    seoDesc: {
      en: "Apply for a Nepal Police Clearance Certificate (PCC) online. See required documents, foreign-use guidance, application status and QR certificate download.",
      np: "नेपाल प्रहरीको Police Clearance (PCC) अनलाइन आवेदन, आवश्यक नागरिकता र राहदानी, विदेश प्रयोजन, आवेदन अवस्था र QR प्रमाणपत्र डाउनलोड गर्ने गाइड।",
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
        details: {
          fee: {
            en: "Online Application: Free (Rs. 0) · Only Consular Attestation fee at MOFA if required by destination embassy",
            np: "अनलाइन पुलिस क्लियरेन्स: निःशुल्क (रु. ०) · दूतावासले मागेमा कन्सुलर विभागको प्रमाणीकरण शुल्क मात्र",
          },
          bullets: {
            en: [
              "Apply online via nepalpolice.gov.np (OPCR portal) using your personal email and OTP verification.",
              "Upload front & back scans of citizenship, valid passport bio page, and passport-size photo.",
              "Once verified, download your QR-signed PCC PDF and submit at Department of Consular Services (Tripureshwor) if MOFA stamp is required.",
            ],
            np: [
              "nepalpolice.gov.np अन्तर्गत अनलाइन पुलिस क्लियरेन्स (OPCR) पोर्टलमा व्यक्तिगत इमेलबाट खाता खोल्नुहोस्।",
              "नागरिकताको दुवै पाटो, वैध राहदानी (Passport) को फोटो पेज र स्पष्ट पासपोर्ट फोटो अपलोड गर्नुहोस्।",
              "स्वीकृत भएपछि QR कोडसहितको PDF डाउनलोड गर्नुहोस्; विदेशको दूतावासले मागेमा कन्सुलर विभागबाट छाप लगाउनुहोस्।",
            ],
          },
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
        details: {
          fee: {
            en: "Government Fee: Rs. 0 (Online OPCR Verification)",
            np: "सरकारी दस्तुर: रु. ० (अनलाइन प्रणालीबाट निःशुल्क)",
          },
          bullets: {
            en: [
              "Select purpose as domestic/Nepal employment or institutional requirement inside the OPCR portal.",
              "Nepali citizenship certificate (front and back) plus recent photograph are mandatory; passport is optional for domestic use.",
              "Processing normally completes within a few working days unless local police verification is requested.",
            ],
            np: [
              "OPCR पोर्टलमा नेपालभित्रको रोजगारी वा संस्थागत प्रयोजन छान्नुहोस्।",
              "नेपाली नागरिकताको दुवै पाटो र हालसालै खिचेको फोटो अनिवार्य छ; नेपालभित्रका लागि राहदानी नभए पनि हुन्छ।",
              "प्रहरी अभिलेखमा कैफियत नदेखिए केही कार्यदिनभित्रै अनलाइन प्रमाणपत्र स्वीकृत हुन्छ।",
            ],
          },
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
        details: {
          fee: {
            en: "QR Digital Verification & Download: Free (Rs. 0)",
            np: "QR प्रमाणपत्र डाउनलोड र रुजु: निःशुल्क (रु. ०)",
          },
          bullets: {
            en: [
              "Log back into your OPCR account anytime with your registered email to check whether status is 'Under Process', 'Verified', or 'Issued'.",
              "If rejected for blurry documents, re-upload clear non-cropped citizenship/passport photos and resubmit.",
              "Employers and embassies verify authenticity directly by scanning the QR code printed on your downloaded PDF.",
            ],
            np: [
              "दर्ता गरेको इमेलबाट पोर्टलमा लग-इन गरी आवेदनको अवस्था (Under Process / Issued) हेर्न सकिन्छ।",
              "कागजात धमिलो भई अस्वीकृत भएमा सोही खाताबाट स्पष्ट र पूरा कागजात पुनः अपलोड गर्नुहोस्।",
              "डाउनलोड गरिएको PDF मा भएको QR कोड स्क्यान गरेर जुनसुकै निकायले प्रमाणपत्रको सत्यता जाँच गर्न सक्छ।",
            ],
          },
        },
      },
    ],
  },

  {
    slug: "passport",
    emoji: "🛂",
    accent: "#7f1d3f",
    image: "https://verification1.nepalpassport.gov.np/uploads/epassport1_ebaa799e1a.jpg",
    imageFit: "cover",
    site: "https://nepalpassport.gov.np",
    formUrl: "https://online.nepalpassport.gov.np/",
    formName: {
      en: "Official e-Passport Pre-enrollment Portal",
      np: "आधिकारिक विद्युतीय राहदानी Pre-enrollment पोर्टल",
    },
    name: { en: "e-Passport", np: "विद्युतीय राहदानी (e-Passport)" },
    seoTitle: {
      en: "Nepal Passport Application Form & e-Passport Guide",
      np: "नेपाल पासपोर्ट फाराम: आवेदन, कागजात र शुल्क",
    },
    seoDesc: {
      en: "Apply for a Nepal passport online: form, documents, NIN, fees and appointments. Check e-passport status using your reference number or applicant details.",
      np: "नेपाल पासपोर्ट फाराम, अनलाइन आवेदन, कागजात, NIN र शुल्कबारे जान्नुहोस्। Reference No./Barcode वा विवरणबाट e-Passport Status Check गर्ने तरिका पनि।",
    },
    office: {
      en: "Department of Passports, Ministry of Foreign Affairs",
      np: "राहदानी विभाग, परराष्ट्र मन्त्रालय",
    },
    short: {
      en: "Nepal passport form and e-Passport guide covering documents, NIN, fees, appointments, processing time and official status-check options.",
      np: "नेपाल पासपोर्ट आवेदन गाइड: कागजात, NIN, शुल्क, Appointment, लाग्ने समय र आधिकारिक राहदानी Status Check गर्ने तरिका।",
    },
    keywords: [
      "passport nepal", "nepal passport", "passport department", "department of passport",
      "passport check", "passport status", "passport check status", "passport online", "online passport",
      "passport form online", "passport online form", "passport form nepal",
      "e passport nepal", "e-passport nepal", "nepal passport online apply",
      "passport application nepal", "passport pre enrollment nepal", "passport appointment nepal",
      "passport renewal nepal", "passport lost nepal", "passport damaged nepal",
      "passport replacement nepal", "passport data correction nepal", "passport fee nepal",
      "34 page passport nepal", "66 page passport nepal", "passport required documents nepal",
      "passport status check nepal", "department of passports nepal", "emrtds nepalpassport",
      "passport form", "passport application", "passport application form", "passport application form nepal",
      "e passport application form", "e passport online registration", "passport online form nepal",
      "passport status check", "check passport status", "passport appointment", "department of passport",
      "passport department", "tripureshwor passport office", "tripureshwor passport office location",
      "department of passport processing pause", "nepal passport system update", "passport photo requirements",
      "create passport size photo online free", "passport ranking 2026", "henley passport index 2026 nepal",
      "राहदानी", "विद्युतीय राहदानी", "ई-पासपोर्ट", "राहदानी कसरी बनाउने",
      "राहदानी अनलाइन फाराम", "राहदानी अनलाइन आवेदन", "राहदानी नवीकरण",
      "राहदानी हराएमा", "राहदानी बिग्रिएमा", "राहदानी बनाउन चाहिने कागजात",
      "राहदानी शुल्क", "राहदानी मिति बुकिङ", "राहदानी अवस्था जाँच",
      "पासपोर्ट कसरी बनाउने", "passport kasari banaune", "passport ko form kasari bharne",
      "passport renew kasari garne", "passport harayo ke garne", "passport fee kati lagcha",
    ],
    documents: {
      en: [
        "Original Nepali citizenship certificate (adult applicants) or original Minor Identity Card.",
        "National Identity Card or National Identity Number (NIN) for applicants aged 16 or above applying inside Nepal. It is not mandatory for applicants under 16 or those applying through Nepali missions abroad.",
        "Original current/expired Nepali passport for renewal. For a damaged-passport replacement, bring the damaged passport; for a lost/stolen passport, follow the application centre’s reporting and cancellation instructions.",
        "Pre-enrollment application PDF containing the barcode and QR code (printed copy preferred; if using a phone, bring the original downloaded PDF, not a screenshot).",
        "Bank voucher or revenue payment receipt for the selected service. DAO/AAO regular applicants should use the payment method instructed by their office; the Department's online payment portal is for expedited service.",
        "For applicants under 16: original Minor Identity Card and the relevant district/area administration verification; bring parents'/guardian's original citizenship documents as applicable.",
        "Additional documents only when relevant: SEE/SLC or higher education certificate for a qualifying date-of-birth difference; marriage registration and husband's citizenship for adding a husband's surname; divorce certificate for removing a former husband's surname.",
      ],
      np: [
        "वयस्कको हकमा नेपाली नागरिकताको सक्कल प्रमाणपत्र वा १६ वर्षमुनिका आवेदकको हकमा सक्कल नाबालक परिचयपत्र।",
        "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका आवेदकको राष्ट्रिय परिचयपत्र वा राष्ट्रिय परिचय नम्बर (NIN) अनिवार्य हुन्छ। १६ वर्षमुनिका र विदेशस्थित नेपाली नियोगबाट आवेदन दिनेमा NIN अनिवार्य छैन।",
        "नवीकरणका लागि हालको/म्याद सकिएको नेपाली राहदानीको सक्कल। बिग्रिएको राहदानी प्रतिस्थापन गर्दा बिग्रिएको राहदानी र हराएको/चोरी भएको अवस्थामा आवेदन केन्द्रको रिपोर्ट तथा रद्द गर्ने निर्देशन पालना गर्नुहोस्।",
        "बारकोड र QR कोड भएको Pre-enrollment फारामको PDF (प्रिन्ट गरेको प्रति प्राथमिक; मोबाइलमा ल्याउँदा मूल डाउनलोड गरिएको PDF, Screenshot होइन)।",
        "छानेको सेवाअनुसार बैंक भौचर वा राजस्व भुक्तानी रसिद। DAO/AAO को नियमित सेवाका लागि सम्बन्धित कार्यालयले भनेको भुक्तानी विधि अपनाउनुहोस्; विभागको अनलाइन भुक्तानी पोर्टल द्रुत सेवाका लागि हो।",
        "१६ वर्षमुनिका आवेदकका लागि नाबालक परिचयपत्र र सम्बन्धित जिल्ला/इलाका प्रशासन कार्यालयको प्रमाणीकरण; अवस्था अनुसार बाबुआमा/संरक्षकको सक्कल नागरिकता पनि लैजानुहोस्।",
        "अवस्था अनुसार थप कागजात: जन्ममिति फरक परेको योग्य अवस्थामा SEE/SLC वा सोभन्दा माथिको शैक्षिक प्रमाणपत्र; पतिको थर थप्न विवाह दर्ता र पतिको नागरिकता; पूर्व पतिको थर हटाउन सम्बन्ध विच्छेद प्रमाणपत्र।",
      ],
    },
    steps: {
      en: [
        { title: "Check the fee and choose the service channel", text: "For regular service through a DAO/AAO, the fee is NPR 5,000 for 34 pages or NPR 10,000 for 66 pages; typical processing is 10–30 days. The Department's published fee table lists NPR 12,000 (34 pages) or NPR 20,000 (66 pages) for Tripureshwor expedited service, typically around two working days. A separate Department location page describes additional surcharges of NPR 7,000 and NPR 12,000; confirm the final total in the live payment portal before paying. DAO/AAO fees are paid by the method instructed by the office; the Department's online payment portal is for expedited service. Confirm the current amount before payment." },
        { title: "Prepare your documents and identify the correct service", text: "Check whether you need First Issuance, Renewal, Lost/Stolen Replacement or Damaged Replacement. Keep the required original documents ready." },
        { title: "Open the official pre-enrollment portal", text: "Use the Department of Passports portal at online.nepalpassport.gov.np. Read the instructions, complete the required verification and start a new application." },
        { title: "Choose the application type and passport booklet", text: "Select the correct application type, then choose 34 or 66 pages according to your travel needs." },
        { title: "Select the enrollment centre and appointment", text: "Choose the eligible DAO/AAO, Department of Passports for urgent service, or the relevant Nepali mission abroad. Select an available date and time." },
        { title: "Complete the form and upload documents", text: "Enter details exactly as shown in supporting documents. Upload clear scans in the format and size accepted by the live portal." },
        { title: "Review, submit and save the original PDF", text: "Check every name, date and number before submission. Download and keep the complete barcode/QR PDF; do not rely on a screenshot." },
        { title: "Attend enrollment and complete biometrics", text: "Visit the selected centre on time with original documents. The centre verifies the form, collects the applicable revenue and captures the photograph and biometric details." },
        { title: "Track and collect your passport", text: "Wait for the centre’s SMS/email or other notification. Collect the passport from the designated office/mission with the required receipt and identity documents." },
      ],
      np: [
        { title: "शुल्क र आवेदन गर्ने कार्यालय छान्नुहोस्", text: "DAO/AAO बाट नियमित सेवामा ३४ पृष्ठको रु. ५,००० वा ६६ पृष्ठको रु. १०,००० लाग्छ; सामान्यतया १०–३० दिन लाग्न सक्छ। त्रिपुरेश्वरस्थित राहदानी विभागको प्रकाशित शुल्क तालिकामा द्रुत सेवाको शुल्क ३४ पृष्ठमा रु. १२,००० वा ६६ पृष्ठमा रु. २०,००० र करिब २ कार्यदिन उल्लेख छ। विभागको अर्को सेवा पृष्ठमा थप दस्तुर ३४ पृष्ठमा रु. ७,००० र ६६ पृष्ठमा रु. १२,००० पनि उल्लेख भएकाले भुक्तानीअघि Live Payment Portal मा देखिएको अन्तिम कुल रकम पुष्टि गर्नुहोस्। DAO/AAO को भुक्तानी सम्बन्धित कार्यालयले तोकेको विधिबाट गर्नुहोस्; विभागको अनलाइन भुक्तानी द्रुत सेवाका लागि मात्र हो। रकम बुझाउनुअघि आधिकारिक दर पुनः पुष्टि गर्नुहोस्।" },
        { title: "कागजात तयार गरी सही आवेदन प्रकार पहिचान गर्नुहोस्", text: "First Issuance, Renewal, Lost/Stolen Replacement, Damaged Replacement मध्ये आफ्नो अवस्थाअनुसार सही विकल्प छान्नुहोस्। फाराममा गल्ती भए फोटो खिच्ने/स्वीकृत गर्ने चरणअघि नै कर्मचारीलाई सच्याउन अनुरोध गर्नुहोस्।" },
        { title: "आधिकारिक Pre-enrollment पोर्टल खोल्नुहोस्", text: "online.nepalpassport.gov.np मा गई निर्देशन पढ्नुहोस्, आवश्यक प्रमाणीकरण पूरा गरी नयाँ आवेदन सुरु गर्नुहोस्।" },
        { title: "आवेदन प्रकार र पृष्ठ संख्या छान्नुहोस्", text: "सही आवेदन प्रकार छानेपछि यात्राको आवश्यकताअनुसार ३४ वा ६६ पृष्ठको राहदानी छान्नुहोस्।" },
        { title: "दर्ता केन्द्र र Appointment मिति/समय छान्नुहोस्", text: "योग्य जिल्ला/इलाका प्रशासन कार्यालय, द्रुत सेवाका लागि राहदानी विभाग वा विदेशमा सम्बन्धित नेपाली नियोग छानी उपलब्ध मिति र समय बुक गर्नुहोस्।" },
        { title: "फाराम भरी कागजात अपलोड गर्नुहोस्", text: "नागरिकता तथा अन्य प्रमाणपत्रमा भएको विवरणसँग मिल्ने गरी नाम, जन्ममिति र नम्बर भर्नुहोस्। Live portal ले स्वीकार गर्ने ढाँचा र आकारमा स्पष्ट स्क्यान अपलोड गर्नुहोस्।" },
        { title: "विवरण जाँच गरी Submit र PDF सुरक्षित गर्नुहोस्", text: "बुझाउनुअघि नाम, मिति र नम्बर पुनः जाँच गर्नुहोस्। बारकोड/QR सहितको पूरा PDF डाउनलोड गरी सुरक्षित राख्नुहोस्; Screenshot मात्र नल्याउनुहोस्।" },
        { title: "दर्ता केन्द्रमा उपस्थित भई बायोमेट्रिक दिनुहोस्", text: "तोकिएको समयमा सक्कल कागजातसहित केन्द्रमा जानुहोस्। फाराम रुजु, लाग्ने राजस्व भुक्तानी, फोटो र जैविक विवरण संकलनको प्रक्रिया पूरा गर्नुहोस्।" },
        { title: "अवस्था जाँच गरी राहदानी बुझ्नुहोस्", text: "SMS/Email वा सम्बन्धित केन्द्रको सूचनापछि आवश्यक रसिद र परिचय कागजातसहित आवेदन दिएको कार्यालय/नियोगबाट राहदानी बुझ्नुहोस्।" },
      ],
    },
    quickGuides: [
      {
        href: "/services/passport/passport-required-document",
        icon: "file-check",
        badge: { en: "Document checklist", np: "कागजात चेकलिस्ट" },
        title: { en: "Passport Required Documents — Complete Checklist", np: "राहदानी बनाउन आवश्यक कागजात — पूरा सूची" },
        desc: { en: "A separate checklist for adults, minors, renewal, lost/damaged passports, applications abroad and conditional supporting certificates.", np: "वयस्क, नाबालक, नवीकरण, हराएको/बिग्रिएको राहदानी, विदेशबाट आवेदन र विशेष अवस्थाका प्रमाणपत्रको छुट्टै सूची।" },
      },
    ],
    categories: [
      {
        slug: "first-issuance",
        href: "/services/passport/first-issuance",
        icon: "user-plus",
        title: { en: "First Issuance – New", np: "पहिलो पटक राहदानी (First Issuance – New)" },
        summary: { en: "Apply for your first Nepali e-Passport: eligibility, citizenship or Minor ID, NIN rules, documents, online form and appointment steps.", np: "पहिलो पटक नेपाली e-Passport बनाउने तरिका: नागरिकता वा नाबालक परिचयपत्र, NIN नियम, आवश्यक कागजात, अनलाइन फाराम र Appointment।" },
        seoTitle: { en: "Nepal New Passport: Documents & Application", np: "नेपाल नयाँ पासपोर्ट: कागजात र आवेदन प्रक्रिया" },
        seoDesc: { en: "Learn how to apply for a first Nepali e-Passport, including adult and minor documents, NIN rules, online pre-enrollment, appointment and fees.", np: "पहिलो नेपाली e-Passport बनाउन चाहिने वयस्क तथा नाबालकका कागजात, NIN नियम, अनलाइन Pre-enrollment, Appointment र शुल्कको जानकारी।" },
        details: {
          bullets: {
            en: ["Choose First Issuance – New if you have never held an MRP or e-Passport.", "If you previously held only a handwritten passport, choose First Issuance – New.", "Applicants aged 16+ applying in Nepal must provide their NIN."],
            np: ["पहिले MRP वा e-Passport नलिएको भए First Issuance – New छान्नुहोस्।", "पहिले हस्तलिखित राहदानी मात्र लिएको भए पनि First Issuance – New छान्नुहोस्।", "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका आवेदकले NIN उल्लेख गर्नुपर्छ।"],
          },
        },
      },
      {
        slug: "renewal",
        href: "/services/passport/renewal",
        icon: "refresh",
        title: { en: "Passport Renewal", np: "राहदानी नवीकरण (Renewal)" },
        summary: { en: "Renew an existing MRP or e-Passport when the personal details remain unchanged: validity, old passport, NIN, documents, fee and appointment.", np: "व्यक्तिगत विवरण परिवर्तन नगरी MRP वा e-Passport नवीकरण गर्ने तरिका: म्याद, पुरानो राहदानी, NIN, कागजात, शुल्क र Appointment।" },
        seoTitle: { en: "Nepal Passport Renewal: Documents & Fees", np: "नेपाल पासपोर्ट नवीकरण: कागजात र शुल्क" },
        seoDesc: { en: "Nepal passport renewal guide: when to renew an MRP/e-Passport, old passport and citizenship documents, NIN, 34/66-page fees and appointment.", np: "नेपाल पासपोर्ट नवीकरण कहिले गर्ने, पुरानो राहदानी, नागरिकता, NIN, ३४/६६ पृष्ठको शुल्क र अनलाइन Appointment बारे जान्नुहोस्।" },
        details: {
          bullets: {
            en: ["Choose Renewal if you previously held an MRP/e-Passport and the details do not need to change.", "DAO/AAO regular fee: NPR 5,000 for 34 pages or NPR 10,000 for 66 pages; typical processing is 10–30 days.", "Department of Passports expedited fee: NPR 12,000 for 34 pages or NPR 20,000 for 66 pages; typically around two working days.", "Bring the current/previous passport and required identity documents.", "For lost or damaged passports, an additional NPR 5,000 applies to the ordinary fee under Schedule 4; confirm the exact fee for your age and service channel.", "If details need correction, do not choose ordinary Renewal without checking the official instructions."],
            np: ["पहिले MRP/e-Passport लिएको र विवरण सच्याउनुपर्ने नभए Renewal छान्नुहोस्।", "DAO/AAO नियमित शुल्क: ३४ पृष्ठ रु. ५,००० वा ६६ पृष्ठ रु. १०,०००; सामान्यतया १०–३० दिन लाग्न सक्छ।", "राहदानी विभागको द्रुत सेवा शुल्क: ३४ पृष्ठ रु. १२,००० वा ६६ पृष्ठ रु. २०,०००; सामान्यतया करिब २ कार्यदिन लाग्छ।", "हालको/पुरानो राहदानी र आवश्यक परिचय कागजात साथमा लैजानुहोस्।", "हराएको वा बिग्रिएको राहदानीमा अनुसूची-४ अनुसार साधारण शुल्कमा थप रु. ५,००० लाग्छ; उमेर र सेवा च्यानलअनुसार अन्तिम रकम पुष्टि गर्नुहोस्।", "विवरण सच्याउनुपर्ने भए साधारण Renewal मात्र नछानी आधिकारिक निर्देशन जाँच गर्नुहोस्।"],
          },
        },
      },
      {
        slug: "lost-stolen",
        href: "/services/passport/lost-stolen",
        icon: "shield-alert",
        title: { en: "Replacement – Lost/Stolen", np: "हराएको/चोरी भएको राहदानीको प्रतिस्थापन" },
        summary: { en: "Replace a lost or stolen Nepali passport: report and cancel the old record, documents, no police report/newspaper notice requirement, fees and application.", np: "हराएको वा चोरी भएको नेपाली राहदानीको अभिलेख रद्द गर्ने, कागजात, प्रहरी रिपोर्ट/पत्रिकाको सूचना नचाहिने नियम, शुल्क र नयाँ आवेदन प्रक्रिया।" },
        seoTitle: { en: "Lost Passport Nepal: Report & Replacement", np: "पासपोर्ट हराएमा: रिपोर्ट र नयाँ राहदानी प्रक्रिया" },
        seoDesc: { en: "What to do when a Nepali passport is lost or stolen: official cancellation, required documents, no police report or newspaper notice, fees and replacement.", np: "नेपाली पासपोर्ट हराए वा चोरी भएमा के गर्ने? आधिकारिक रद्द प्रक्रिया, कागजात, प्रहरी रिपोर्ट/पत्रिकाको सूचना नचाहिने नियम र नयाँ राहदानी शुल्क।" },
        details: {
          bullets: {
            en: ["Select Replacement – Lost/Stolen.", "Contact the nearest passport application centre promptly to report the loss and request cancellation of the lost passport record.", "A passport reported as lost or stolen must not be used for travel even if it is later recovered."],
            np: ["Replacement – Lost/Stolen विकल्प छान्नुहोस्।", "हराएको राहदानीको दुरुपयोग रोक्न नजिकको आवेदन केन्द्रमा आफ्नो परिचय खुल्ने कागजातसहित सम्पर्क गरी हराएको राहदानी रद्द गराउने प्रक्रिया अपनाउनुहोस्।", "हराएको/चोरी भएको भनी रिपोर्ट गरिएको राहदानी पछि भेटिए पनि यात्रा गर्न प्रयोग नगर्नुहोस्。"],
          },
        },
      },
      {
        slug: "damaged",
        href: "/services/passport/damaged",
        icon: "file-pen",
        title: { en: "Replacement – Damaged", np: "बिग्रिएको राहदानीको प्रतिस्थापन" },
        summary: { en: "Replace a torn, damaged or unusable Nepali passport. Learn the original-booklet requirement, documents, Official Error cases, fees and application steps.", np: "च्यातिएको, बिग्रिएको वा प्रयोग गर्न नमिल्ने नेपाली राहदानी प्रतिस्थापन गर्ने तरिका: सक्कल पुस्तिका, कागजात, Official Error, शुल्क र आवेदन।" },
        seoTitle: { en: "Damaged Passport Nepal: Replacement Guide", np: "बिग्रिएको पासपोर्ट: प्रतिस्थापन प्रक्रिया र शुल्क" },
        seoDesc: { en: "Nepal damaged passport replacement guide: original damaged booklet, citizenship and NIN, applicant or office error, fees, appointment and steps.", np: "बिग्रिएको नेपाली पासपोर्टको सक्कल पुस्तिका, नागरिकता, NIN, आवेदक वा कार्यालयको गल्ती, शुल्क, Appointment र प्रतिस्थापन प्रक्रिया।" },
        details: {
          bullets: {
            en: ["Select Replacement – Damaged when the passport booklet is damaged or unusable.", "Bring the damaged passport and supporting identity documents.", "If the error was made by the issuing office, follow the Department’s specific official-error instructions."],
            np: ["राहदानी च्यातिएको, बिग्रिएको वा प्रयोग गर्न नमिल्ने भए Replacement – Damaged छान्नुहोस्।", "बिग्रिएको राहदानी र आवश्यक परिचय कागजात लैजानुहोस्।", "राहदानी जारी गर्ने कार्यालयकै गल्ती भए Official Error सम्बन्धी विभागको छुट्टै निर्देशन पालना गर्नुहोस्।"],
          },
        },
      },
      {
        slug: "data-correction",
        href: "/services/passport/data-correction",
        icon: "file-pen",
        title: { en: "Correcting an Application Error", np: "आवेदनमा भएको त्रुटि सच्याउने प्रक्रिया" },
        summary: { en: "Correct personal details in an issued Nepali passport or a submitted application: applicant error vs official error, proof documents, fees and correction steps.", np: "जारी राहदानी वा बुझाइसकेको आवेदनमा नाम, जन्ममिति लगायत विवरण सच्याउने तरिका: आवेदकको गल्ती, कार्यालयको गल्ती, प्रमाण कागजात र शुल्क।" },
        seoTitle: { en: "Nepal Passport Data Correction: Documents", np: "पासपोर्ट विवरण सच्याउने: कागजात र प्रक्रिया" },
        seoDesc: { en: "How to correct Nepali passport details: Modification–Data Correction, official vs applicant error, supporting certificates, enrolment-centre steps and fees.", np: "नेपाली पासपोर्टमा नाम, जन्ममिति वा अन्य विवरण सच्याउने, Official Error र Personal Error छुट्याउने, प्रमाणपत्र, केन्द्रको प्रक्रिया र शुल्क।" },
        details: {
          bullets: {
            en: ["Choose Modification – Data Correction when the applicant needs to correct or change details from the previous passport, as described by the Department.", "If the mistake was made by the issuing office, follow the Department’s Official Error instructions instead of assuming the applicant-correction route applies.", "If a submitted application contains a mistake, request correction at the enrolment centre before photo capture and final approval."],
            np: ["अघिल्लो राहदानीका विवरण आवेदकले सच्याउन वा परिवर्तन गर्नुपर्ने भए विभागको निर्देशनअनुसार Modification – Data Correction विकल्प छान्नुहोस्।", "जारी गर्ने कार्यालयकै गल्ती भए आवेदकको Data Correction प्रक्रिया होइन, विभागको Official Error निर्देशन पालना गर्नुहोस्।", "Submit गरेको फाराममा गल्ती भेटिए फोटो खिच्ने र अन्तिम स्वीकृतिअघि दर्ता केन्द्रमा सच्याउन अनुरोध गर्नुहोस्।"],
          },
        },
      },
    ],
  },

];

// धेरै खोजिएका सेवाको क्रम (अहिले static; पछि analytics बाट जोड्न सकिन्छ)
export const popularSlugs = ["national-id", "passport", "driving-licence", "pan-card", "police-report"];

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
      seoTitle: c.seoTitle ? c.seoTitle[lang] : "",
      seoDesc: c.seoDesc ? c.seoDesc[lang] : "",
      details: c.details
        ? {
            fee: c.details.fee ? c.details.fee[lang] : "",
            bullets: c.details.bullets ? c.details.bullets[lang] : [],
            formHref: c.details.formHref || null,
            formLabel: c.details.formLabel ? c.details.formLabel[lang] : "",
          }
        : null,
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
