export const dict = {
  en: {
    locale: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    switchLabel: "नेपाली",
    switchAria: "Switch to Nepali",
    nav: { home: "Home", services: "Services", forms: "Forms", how: "How it works", faq: "FAQ", contact: "Contact" },
    cta: "Find a service",
    more: "More info",
    slogan: "An independent Nepal citizen guide bringing required documents, official fees, step-by-step online guides, and printable A4 forms together in one place.",
    hero: {
      hello: "Namaste 🙏 · Nepal Citizen Services Portal",
      title: "Which government service do you need help with today?",
      placeholder: "Search services or forms: NID Replacement Form, Driving Licence, PAN, eNID...",
      button: "Search",
      searchLabel: "Search for a service or topic",
      popular: "Popular services:",
      none: "No matching topic found. Try 'NID Replacement Form', 'Driving Licence', 'PAN', 'Police Report', or 'eNID'.",
      resultsHeading: "Matching guides & forms",
      clearSearch: "Clear",
    },
    platform: {
      title: "What NagarikPortal does for you",
      sub: "Built to save citizens unnecessary trips and confusion at government offices across Nepal—here is what you can do on every page:",
      features: [
        {
          kicker: "Interactive Checklists",
          title: "Prepare exact documents before leaving home",
          text: "Check original certificates, photocopies, photos, and conditional proofs needed for each service so you are never turned away at the counter.",
        },
        {
          kicker: "Step-by-Step Guides",
          title: "Understand portals, biometrics, exams & rules",
          text: "Follow plain English and Nepali explanations of official systems like DoTM EDLVRS, IRD Taxpayer Portal, Nepal Police PCC, and DONIDCR.",
        },
        {
          kicker: "Digital A4 Tools",
          title: "Fill & print ready-to-submit Nepali forms",
          text: "Type in everyday Roman English to auto-convert into Nepali Devanagari and export official A4 PDF forms, SMS queries, and password helpers.",
        },
        {
          kicker: "Verified .gov.np Links",
          title: "Check official fees & go straight to the portal",
          text: "See prescribed government charges, office hours, and toll-free helplines alongside direct links to the responsible department websites.",
        },
      ],
    },
    services: {
      title: "Government services covered",
      sub: "Select any department below to view its required documents, application steps, official portal, and dedicated sub-guides.",
      docsLabel: "documents",
      stepsLabel: "steps",
      cardCta: "Open service guide",
    },
    how: {
      title: "How to use NagarikPortal",
      sub: "Four simple steps to prepare, fill forms, and complete your government office work smoothly.",
      steps: [
        {
          t: "Search or select your service",
          d: "Use the search bar (English, Nepali, or Romanized Nepali) or pick National ID, Driving Licence, PAN Card, or Police Report above.",
        },
        {
          t: "Review fees & document rules",
          d: "Check whether the task is free or paid, verify office timings, and prepare original certificates plus clear photocopies.",
        },
        {
          t: "Follow the guide or print your A4 form",
          d: "Read the screen-by-screen online application walkthrough, or fill our interactive Romanized-Nepali A4 forms where paper submission is required.",
        },
        {
          t: "Apply & track on the official portal",
          d: "Click directly through to the verified .gov.np website to submit your form, pay government fees, and track application progress.",
        },
      ],
    },
    reference: {
      title: "Fees, official portals & office hours at a glance",
      sub: "Compare government fees, responsible departments, and key submission rules across Nepal's main citizen services.",
      tableHeaders: ["Service", "Department & Official Portal", "Official Fee", "Key Requirements & Notes"],
      tableRows: [
        {
          service: "National ID (New & eNID)",
          href: "/services/national-id",
          office: "DONIDCR",
          portalLabel: "donidcr.gov.np",
          portalUrl: "https://donidcr.gov.np",
          fee: "Free (Rs. 0)",
          rule: "Original citizenship · Helpline 1147 · SMS 30001 (Replacement card: Rs. 500)",
        },
        {
          service: "Driving Licence (New & Renewal)",
          href: "/services/driving-licence",
          office: "Dept. of Transport Management",
          portalLabel: "dotm.gov.np",
          portalUrl: "https://dotm.gov.np",
          fee: "Rs. 500 + Category Fee",
          rule: "Apply on EDLVRS · Written & trial exam · Blood group card & medical proof",
        },
        {
          service: "PAN Card (Personal & Business)",
          href: "/services/pan-card",
          office: "Inland Revenue Dept.",
          portalLabel: "taxpayerportal.ird.gov.np",
          portalUrl: "https://taxpayerportal.ird.gov.np",
          fee: "Free (Rs. 0)",
          rule: "Online Taxpayer Portal · Citizenship/passport, photo & address proof",
        },
        {
          service: "Police Clearance Report",
          href: "/services/police-report",
          office: "Nepal Police",
          portalLabel: "nepalpolice.gov.np",
          portalUrl: "https://nepalpolice.gov.np",
          fee: "Prescribed Fee",
          rule: "Online PCC system · Citizenship + passport (for abroad employment/visa)",
        },
      ],
      hoursLabel: "Standard Government Office Hours (Nepal):",
      hoursText: "Mon–Fri 9:00 AM – 5:00 PM (Winter Kartik 16 – Magh 15: 9:00 AM – 4:00 PM) · Closed Saturdays, Sundays & public holidays.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "What is NagarikPortal and how does it help?",
          a: "NagarikPortal is a free, bilingual (English & Nepali) citizen information guide. Instead of visiting government offices unsure about forms or fees, you can inspect exact document lists, step-by-step online instructions, printable Nepali A4 forms, and official .gov.np links in one place.",
        },
        {
          q: "Is NagarikPortal an official Government of Nepal website?",
          a: "No. NagarikPortal is an independent citizen guide and does not process applications or charge fees. Every service page links directly to the responsible official government portal, which remains the final authority for fees and rules.",
        },
        {
          q: "How do the interactive checklists and printable A4 forms work?",
          a: "Service pages include interactive document checklists you can tick while packing, plus interactive tools like Romanized-Nepali A4 PDF application forms (for National ID offline registration, card correction, and replacement) that convert your typing directly in the browser without storing your data on any server.",
        },
        {
          q: "How do I apply for a Driving Licence in Nepal?",
          a: "Register online through the Department of Transport Management (DoTM) EDLVRS system, choose your office and vehicle category, pay the application fee, verify biometrics, and pass the written and trial exams.",
        },
        {
          q: "How can I register for a Personal or Business PAN Card online?",
          a: "Personal and Business PAN applications are free on the Inland Revenue Department (IRD) Taxpayer Portal. Upload your citizenship or passport, photo, and address proof (plus business registration certificate for a Business PAN).",
        },
        {
          q: "How do I get a Police Clearance Certificate (Police Report) online?",
          a: "Submit an application on the Nepal Police online Police Clearance system with your citizenship certificate (and passport if needed for travel abroad), photo, and prescribed fee receipt.",
        },
        {
          q: "What help is available for National ID (NID) status, rejected cards, or eNID?",
          a: "Our dedicated National ID section covers all 7 scenarios: new registration, SMS 30001 status tracking, card collection, card not printed/rejected fixes, Schedule-8 pre-print updates, Rs. 500 lost/damaged replacement, and eNID PDF download.",
        },
        {
          q: "Are all tools and guides on NagarikPortal free to use?",
          a: "Yes. Every guide, checklist, search tool, and printable A4 PDF generator on NagarikPortal is completely free to use.",
        },
      ],
    },
    detail: {
      back: "All services",
      docs: "Documents you need",
      docsHint: "Tick each document as you pack it for the office.",
      docsReady: "ready",
      docsReset: "Reset",
      steps: "How to apply",
      issuedBy: "Responsible office",
      guideNoteTitle: "How this guide helps you",
      guideNoteText: "Review the required documents below, prepare both originals and clear photocopies, and follow the step-by-step instructions before visiting the office.",
      exploreGuide: "Browse guide below",
      categoriesCountLabel: "categories",
      docsCountLabel: "documents",
      stepsCountLabel: "steps",
      categoriesTitle: "Select a service category",
      categoriesSub: "Choose a category below to view exact fees, document requirements, portal steps, and printable A4 forms.",
      categoryCta: "View details",
      categoryClose: "Close",
      notice: "Please note: documents, fees and procedures can change. Always confirm the latest details with the responsible office before you apply.",
    },
    ad: "Advertisement",
    footer: {
      tagline: "All government service information in one place.",
      note: "This website is not a government body. The information here is a guide only. Please confirm everything on the relevant office's official website before you apply.",
      services: "Services",
      official: "Official websites",
      contact: "Contact",
      legal: [
        { slug: "about", label: "About" },
        { slug: "contact", label: "Contact" },
        { slug: "privacy-policy", label: "Privacy Policy" },
        { slug: "terms", label: "Terms of Use" },
        { slug: "disclaimer", label: "Disclaimer" },
      ],
      rights: "All rights reserved.",
    },
    seo: {
      homeTitle: "NagarikPortal — Nepal Government Office Guide (NID, Licence, PAN)",
      homeDesc: "Step-by-step Nepal government service guide: National ID, eNID download, driving licence, PAN card, and police report documents, forms & portals.",
    },
  },

  np: {
    locale: "np",
    htmlLang: "ne",
    ogLocale: "ne_NP",
    switchLabel: "EN",
    switchAria: "अंग्रेजीमा हेर्नुहोस्",
    nav: { home: "गृहपृष्ठ", services: "सेवाहरू", forms: "फारामहरू", how: "कसरी प्रयोग गर्ने", faq: "प्रश्नोत्तर", contact: "सम्पर्क" },
    cta: "सेवा खोज्नुहोस्",
    more: "थप जानकारी",
    slogan: "नेपालका सरकारी कार्यालयका आवश्यक कागजात, दस्तुर, अनलाइन प्रक्रिया र प्रिन्ट गर्न मिल्ने नेपाली A4 फारामहरू एकै ठाउँमा।",
    hero: {
      hello: "नमस्ते 🙏 · नेपाल नागरिक सेवा पोर्टल",
      title: "आज कुन सरकारी सेवामा मद्दत चाहियो?",
      placeholder: "सेवा वा फाराम खोज्नुहोस्: प्रतिलिपि फाराम, लाइसेन्स, प्यान कार्ड, राष्ट्रिय परिचयपत्र...",
      button: "खोज्नुहोस्",
      searchLabel: "सेवा वा विषय खोज्नुहोस्",
      popular: "प्रमुख सेवाहरू:",
      none: "यो विषय भेटिएन। 'NID Replacement Form', 'लाइसेन्स', 'प्यान', 'प्रहरी रिपोर्ट' वा 'eNID' लेखेर खोज्नुहोस्।",
      resultsHeading: "मिल्दा गाइड र फारामहरू",
      clearSearch: "हटाउनुहोस्",
    },
    platform: {
      title: "NagarikPortal ले तपाईंलाई कसरी मद्दत गर्छ?",
      sub: "सरकारी कार्यालयमा कागजात नपुगेर वा प्रक्रिया नबुझेर हुने झन्झट कम गर्न यो पोर्टल बनाइएको हो—यहाँ तपाईंले निम्न सुविधा पाउनुहुन्छ:",
      features: [
        {
          kicker: "कागजात चेकलिस्ट",
          title: "घरबाट निस्कनुअघि नै आवश्यक कागजात तयार पार्नुहोस्",
          text: "सक्कल प्रमाणपत्र, प्रतिलिपि, फोटो र अवस्थाअनुसार चाहिने कागज पहिल्यै जाँच्नुहोस् ताकि कार्यालयमा फर्कनु नपरोस्।",
        },
        {
          kicker: "चरणबद्ध मार्गदर्शन",
          title: "अनलाइन पोर्टल, बायोमेट्रिक र परीक्षा प्रक्रिया बुझ्नुहोस्",
          text: "यातायात (EDLVRS), करदाता पोर्टल (IRD), नेपाल प्रहरी (PCC) र DONIDCR को प्रक्रिया सरल नेपाली र अङ्ग्रेजीमा हेर्नुहोस्।",
        },
        {
          kicker: "डिजिटल A4 फाराम उपकरण",
          title: "रोमन नेपालीमा टाइप गरी सिधै A4 PDF फाराम प्रिन्ट गर्नुहोस्",
          text: "नेपाली युनिकोड नआए पनि अङ्ग्रेजी अक्षरबाटै आधिकारिक नेपाली A4 फाराम भरेर PDF डाउनलोड वा प्रिन्ट गर्न सक्नुहुन्छ।",
        },
        {
          kicker: "आधिकारिक .gov.np लिङ्क",
          title: "सरकारी दस्तुर, कार्यालय समय र सिधा पोर्टल लिङ्क",
          text: "प्रत्येक सेवाको वास्तविक दस्तुर, कार्यालय समय, टोल फ्री नम्बर र सम्बन्धित सरकारी विभागको आधिकारिक वेबसाइटमा सिधा पहुँच।",
        },
      ],
    },
    services: {
      title: "यहाँ समेटिएका सरकारी सेवाहरू",
      sub: "आवश्यक कागजात, आवेदन प्रक्रिया, आधिकारिक पोर्टल र सम्बन्धित उप-गाइड हेर्न कुनै पनि सेवा छान्नुहोस्।",
      docsLabel: "कागजात",
      stepsLabel: "चरण",
      cardCta: "सेवा गाइड खोल्नुहोस्",
    },
    how: {
      title: "NagarikPortal कसरी प्रयोग गर्ने?",
      sub: "आफ्नो सरकारी कार्यालयको काम सहज रूपमा पूरा गर्न यी ४ सरल चरण पालना गर्नुहोस्।",
      steps: [
        {
          t: "सेवा खोज्नुहोस् वा कार्ड छान्नुहोस्",
          d: "सर्च बारमा अङ्ग्रेजी, नेपाली वा रोमन नेपालीमा विषय खोज्नुहोस् वा माथिबाट परिचयपत्र, लाइसेन्स, प्यान वा प्रहरी रिपोर्ट छान्नुहोस्।",
        },
        {
          t: "दस्तुर र आवश्यक कागजात जाँच्नुहोस्",
          d: "सेवा निःशुल्क हो वा शुल्क लाग्ने हो भन्ने हेर्नुहोस्, कार्यालय समय बुझ्नुहोस् र सक्कल तथा प्रतिलिपि कागजात तयार राख्नुहोस्।",
        },
        {
          t: "प्रक्रिया पढ्नुहोस् वा A4 फाराम प्रिन्ट गर्नुहोस्",
          d: "अनलाइन पोर्टल भर्ने चरणबद्ध तरिका पढ्नुहोस्, वा अफलाइन फाराम चाहिने सेवाका लागि रोमन नेपालीमै डिजिटल A4 फाराम तयार गर्नुहोस्।",
        },
        {
          t: "आधिकारिक .gov.np पोर्टलमा आवेदन दिनुहोस्",
          d: "दिइएको आधिकारिक सरकारी वेबसाइटको लिङ्कमा गई आवेदन पेश गर्नुहोस्, दस्तुर तिर्नुहोस् र अवस्था ट्र्याक गर्नुहोस्।",
        },
      ],
    },
    reference: {
      title: "प्रमुख सरकारी सेवाको शुल्क, पोर्टल र कार्यालय समय",
      sub: "नेपालका मुख्य नागरिक सेवाहरूको दस्तुर, सम्बन्धित निकाय र महत्वपूर्ण नियम एकै तालिकामा हेर्नुहोस्।",
      tableHeaders: ["सेवा", "निकाय र आधिकारिक पोर्टल", "सरकारी शुल्क", "मुख्य आवश्यकता र नियम"],
      tableRows: [
        {
          service: "राष्ट्रिय परिचयपत्र (नयाँ र eNID)",
          href: "/services/national-id",
          office: "DONIDCR",
          portalLabel: "donidcr.gov.np",
          portalUrl: "https://donidcr.gov.np",
          fee: "निःशुल्क (रु. ०)",
          rule: "सक्कल नागरिकता · टोल फ्री ११४७ · SMS ३०००१ (प्रतिलिपि शुल्क: रु. ५००)",
        },
        {
          service: "सवारी चालक अनुमतिपत्र (नयाँ र नवीकरण)",
          href: "/services/driving-licence",
          office: "यातायात व्यवस्था विभाग",
          portalLabel: "dotm.gov.np",
          portalUrl: "https://dotm.gov.np",
          fee: "रु. ५०० + वर्ग शुल्क",
          rule: "EDLVRS अनलाइन फाराम · लिखित र ट्रायल परीक्षा · रक्त समूह प्रमाण",
        },
        {
          service: "प्यान कार्ड (व्यक्तिगत र व्यावसायिक)",
          href: "/services/pan-card",
          office: "आन्तरिक राजस्व विभाग",
          portalLabel: "taxpayerportal.ird.gov.np",
          portalUrl: "https://taxpayerportal.ird.gov.np",
          fee: "निःशुल्क (रु. ०)",
          rule: "करदाता पोर्टलबाट अनलाइन दर्ता · नागरिकता/राहदानी, फोटो र ठेगाना",
        },
        {
          service: "प्रहरी चारित्रिक प्रमाणपत्र (Police Report)",
          href: "/services/police-report",
          office: "नेपाल प्रहरी",
          portalLabel: "nepalpolice.gov.np",
          portalUrl: "https://nepalpolice.gov.np",
          fee: "तोकिएको शुल्क",
          rule: "अनलाइन PCC प्रणाली · नागरिकता + राहदानी (विदेश प्रयोजनका लागि)",
        },
      ],
      hoursLabel: "सामान्य सरकारी कार्यालय समय (नेपाल):",
      hoursText: "सोमबार–शुक्रबार बिहान ९:०० – बेलुका ५:०० बजे (कात्तिक १६ – माघ १५: ९:०० – ४:०० बजे) · शनिबार, आइतबार र सार्वजनिक बिदा बन्द।",
    },
    faq: {
      title: "धेरै सोधिने प्रश्नहरू",
      items: [
        {
          q: "NagarikPortal के हो र यसले कसरी मद्दत गर्छ?",
          a: "NagarikPortal नेपालका सरकारी कार्यालयका कामकाजका लागि निःशुल्क द्विभाषिक (नेपाली र अङ्ग्रेजी) नागरिक मार्गदर्शन हो। यहाँ आवश्यक कागजातको सूची, अनलाइन फाराम भर्ने चरणबद्ध विधि, रोमन नेपालीमा प्रिन्ट गर्न मिल्ने A4 फाराम र आधिकारिक .gov.np लिङ्क एकै ठाउँमा पाइन्छ।",
        },
        {
          q: "के NagarikPortal नेपाल सरकारको आधिकारिक वेबसाइट हो?",
          a: "होइन। NagarikPortal एउटा स्वतन्त्र नागरिक मार्गदर्शन वेबसाइट हो र हामी कुनै आवेदन संकलन वा शुल्क असुली गर्दैनौं। हरेक सेवा पृष्ठमा सम्बन्धित सरकारी निकायको आधिकारिक वेबसाइट दिइएको छ, जसलाई नै अन्तिम स्रोत मान्नुपर्छ।",
        },
        {
          q: "यहाँ भएका कागजात चेकलिस्ट र प्रिन्ट गर्न मिल्ने A4 फाराम कसरी काम गर्छन्?",
          a: "प्रत्येक सेवा पृष्ठमा कार्यालय जाँदा कागजात मिले/नमिलेको टिक लगाउने चेकलिस्ट हुन्छ। साथै अफलाइन फाराम चाहिने सेवाहरूका लागि रोमन अङ्ग्रेजीमा टाइप गर्दा स्वतः नेपालीमा बन्ने डिजिटल A4 PDF उपकरण छ, जसको विवरण तपाईंको ब्राउजरमै सुरक्षित रहन्छ।",
        },
        {
          q: "नेपालमा सवारी चालक अनुमतिपत्र (लाइसेन्स) का लागि कसरी आवेदन दिने?",
          a: "यातायात व्यवस्था विभागको EDLVRS अनलाइन प्रणालीमार्फत आवेदन दिई कार्यालय र वर्ग छान्नुहोस्, तोकिएको शुल्क बुझाउनुहोस्, र बायोमेट्रिकपछि लिखित तथा ट्रायल परीक्षा दिनुहोस्।",
        },
        {
          q: "व्यक्तिगत वा व्यावसायिक प्यान (PAN) अनलाइन कसरी दर्ता गर्ने?",
          a: "आन्तरिक राजस्व विभागको करदाता पोर्टलमा गई निःशुल्क अनलाइन आवेदन दिन सकिन्छ। नागरिकता वा राहदानी, फोटो र ठेगाना (व्यावसायिक भए व्यवसाय दर्ता प्रमाणपत्र) अपलोड गरी आवश्यकताअनुसार कर कार्यालयमा प्रमाणित गराउनुहोस्।",
        },
        {
          q: "प्रहरी रिपोर्ट वा चारित्रिक प्रमाणपत्र (Police Clearance) कसरी लिने?",
          a: "नेपाल प्रहरीको अनलाइन Police Clearance प्रणालीमा नागरिकता (विदेश जाने भए राहदानी), फोटो र शुल्क विवरणसहित आवेदन दिन सकिन्छ।",
        },
        {
          q: "राष्ट्रिय परिचयपत्र (NID) को अवस्था जाँच, अस्वीकृत फाराम वा eNID सम्बन्धी सहयोग कहाँ छ?",
          a: "राष्ट्रिय परिचयपत्र सेवा खण्डभित्र नयाँ दर्ता, SMS ३०००१ अवस्था जाँच, कार्ड लिने तरिका, नछापिएको/अस्वीकृत समाधान, अनुसूची–८ अद्यावधिक, रु. ५०० प्रतिलिपि र eNID डाउनलोडका सबै ७ गाइड र ४ A4 फाराम उपलब्ध छन्।",
        },
        {
          q: "के NagarikPortal का सबै गाइड र फाराम उपकरणहरू निःशुल्क छन्?",
          a: "हो, NagarikPortal का सबै मार्गदर्शन, चेकलिस्ट, खोज उपकरण र A4 PDF फारामहरू पूर्ण रूपमा निःशुल्क छन्।",
        },
      ],
    },
    detail: {
      back: "सबै सेवाहरू",
      docs: "चाहिने कागजात",
      docsHint: "कार्यालय जानुअघि तयार भएका कागजातमा टिक लगाउनुहोस्।",
      docsReady: "तयार",
      docsReset: "रिसेट",
      steps: "आवेदन प्रक्रिया",
      issuedBy: "सम्बन्धित कार्यालय",
      guideNoteTitle: "यो मार्गदर्शनले कसरी मद्दत गर्छ?",
      guideNoteText: "कार्यालय जानुअघि तल दिइएका आवश्यक कागजातहरूको सक्कल र प्रतिलिपि तयार गर्नुहोस् र चरणबद्ध प्रक्रिया हेरेर काम सहजै पूरा गर्नुहोस्।",
      exploreGuide: "तलको जानकारी हेर्नुहोस्",
      categoriesCountLabel: "सेवा प्रकार",
      docsCountLabel: "कागजात",
      stepsCountLabel: "चरण",
      categoriesTitle: "सेवाको प्रकार छान्नुहोस्",
      categoriesSub: "तपाईंलाई चाहिएको सेवा छान्नुहोस् र शुल्क, आवश्यक कागजात, आवेदन चरण र प्रिन्ट गर्न मिल्ने A4 फाराम हेर्नुहोस्।",
      categoryCta: "विवरण हेर्नुहोस्",
      categoryClose: "बन्द गर्नुहोस्",
      notice: "ध्यान दिनुहोस्: कागजात, शुल्क र प्रक्रिया समयअनुसार परिवर्तन हुन सक्छ। आवेदन दिनुअघि सम्बन्धित कार्यालयमा नवीनतम जानकारी पुष्टि गर्नुहोस्।",
    },
    ad: "विज्ञापन",
    footer: {
      tagline: "सम्पूर्ण सरकारी सेवाको जानकारी एकै ठाउँमा।",
      note: "यो वेबसाइट सरकारी निकाय होइन। यहाँको जानकारी मार्गदर्शनका लागि मात्र हो — आवेदन दिनुअघि सम्बन्धित कार्यालयको आधिकारिक वेबसाइटमा पुष्टि गर्नुहोस्।",
      services: "सेवाहरू",
      official: "आधिकारिक वेबसाइट",
      contact: "सम्पर्क",
      legal: [
        { slug: "about", label: "हाम्रो बारेमा" },
        { slug: "contact", label: "सम्पर्क" },
        { slug: "privacy-policy", label: "गोपनीयता नीति" },
        { slug: "terms", label: "प्रयोगका सर्तहरू" },
        { slug: "disclaimer", label: "अस्वीकरण" },
      ],
      rights: "सर्वाधिकार सुरक्षित।",
    },
    seo: {
      homeTitle: "NagarikPortal — नेपाल सरकारी सेवा गाइड (परिचयपत्र, लाइसेन्स, प्यान)",
      homeDesc: "राष्ट्रिय परिचयपत्र (NID), eNID डाउनलोड, सवारी लाइसेन्स, प्यान कार्ड र प्रहरी रिपोर्टका कागजात, प्रक्रिया र आधिकारिक अनलाइन फारम एकै ठाउँमा।",
    },
  },
};

// AdSense र आम पाठकका लागि चाहिने पृष्ठहरू
export const pages = {
  en: {
    about: {
      title: "About NagarikPortal",
      desc: "NagarikPortal is a free bilingual citizen resource for Nepal government office procedures, document checklists, official portal links, and printable A4 application forms.",
      sections: [
        {
          h: "Why we built this",
          p: [
            "Visiting a Nepal government office without knowing the exact supporting documents—such as original citizenship, marriage or death certificates, bank vouchers, or online pre-enrollment slips—often leads to rejected applications and wasted trips.",
            "NagarikPortal solves this by organizing practical, bilingual (English & Nepali) checklists, official portal URLs, verified fee rules, and interactive A4 form tools in one clean place.",
          ],
        },
        {
          h: "What you will find here",
          p: [
            "Complete National ID (DONIDCR) guides covering new registration, SMS 30001 status checks, card collection, Card Rejection resolution, pre-print Schedule-8 updates, Rs. 500 lost/damaged replacement, and eNID PDF download.",
            "Step-by-step guides and interactive printable A4 PDF tools for Driving Licence (DoTM EDLVRS medical & renewal/category add/replacement forms), plus online guides for IRD PAN registration and Nepal Police Clearance (PCC).",
          ],
        },
        {
          h: "Editorial accuracy & verification policy",
          p: [
            "Every guide on NagarikPortal is researched directly from published circulars, citizen charters, and official .gov.np portals including donidcr.gov.np, dotm.gov.np, ird.gov.np, and nepalpolice.gov.np. We regularly audit fee notices, helpline numbers (such as toll-free 1147), and required documents to keep pages current.",
          ],
        },
        {
          h: "Independent notice & publisher",
          p: [
            "NagarikPortal is an independent citizen information platform—not a government body—and never charges fees or collects applications on behalf of any office. Built and maintained in Kathmandu, Nepal by Yadu Kumar Shrestha.",
          ],
        },
      ],
    },
    "privacy-policy": {
      title: "Privacy Policy",
      desc: "How NagarikPortal handles visitor privacy, local browser storage, cookies, and Google AdSense advertising.",
      sections: [
        {
          h: "1. Zero server-side storage of personal ID data",
          p: [
            "NagarikPortal does not ask you to sign up and never uploads, transmits, or stores your name, citizenship number, National ID (NIN), licence number, or application drafts on any remote server.",
            "All interactive tools—including the printable National ID and Driving Licence A4 PDF generators, eNID PDF password calculator, SMS 30001 composer, and document checklists—run 100% locally inside your web browser. Optional form drafts saved in your browser's localStorage can be cleared anytime with one click on Reset.",
          ],
        },
        {
          h: "2. Direct contact information",
          p: [
            "If you contact us via email (yadukumarrshrestha@gmail.com) or WhatsApp regarding a correction or suggestion, your email address and message are used solely to respond to your enquiry and are never sold or shared for marketing.",
          ],
        },
        {
          h: "3. Google AdSense & advertising cookies",
          p: [
            "We partner with Google AdSense (Publisher ID: ca-pub-6670225324904207) to help keep all guides and printable PDF tools completely free. Third-party vendors, including Google, use cookies (such as the DoubleClick/DART cookie) to serve ads based on a user's prior visits to this website or other websites on the internet.",
            "Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to NagarikPortal and/or other sites across the web. You may opt out of personalized advertising at any time via Google Ads Settings (https://adssettings.google.com) or by visiting www.aboutads.info/choices.",
          ],
        },
        {
          h: "4. Standard web server logs & security",
          p: [
            "Like standard websites, our web server may retain temporary technical request logs (such as anonymized IP address, HTTP user-agent, and requested URLs) strictly for DDoS protection, uptime monitoring, and troubleshooting.",
          ],
        },
        {
          h: "5. External government & third-party links",
          p: [
            "Pages include direct links to official Nepal government domains (.gov.np). Once you leave NagarikPortal for an external website, that website's own privacy policy and terms govern your session.",
          ],
        },
        {
          h: "6. Children's privacy",
          p: [
            "This site is intended for general citizen use and is not directed at children under 13. We do not knowingly collect personal information from minors.",
          ],
        },
        {
          h: "7. Policy updates & contact",
          p: [
            "We may update this Privacy Policy as laws or tools evolve. Last updated: December 2026. For privacy questions, please email yadukumarrshrestha@gmail.com.",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      desc: "Terms and conditions governing the use of guides, checklists, and printable A4 PDF tools on NagarikPortal.",
      sections: [
        {
          h: "Use of this website & tools",
          p: [
            "By accessing NagarikPortal (yadukumarshrestha.com.np), you agree to use its guides, checklists, and printable A4 PDF tools strictly for lawful, personal citizen preparation.",
          ],
        },
        {
          h: "Accuracy of government rules & fees",
          p: [
            "While we carefully cross-check procedures, government rules, revenue fees, office locations, and online portal layouts may be updated by relevant ministries at any time. Always confirm final fees and required originals directly with the responsible office or .gov.np portal.",
          ],
        },
        {
          h: "Third-party portals & advertisements",
          p: [
            "External links to official portals and advertisements served via Google AdSense are provided for convenience and site sustainability. We do not control the availability or policies of third-party websites.",
          ],
        },
        {
          h: "Intellectual property",
          p: [
            "Original English and Nepali editorial explanations, interactive tool code, and site design belong to NagarikPortal. Official government emblems, portals, and statutory form formats remain the property of their respective Government of Nepal departments.",
          ],
        },
        {
          h: "Updates to these terms",
          p: [
            "We may revise these Terms of Use periodically. Continued use of the website constitutes acceptance of the latest published terms.",
          ],
        },
      ],
    },
    disclaimer: {
      title: "Disclaimer",
      desc: "NagarikPortal is an independent citizen guide and is not affiliated with the Government of Nepal.",
      sections: [
        {
          h: "Not an official government portal",
          p: [
            "NagarikPortal is NOT affiliated with, endorsed by, or operated by the Government of Nepal, DONIDCR, DoTM, IRD, or Nepal Police. We do not accept, review, or approve government applications.",
          ],
        },
        {
          h: "Educational & guidance purpose only",
          p: [
            "All articles, fee notes, checklists, and printable form templates are provided for general guidance and convenience—not legal advice. Official circulars and counter instructions at the concerned government office always take precedence.",
          ],
        },
        {
          h: "Limitation of liability",
          p: [
            "NagarikPortal is not responsible for rejected submissions, office delays, or changes in statutory fees occurring after a guide was updated.",
          ],
        },
        {
          h: "Advertising disclosure",
          p: [
            "This website displays advertisements served by Google AdSense to support free access. Advertisements never influence our independent editorial guides, checklists, or official portal links.",
          ],
        },
      ],
    },
    contact: {
      title: "Contact",
      desc: "Contact NagarikPortal with corrections, suggestions or general enquiries.",
      lead: "Found a mistake or want a service added? Send us a message. We usually reply within 24 hours.",
      email: "Email",
      whatsapp: "WhatsApp",
      location: "Location",
      online: "Find us online",
      formTitle: "Send a message",
      name: "Name (optional)",
      mail: "Your email",
      message: "Message",
      send: "Send message",
      note: "This opens your email app with your message ready to send.",
      sentNotice: "Opening your email app with your message ready to send.",
    },
  },
  np: {
    about: {
      title: "NagarikPortal को बारेमा",
      desc: "NagarikPortal नेपालका सरकारी कार्यालयका सेवा, आवश्यक कागजात, आधिकारिक अनलाइन पोर्टल र प्रिन्ट गर्न मिल्ने A4 फारामहरूको निःशुल्क द्विभाषिक मार्गदर्शन हो।",
      sections: [
        {
          h: "यो पोर्टल किन बनाइयो?",
          p: [
            "सक्कल नागरिकता, विवाह दर्ता, मृत्यु दर्ता, बसाइँसराइ, बैंक भौचर वा अनलाइन पूर्व-दर्ता स्लिप जस्ता कागजात पूरा नहुँदा सरकारी कार्यालयमा अनावश्यक समय र खर्च खेर जाने समस्या कम गर्न यो पोर्टल बनाइएको हो।",
            "NagarikPortal ले नेपाली र अङ्ग्रेजी दुवै भाषामा स्पष्ट कागजात चेकलिस्ट, शुल्क जानकारी, आधिकारिक .gov.np लिङ्क र रोमन नेपालीमा A4 PDF फाराम तयार गर्ने सुविधा एकै ठाउँमा प्रदान गर्दछ।",
          ],
        },
        {
          h: "यहाँ के–के पाइन्छ?",
          p: [
            "राष्ट्रिय परिचयपत्र (DONIDCR) अन्तर्गत नयाँ दर्ता, SMS ३०००१ बाट NIN/अवस्था जाँच, कार्ड लिने तरिका, कार्ड नछापिएमा/अस्वीकृत समाधान, अनुसूची–८ अद्यावधिक, रु. ५०० प्रतिलिपि र eNID डाउनलोडका पूरा गाइड तथा ४ प्रिन्ट गर्न मिल्ने A4 फाराम।",
            "सवारी चालक अनुमतिपत्र (DoTM EDLVRS) को मेडिकल तथा रक्त समूह प्रमाणपत्र र नवीकरण/वर्ग थप/प्रतिलिपि A4 फारामसहित प्यान कार्ड (IRD) र प्रहरी रिपोर्ट (नेपाल प्रहरी) को चरणबद्ध अनलाइन गाइड।",
          ],
        },
        {
          h: "स्रोत र जानकारी प्रमाणीकरण नीति",
          p: [
            "यस वेबसाइटका सम्पूर्ण जानकारी donidcr.gov.np, dotm.gov.np, ird.gov.np र nepalpolice.gov.np लगायत नेपाल सरकारका आधिकारिक वेबसाइट, नागरिक वडापत्र र सार्वजनिक सूचनाबाट रुजु गरी तयार पारिन्छन्।",
          ],
        },
        {
          h: "स्वतन्त्र पहिचान र प्रकाशक",
          p: [
            "NagarikPortal एउटा स्वतन्त्र नागरिक मार्गदर्शन पोर्टल हो — नेपाल सरकारको आधिकारिक निकाय होइन र हामी कुनै आवेदन शुल्क लिँदैनौं। यो पोर्टल काठमाडौँ, नेपालका वेब डेभलपर यदु कुमार श्रेष्ठद्वारा निर्मित तथा सञ्चालित छ।",
          ],
        },
      ],
    },
    "privacy-policy": {
      title: "गोपनीयता नीति",
      desc: "NagarikPortal ले प्रयोगकर्ताको गोपनीयता, स्थानीय ब्राउजर भण्डारण, कुकीज र Google AdSense विज्ञापन कसरी व्यवस्थापन गर्छ।",
      sections: [
        {
          h: "१. व्यक्तिगत विवरण सर्भरमा संकलन नहुने",
          p: [
            "NagarikPortal प्रयोग गर्न खाता खोल्नु पर्दैन र हामी तपाईंको नाम, नागरिकता नम्बर, परिचयपत्र नम्बर (NIN), लाइसेन्स नम्बर वा भरिएका फारामहरू कुनै बाहिरी सर्भरमा पठाउँदैनौं वा राख्दैनौं।",
            "यहाँ उपलब्ध सबै A4 PDF फाराम उपकरण, eNID पासवर्ड क्याल्कुलेटर, SMS ३०००१ सहयोगी र कागजात चेकलिस्ट पूर्ण रूपमा तपाईंको आफ्नै ब्राउजरमा चल्छन्। स्थानीय ड्राफ्ट मेटाउन फारामको 'रिसेट' बटन थिच्न सकिन्छ।",
          ],
        },
        {
          h: "२. सिधा सम्पर्क विवरण",
          p: [
            "तपाईंले इमेल (yadukumarrshrestha@gmail.com) वा व्हाट्सएपमार्फत सुझाव वा गल्ती सच्याउन सम्पर्क गर्नुभयो भने तपाईंको इमेल र सन्देश जवाफ दिन मात्र प्रयोग गरिन्छ र तेस्रो पक्षलाई कहिल्यै बिक्री वा साझा गरिँदैन।",
          ],
        },
        {
          h: "३. Google AdSense र विज्ञापन कुकीज",
          p: [
            "यस पोर्टलका सबै गाइड र प्रिन्ट उपकरण निःशुल्क सञ्चालन गर्न हामी Google AdSense (Publisher ID: ca-pub-6670225324904207) प्रयोग गर्छौं। Google लगायत तेस्रो पक्षका प्रदायकहरूले यो वा अन्य वेबसाइटमा तपाईंको अघिल्लो भ्रमणका आधारमा विज्ञापन देखाउन कुकीज प्रयोग गर्छन्।",
            "तपाईं Google Ads Settings (https://adssettings.google.com) वा www.aboutads.info/choices मा गई व्यक्तिगत विज्ञापन (Personalized Ads) जुनसुकै बेला बन्द गर्न सक्नुहुन्छ।",
          ],
        },
        {
          h: "४. सर्भर लग र सुरक्षा",
          p: [
            "सामान्य वेबसाइटहरू जस्तै, वेबसाइटको सुरक्षा, साइबर हमला रोकथाम र गति सुधारका लागि होस्टिङ प्रणालीले अस्थायी प्राविधिक लग (जस्तै ब्राउजर प्रकार र हेरिएका पृष्ठ) राख्न सक्छ।",
          ],
        },
        {
          h: "५. बाह्य सरकारी वेबसाइटका लिङ्क",
          p: [
            "यहाँ दिइएका आधिकारिक .gov.np लिङ्कमा क्लिक गरी अन्य साइटमा जाँदा त्यहाँको आफ्नै गोपनीयता नीति लागू हुन्छ।",
          ],
        },
        {
          h: "६. नीति अद्यावधिक र सम्पर्क",
          p: [
            "अन्तिम अद्यावधिक: डिसेम्बर २०२६। गोपनीयता सम्बन्धी कुनै जिज्ञासा भए yadukumarrshrestha@gmail.com मा सम्पर्क गर्नुहोला।",
          ],
        },
      ],
    },
    terms: {
      title: "प्रयोगका सर्तहरू",
      desc: "NagarikPortal वेबसाइटका गाइड र A4 PDF फाराम उपकरण प्रयोग गर्ने सर्तहरू।",
      sections: [
        {
          h: "वेबसाइट र उपकरणको प्रयोग",
          p: [
            "NagarikPortal (yadukumarshrestha.com.np) प्रयोग गरेर तपाईं यहाँका जानकारी र A4 PDF फारामहरू व्यक्तिगत तयारी तथा कानुनी कामकाजमा मात्र प्रयोग गर्न सहमत हुनुहुन्छ।",
          ],
        },
        {
          h: "जानकारीको शुद्धता",
          p: [
            "हामी सरकारी नियम, दस्तुर र प्रक्रिया अद्यावधिक राख्ने हरसम्भव प्रयास गर्छौं; तर सम्बन्धित निकायले शुल्क वा नियम परिवर्तन गर्न सक्ने हुँदा आवेदनअघि आधिकारिक .gov.np पोर्टलमा पुष्टि गर्नुहोला।",
          ],
        },
        {
          h: "तेस्रो पक्षका लिङ्क र विज्ञापन",
          p: [
            "सरकारी वेबसाइटका लिङ्क सुविधाका लागि र Google AdSense विज्ञापन निःशुल्क सेवा निरन्तरताका लागि देखाइएका हुन्। बाह्य साइटहरूको उपलब्धतामा हाम्रो नियन्त्रण हुँदैन।",
          ],
        },
        {
          h: "बौद्धिक सम्पत्ति",
          p: [
            "यस वेबसाइटको डिजाइन, मौलिक नेपाली/अङ्ग्रेजी लेखन र सफ्टवेयर कोड NagarikPortal का हुन्। सरकारी लोगो, कार्यालयका नाम र आधिकारिक ढाँचा सम्बन्धित सरकारी निकायकै स्वामित्वमा रहन्छन्।",
          ],
        },
      ],
    },
    disclaimer: {
      title: "अस्वीकरण",
      desc: "NagarikPortal एउटा स्वतन्त्र नागरिक मार्गदर्शन हो र नेपाल सरकारसँग सम्बद्ध छैन।",
      sections: [
        {
          h: "आधिकारिक सरकारी वेबसाइट होइन",
          p: [
            "NagarikPortal नेपाल सरकार, राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग, यातायात व्यवस्था विभाग, आन्तरिक राजस्व विभाग वा नेपाल प्रहरीको आधिकारिक वेबसाइट होइन। हामी कुनै आवेदन लिने वा स्वीकृत गर्ने कार्य गर्दैनौं।",
          ],
        },
        {
          h: "मार्गदर्शनका लागि मात्र",
          p: [
            "यस साइटमा दिइएका सामग्री सामान्य नागरिक सहयोगका लागि हुन् — कानुनी सल्लाह होइनन्। कार्यालयको आधिकारिक सूचना र नवीनतम दस्तुर नै सधैं अन्तिम मानिन्छन्।",
          ],
        },
        {
          h: "दायित्व नहुने",
          p: [
            "जानकारी वा फाराम प्रयोग गर्दा सरकारी नियम परिवर्तन वा अन्य कारणले हुने ढिलाइ वा आवेदन अस्वीकृतिको दायित्व NagarikPortal मा रहनेछैन।",
          ],
        },
        {
          h: "विज्ञापन नीति",
          p: [
            "वेबसाइटमा Google AdSense बाट देखिने विज्ञापनले हाम्रो स्वतन्त्र जानकारी वा मार्गदर्शनको सामग्रीमा कुनै प्रभाव पार्दैनन्।",
          ],
        },
      ],
    },
    contact: {
      title: "सम्पर्क",
      desc: "सुधार, सुझाव वा सामान्य जिज्ञासाका लागि NagarikPortal सँग सम्पर्क गर्नुहोस्।",
      lead: "कुनै गल्ती भेट्नुभयो वा नयाँ सेवा थप्न चाहनुहुन्छ? हामीलाई सन्देश पठाउनुहोस्। हामी सामान्यतया २४ घण्टाभित्र जवाफ दिन्छौं।",
      email: "इमेल",
      whatsapp: "व्हाट्सएप",
      location: "ठेगाना",
      online: "अनलाइन भेट्नुहोस्",
      formTitle: "सन्देश पठाउनुहोस्",
      name: "नाम (ऐच्छिक)",
      mail: "तपाईंको इमेल",
      message: "सन्देश",
      send: "सन्देश पठाउनुहोस्",
      note: "यसले तपाईंको इमेल एप खोलेर सन्देश तयार गरिदिन्छ।",
      sentNotice: "तपाईंको सन्देश तयार पारेर इमेल एप खुल्दैछ।",
    },
  },
};

export const pageSlugs = ["about", "contact", "privacy-policy", "terms", "disclaimer"];
