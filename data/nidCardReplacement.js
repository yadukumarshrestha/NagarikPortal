export const REPLACEMENT_PORTAL_URLS = {
  reprintNp: "https://citizenportal.donidcr.gov.np/np/nid-card-reprint",
  reprintEn: "https://citizenportal.donidcr.gov.np/en/nid-card-reprint",
  citizenPortalNp: "https://citizenportal.donidcr.gov.np/np/check-nid-card-status",
  citizenPortalEn: "https://citizenportal.donidcr.gov.np/en/check-nid-card-status",
};

export const nidCardReplacementContent = {
  np: {
    backLabel: "राष्ट्रिय परिचयपत्र सेवामा फर्कनुहोस्",
    eyebrow: "राष्ट्रिय परिचयपत्र · कार्ड प्राप्त गरेपछि विवरण अद्यावधिक तथा प्रतिलिपि",
    title: "कार्ड प्राप्त गरेपछि विवरण अद्यावधिक र प्रतिलिपि लिने प्रक्रिया",
    subtitle:
      "यदि तपाईंले राष्ट्रिय परिचयपत्रको भौतिक कार्ड प्राप्त गरिसक्नुभएको छ र त्यसमा उल्लेख भएका व्यक्तिगत विवरण सच्याउन वा अद्यावधिक गर्नुपर्ने छ (वा कार्ड हराएको/चोरी भएको/बिग्रिएको छ) भने रु. ५०० को दस्तुर तिरेको भौचर वा अनलाइन Payment Receipt सहित सम्बन्धित कार्यालयमा प्रक्रिया पूरा गर्न सक्नुहुन्छ।",
    pratilipiHero: {
      eyebrow: "राष्ट्रिय परिचयपत्र · कार्डको प्रतिलिपि (Card Replacement)",
      title: "कार्ड हरायो, बिग्रियो, नष्ट भयो वा प्रयोग गर्न नमिल्ने भएमा",
      subtitle:
        "राष्ट्रिय परिचयपत्रको भौतिक कार्ड हराएमा, बिग्रिएमा, नष्ट भएमा, कार्डमा विवरण सच्याउनु परेमा वा कार्ड प्रयोग गर्न नमिल्ने भएमा यही प्रतिलिपि प्रक्रियाबाट रु. ५०० दस्तुर तिरी नयाँ कार्ड लिन सकिन्छ।",
    },
    feeHighlight:
      "महत्त्वपूर्ण: कार्ड प्राप्त भइसकेपछि विवरण अद्यावधिक वा प्रतिलिपि लिनुअघि रु. ५०० दस्तुर तिरेको बैंक भौचर वा अनलाइन Payment Receipt अनिवार्य आवश्यक पर्दछ।",
    flowSteps: [
      "कार्यालयमा माध्यम बुझ्ने",
      "रु. ५०० दस्तुर तिर्ने",
      "Replacement फाराम भर्ने",
      "सक्कल कागजात सङ्कलन",
      "कार्यालयमा पेश / रुजु",
    ],
    tocTitle: "प्रक्रियाका चरणहरू",
    sections: {
      contactOffice: {
        num: "01",
        id: "contact-office",
        title: "१. सबैभन्दा पहिले सम्बन्धित कार्यालयमा सम्पर्क गर्नुहोस्",
        subtitle: "अनलाइन भुक्तानी वा बैंक भौचर कुन माध्यम लागू हुन्छ यकिन गर्ने",
        paragraphs: [
          "आफ्नो नजिकको जिल्ला प्रशासन कार्यालय (DAO), इलाका प्रशासन कार्यालय वा विभागको टोल फ्री नम्बर ११४७ (1147) मा सम्पर्क गरी कार्डको विवरण अद्यावधिक गर्नुपर्ने वा प्रतिलिपि लिनुपर्ने जानकारी दिनुहोस्।",
          "त्यहाँ अनलाइन माध्यमबाट रु. ५०० दस्तुर तिर्न मिल्छ वा सम्बन्धित कार्यालयले तोकेको बैंकमा गएर अफलाइन भौचरमार्फत दस्तुर तिर्नुपर्छ भन्ने कुरा पहिले निश्चित गर्नुहोस्।",
        ],
      },
      payment: {
        num: "02",
        id: "fee-payment",
        title: "२. रु. ५०० दस्तुर कसरी तिर्ने?",
        subtitle: "कार्यालयको निर्देशनअनुसार अनलाइन (Citizen Portal) वा अफलाइन बैंक भौचर",
        online: {
          badge: "A. अनलाइन माध्यमबाट दस्तुर तिर्ने",
          title: "DONIDCR NID Card Reprint अनलाइन भुक्तानी पोर्टल",
          desc: "यदि सम्बन्धित कार्यालयले अनलाइन भुक्तानी गर्न मिल्ने जानकारी दिएको छ भने तलको आधिकारिक पोर्टल लिंक खोली रु. ५०० भुक्तानी गर्नुहोस्।",
          btnPortal: "अनलाइन भुक्तानी पोर्टल (Online Payment Portal)",
          stepsTitle: "अनलाइन भुक्तानीका चरणहरू:",
          steps: [
            "पोर्टलमा माग गरिएका विवरणहरू (NIN नम्बर, मोबाइल नम्बर, अंग्रेजी/नेपाली पूरा नाम र सङ्कलन कार्यालय) भर्नुहोस्।",
            "आवश्यक विवरण भरेपछि Submit गर्नुहोस्।",
            "त्यसपछि रु. ५०० दस्तुर भुक्तानी गर्ने Payment Gateway खुल्छ।",
            "उपलब्ध ConnectIPS, eSewa, Khalti, NepalPay वा अन्य उपलब्ध बैंक तथा वालेटमध्ये उपयुक्त माध्यम छान्नुहोस्।",
            "भुक्तानी प्रक्रिया पूरा गर्नुहोस्।",
            "Payment Receipt डाउनलोड गरी सुरक्षित राख्नुहोस्।",
          ],
          gateways: ["ConnectIPS", "eSewa", "Khalti", "NepalPay", "बैंक / वालेट"],
          sampleLabel: "नमुना अनलाइन भुक्तानी र रसिद (व्यक्तिगत विवरण गोप्य/Blur गरिएको)",
          sampleRows: [
            ["सेवा", "NID Card Reprint / Detail Update Fee"],
            ["परिचयपत्र नं. (NIN)", "•••••••842 (Masked)"],
            ["आवेदक नाम", "•••••••••• (Privacy Hidden)"],
            ["दस्तुर रकम", "रु. ५००.०० (NPR 500)"],
            ["भुक्तानी स्थिति", "Payment Success · EBP Receipt डाउनलोड गर्नुहोस्"],
          ],
        },
        offline: {
          badge: "B. अफलाइन माध्यमबाट दस्तुर तिर्ने",
          title: "तोकिएको बैंकमा गई रु. ५०० को भौचर भर्ने",
          desc: "यदि सम्बन्धित कार्यालयले अफलाइन माध्यमबाट दस्तुर तिर्न निर्देशन दिएको छ भने कार्यालयले तोकेको बैंक वा राजस्व काउन्टरमा गई रु. ५०० को भौचर भर्नुहोस्।",
          note: "दस्तुर बुझाएपछि प्राप्त भएको बैंक भौचर वा रसिद नहराई सुरक्षित राख्नुहोस् — फारामसँगै पेश गर्नुपर्छ।",
          sampleLabel: "रु. ५०० अफलाइन बैंक राजस्व भौचर नमुना (Reference)",
          voucherRows: [
            ["कार्यालयको नाम", "जिल्ला प्रशासन कार्यालय / तोकिएको परिचयपत्र एकाइ"],
            ["राजस्व शीर्षक", "राष्ट्रिय परिचयपत्र प्रतिलिपि / विवरण अद्यावधिक दस्तुर"],
            ["जम्मा गर्नुपर्ने रकम", "रु. ५००/- (अक्षरेपी: पाँच सय रुपैयाँ मात्र)"],
            ["रसिद प्रमाणीकरण", "बैंकको छाप, मिति र भौचर नं. स्पष्ट खुलेको प्रतिलिपि"],
          ],
        },
      },
      fillForm: {
        num: "03",
        id: "fill-replacement-form",
        title: "३. विवरण अद्यावधिकका लागि फाराम भर्ने",
        subtitle: "रु. ५०० को भौचर वा Payment Receipt पछि Replacement फाराम तयार गर्ने",
        desc: "रु. ५०० दस्तुर तिरेको भौचर वा अनलाइन Payment Receipt प्राप्त गरिसकेपछि विवरण अद्यावधिकका लागि आवश्यक Replacement Card सम्बन्धी फाराम भर्नुहोस्। फाराममा माग गरिएका विवरण सही रूपमा भर्नुहोस् र आवश्यक कागजात संलग्न गरी सम्बन्धित कार्यालयमा पेश गर्नुहोस्।",
        ctaLabel: "डिजिटल Card Replacement फाराम (A4) भर्नुहोस्",
      },
      requiredDocs: {
        num: "04",
        id: "required-documents",
        title: "४. आवश्यक कागजातहरू",
        subtitle: "सक्कल नागरिकता, पुरानो कार्ड, रु. ५०० रसिद र परिवर्तन प्रमाणित गर्ने सक्कल प्रमाण",
        mandatoryTitle: "विवरण अद्यावधिक / प्रतिलिपिका लागि अनिवार्य कागजात",
        mandatoryItems: [
          "नेपाली नागरिकताको सक्कल प्रमाणपत्र (र १ प्रति फोटोकपी)।",
          "राष्ट्रिय परिचयपत्रको सक्कल कार्ड (हराएको/चोरी भएको बाहेक अन्य अवस्थामा अनिवार्य)।",
          "रु. ५०० दस्तुर तिरेको बैंक भौचर वा अनलाइन Payment Receipt।",
          "सच्याउनुपर्ने विवरण पुष्टि गर्ने सम्बन्धित सक्कल प्रमाणपत्र वा कागजात।",
          "सम्बन्धित कार्यालयले माग गरेका अन्य आवश्यक कागजातहरू।",
        ],
        marriageExampleTitle: "उदाहरण: वैवाहिक अवस्था परिवर्तन भएको अवस्थामा",
        marriageExampleText:
          "यदि तपाईंले राष्ट्रिय परिचयपत्र बनाउँदा अविवाहित (Unmarried) विवरण राख्नुभएको थियो तर पछि विवाह भएपछि वैवाहिक अवस्था तथा पति वा पत्नीको नाम अद्यावधिक गर्न चाहनुहुन्छ भने आवश्यकताअनुसार निम्न कागजात पेश गर्नुपर्ने हुन सक्छ:",
        marriageBullets: [
          "सक्कल विवाह दर्ता प्रमाणपत्र (Marriage Certificate)",
          "पति वा पत्नीको नाम समावेश भएको अद्यावधिक नागरिकता प्रमाणपत्र (वा पति/पत्नीको सक्कल नागरिकता)",
          "श्रीमान् वा श्रीमतीको मृत्यु भइसकेको भए सक्कल मृत्यु दर्ता प्रमाणपत्र (Death Certificate) र विवाह दर्ता प्रमाणपत्र",
        ],
        marriageNote:
          "यसरी अन्य विवरण सच्याउँदा पनि आफूले अद्यावधिक गर्न चाहेको विवरण पुष्टि गर्ने आधिकारिक सक्कल प्रमाणपत्र साथमा लैजानुहोस्। सम्बन्धित कार्यालयले आवश्यकताअनुसार थप कागजातसमेत माग गर्न सक्छ।",
        editIntro: "अन्य विवरण वा कारणअनुसार चाहिने सक्कल कागजात तालिका:",
        tableHeaders: ["कुन विवरण अद्यावधिक / कारण छ?", "चाहिने सक्कल कागजात (Original Document)"],
        rows: [
          {
            field: "वैवाहिक स्थिति / पति वा पत्नीको नाम वा मृत्यु विवरण अद्यावधिक",
            docs: "सक्कल विवाह दर्ता प्रमाणपत्र वा पति/पत्नीको नाम खुलेको अद्यावधिक नागरिकता (श्रीमान्/श्रीमतीको मृत्यु भएको भए सक्कल मृत्यु दर्ता प्रमाणपत्रसमेत), सक्कल पुरानो कार्ड र रु. ५०० रसिद।",
          },
          {
            field: "स्थायी ठेगाना अद्यावधिक / बसाइँसराइ",
            docs: "सक्कल बसाइँसराइ प्रमाणपत्र (Migration Certificate), अद्यावधिक नागरिकता र रु. ५०० रसिद।",
          },
          {
            field: "नाम, थर, अभिभावकको नाम वा जन्ममिति सच्याउने",
            docs: "आफ्नै सक्कल नागरिकता, जन्म दर्ता/शैक्षिक प्रमाणपत्र/राहदानी र बुबा/आमाको नागरिकता (आवश्यकतानुसार) + रु. ५०० रसिद।",
          },
          {
            field: "कार्ड हराएको वा चोरी भएको अवस्था",
            docs: "सक्कल नागरिकता, प्रहरी प्रतिवेदन/निवेदन (कार्यालयको नियमानुसार) र रु. ५०० दस्तुर रसिद।",
          },
          {
            field: "कार्ड बिग्रिएको / भाँचिएको अवस्था",
            docs: "सक्कल नागरिकता, बिग्रिएको सक्कल परिचयपत्र कार्ड र रु. ५०० दस्तुर रसिद।",
          },
        ],
      },
      submitOffice: {
        num: "05",
        id: "submit-office",
        title: "५. सम्बन्धित कार्यालयमा कागजात पेश गर्ने",
        subtitle: "निवेदन, रसिद र सक्कल प्रमाणपत्रसहित कार्यालयमा रुजु गराउने",
        paragraphs: [
          "सबै आवश्यक कागजात, रु. ५०० दस्तुर तिरेको रसिद/भौचर तथा भरेको Replacement Card फाराम लिएर नजिकको जिल्ला प्रशासन कार्यालय (DAO), इलाका प्रशासन कार्यालय वा राष्ट्रिय परिचयपत्र एकाइमा स्वयं जानुहोस्।",
          "कार्यालयले पेश गरिएका सक्कल कागजात रुजु गरी प्रणालीमा विवरण अद्यावधिक तथा नयाँ कार्ड छपाइको प्रक्रिया अगाडि बढाउँछ।",
        ],
      },
      importantNotes: {
        num: "06",
        id: "important-notes",
        title: "६. महत्त्वपूर्ण जानकारी र सुझाव",
        subtitle: "आवेदन दिनुअघि ध्यान दिनुपर्ने मुख्य बुँदाहरू",
        points: [
          "विवरण अद्यावधिक गर्नुअघि सम्बन्धित कार्यालयमा सम्पर्क गरी अनलाइन वा अफलाइन भुक्तानीको माध्यम निश्चित गर्नुहोस्।",
          "रु. ५०० दस्तुर तिरेको बैंक भौचर वा अनलाइन Payment Receipt सुरक्षित राख्नुहोस्।",
          "नेपाली नागरिकताको सक्कल प्रमाणपत्र अनिवार्य रूपमा साथमा लैजानुहोस्।",
          "आफूले सच्याउन चाहेको विवरण पुष्टि गर्ने आधिकारिक सक्कल प्रमाणपत्र पनि अनिवार्य लैजानुहोस्।",
          "थप कागजात आवश्यक भए सम्बन्धित कार्यालयले माग गर्न सक्छ।",
          "फाराम पेश गर्नुअघि सबै विवरण सही भए/नभएको ध्यानपूर्वक जाँच गर्नुहोस्।",
        ],
        tipTitle: "सुझाव:",
        tipText:
          "कार्ड प्राप्त भएपछि विवरणमा कुनै त्रुटि वा परिवर्तन आवश्यक भएमा आवश्यक प्रमाणपत्रसहित सम्बन्धित कार्यालयमा सम्पर्क गरी आधिकारिक प्रक्रिया अपनाउनुहोस्।",
      },
      replacementForm: {
        num: "07",
        id: "card-replacement-form",
        title: "७. कार्डको प्रतिलिपि दरखास्त फाराम (Card Replacement Form — A4 डिजिटल ढाँचा)",
        subtitle:
          "कार्ड प्राप्त गरिसकेपछि विवरण सच्याउन, अद्यावधिक गर्न वा हराएको/बिग्रिएको कार्डको प्रतिलिपि लिन पेश गरिने आधिकारिक दरखास्त फारामको हुबहु A4 डिजिटल ढाँचा।",
      },
    },
    ctaTitle: "सम्बन्धित राष्ट्रिय परिचयपत्र गाइडहरू",
    ctaDesc:
      "कार्ड अझै छापिएको छैन भने अनुसूची–८ वा Status Check गाइड हेर्नुहोस्, वा डिजिटल प्रति चाहिएमा eNID डाउनलोड हेर्नुहोस्।",
    ctaBeforePrint: "छापिनुअघि विवरण अद्यावधिक (अनुसूची–८)",
    ctaStatus: "अवस्था जाँच (Status Check)",
    ctaEnid: "Download eNID गाइड",
  },
  en: {
    backLabel: "Back to National ID Services",
    eyebrow: "National ID · Post-Delivery Update & NPR 500 Replacement Fee",
    title: "Update Details After Receiving National ID Card & Replacement Process",
    subtitle:
      "If you have already received your physical National ID card and need to correct or update your personal details (or replace a lost/stolen/damaged card), complete the NPR 500 fee payment and submit the replacement application at your nearest office.",
    pratilipiHero: {
      eyebrow: "National ID · Lost, Damaged, Destroyed, or Unusable Card",
      title: "If Card Is Lost, Damaged, Destroyed, or Unusable (Replacement)",
      subtitle:
        "If your physical National ID card is lost, damaged, destroyed, unusable, or needs details corrected, follow this same NPR 500 replacement fee & Card Replacement Form process to get a replacement card.",
    },
    feeHighlight:
      "Important: An NPR 500 revenue fee payment (bank voucher or online Payment Receipt) is required before updating details or requesting a replacement after card delivery.",
    flowSteps: [
      "Confirm Mode at Office",
      "Pay NPR 500 Fee",
      "Fill Replacement Form",
      "Gather Original Proofs",
      "Submit & Verify at Office",
    ],
    tocTitle: "Step-by-Step Guide",
    sections: {
      contactOffice: {
        num: "01",
        id: "contact-office",
        title: "1. Contact Your Concerned Office First",
        subtitle: "Confirm whether online payment or bank voucher is accepted at your center",
        paragraphs: [
          "Contact your nearest District Administration Office (DAO), Ilaka Administration Office, or call DONIDCR's toll-free helpline at 1147 to inform them that you need to update details or obtain a replacement card.",
          "Confirm beforehand whether the NPR 500 fee can be paid online through the Citizen Portal or must be deposited via an offline bank voucher at the office's designated bank.",
        ],
      },
      payment: {
        num: "02",
        id: "fee-payment",
        title: "2. How to Pay the NPR 500 Fee?",
        subtitle: "Choose Online Portal payment or Offline Bank Voucher as instructed by your office",
        online: {
          badge: "A. Pay Fee Online (Citizen Portal)",
          title: "DONIDCR NID Card Reprint Online Payment Portal",
          desc: "If your office confirms online payment is active, open the official portal link below to submit your request and pay NPR 500.",
          btnPortal: "Online Payment Portal",
          stepsTitle: "Online Payment Steps:",
          steps: [
            "Fill in the required details on the portal (NIN, Mobile Number, Full Name in English & Nepali, and Collection Office).",
            "Click Submit after verifying your details.",
            "The NPR 500 Payment Gateway screen will open.",
            "Select your preferred payment method from ConnectIPS, eSewa, Khalti, NepalPay, or supported banks/wallets.",
            "Complete the NPR 500 payment transaction.",
            "Download and safely keep your Payment Receipt (EBP Receipt).",
          ],
          gateways: ["ConnectIPS", "eSewa", "Khalti", "NepalPay", "Bank / Wallet"],
          sampleLabel: "Sample Online Payment & Receipt Reference (Personal Details Masked)",
          sampleRows: [
            ["Service", "NID Card Reprint / Update Fee"],
            ["NIN Number", "•••••••842 (Masked)"],
            ["Applicant Name", "•••••••••• (Privacy Hidden)"],
            ["Fee Amount", "NPR 500.00 (रु. ५००)"],
            ["Status", "Payment Success · Save EBP Receipt"],
          ],
        },
        offline: {
          badge: "B. Pay Fee Offline (Bank Voucher)",
          title: "Deposit NPR 500 via Designated Bank Voucher",
          desc: "If your office instructs offline payment, visit the designated bank or revenue counter specified by the office and fill out an NPR 500 deposit voucher.",
          note: "Keep the stamped bank voucher / payment receipt safely to submit alongside your form.",
          sampleLabel: "NPR 500 Offline Bank Revenue Voucher Reference",
          voucherRows: [
            ["Office Name", "District Administration Office / Designated NID Unit"],
            ["Revenue Purpose", "National ID Card Replacement / Update Fee"],
            ["Amount", "NPR 500/- (Five Hundred Rupees Only)"],
            ["Verification", "Ensure official bank stamp, date & voucher number are clearly visible"],
          ],
        },
      },
      fillForm: {
        num: "03",
        id: "fill-replacement-form",
        title: "3. Fill Out the Card Replacement Form",
        subtitle: "Complete the Replacement Card application after securing your NPR 500 receipt",
        desc: "After obtaining your NPR 500 bank voucher or online Payment Receipt, fill out the official Card Replacement Form accurately, attach your supporting original proofs, and submit it at your concerned office.",
        ctaLabel: "Fill Digital Card Replacement Form (A4)",
      },
      requiredDocs: {
        num: "04",
        id: "required-documents",
        title: "4. Required Documents",
        subtitle: "Original Citizenship, physical NID card, NPR 500 receipt & proof of the update",
        mandatoryTitle: "Mandatory Documents for Detail Update / Replacement",
        mandatoryItems: [
          "Applicant's Original Nepali Citizenship Certificate (plus 1 photocopy).",
          "Original Physical National ID Card (required unless lost or stolen).",
          "NPR 500 fee Bank Voucher or Online Payment Receipt.",
          "Original supporting certificate/document verifying the detail to be edited.",
          "Any additional documents requested by the concerned office.",
        ],
        marriageExampleTitle: "Example: Updating Marital Status / Spouse Name After Marriage",
        marriageExampleText:
          "If your NID record listed you as Unmarried at enrollment and you later wish to add your marital status and spouse's name after marriage, you may need to submit:",
        marriageBullets: [
          "Original Marriage Registration Certificate (विवाह दर्ता प्रमाणपत्र)",
          "Updated Citizenship Certificate showing your spouse's name (or spouse's Original Citizenship)",
          "If husband or wife has passed away: Original Death Certificate (मृत्यु दर्ता प्रमाणपत्र) along with Marriage Registration",
        ],
        marriageNote:
          "Similarly, for any other update, always carry the official original document proving the requested change. Offices may request additional verification records if necessary.",
        editIntro: "Required Original Supporting Proof by Update / Reason:",
        tableHeaders: ["Detail to Update / Situation", "Required Original Document"],
        rows: [
          {
            field: "Marital status, Spouse's name, or widow/widower status update",
            docs: "Original Marriage Registration Certificate or updated Citizenship listing spouse (plus Spouse's Original Death Certificate if deceased) + old NID card + NPR 500 receipt.",
          },
          {
            field: "Permanent address update (Migration)",
            docs: "Original Migration Certificate (बसाइँसराइ), updated Citizenship + old NID card + NPR 500 receipt.",
          },
          {
            field: "Name, Surname, Parent's Name, or Date of Birth correction",
            docs: "Original Citizenship, Birth Registration / Academic Certificate / Passport, or Parent's Citizenship + NPR 500 receipt.",
          },
          {
            field: "Lost or Stolen Card",
            docs: "Original Citizenship, Police loss/theft report (as required by DAO) + NPR 500 receipt.",
          },
          {
            field: "Damaged / Unreadable Card",
            docs: "Original Citizenship, the damaged physical NID card + NPR 500 receipt.",
          },
        ],
      },
      submitOffice: {
        num: "05",
        id: "submit-office",
        title: "5. Submit Documents at the Concerned Office",
        subtitle: "In-person document verification and system update",
        paragraphs: [
          "Visit your nearest District Administration Office (DAO), Ilaka Administration Office, or NID unit in person with your filled Card Replacement Form, NPR 500 payment receipt/voucher, and all original supporting certificates.",
          "The authorized officer will verify your original documents and process the detail update and reprinting of your National ID card.",
        ],
      },
      importantNotes: {
        num: "06",
        id: "important-notes",
        title: "6. Important Information & Advice",
        subtitle: "Key reminders before submitting your application",
        points: [
          "Confirm with your concerned office whether online or offline payment applies before paying.",
          "Keep your NPR 500 bank voucher or online Payment Receipt safely.",
          "Always carry your Original Nepali Citizenship Certificate.",
          "Carry the original supporting certificate that proves every detail change you request.",
          "Be prepared to provide additional supporting documents if requested by the office.",
          "Double-check all entries on your Replacement Form before submission.",
        ],
        tipTitle: "Advice:",
        tipText:
          "If you discover an error or need to update personal information after receiving your card, follow the official office procedure with original supporting evidence.",
      },
      replacementForm: {
        num: "07",
        id: "card-replacement-form",
        title: "7. Official Card Replacement Form (Printable A4 Digital Format)",
        subtitle:
          "Exact 1-page A4 replica of 'राष्ट्रिय परिचयपत्रको लागि दरखास्त फाराम (कार्डको प्रतिलिपि फाराम)' — fill digitally, print on A4 paper, or download as PDF.",
      },
    },
    ctaTitle: "Related National ID Guides",
    ctaDesc:
      "Card not printed yet? See Update Before Printing (Schedule-8), check status on Citizen Portal, or download your eNID.",
    ctaBeforePrint: "Update Before Print (Schedule-8)",
    ctaStatus: "Check National ID Status",
    ctaEnid: "Download eNID Guide",
  },
};
