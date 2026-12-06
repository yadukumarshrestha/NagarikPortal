export const ENID_OFFICIAL_URLS = {
  portalNp: "https://citizenportal.donidcr.gov.np/np/check-national-id-number",
  portalEn: "https://citizenportal.donidcr.gov.np/en/check-national-id-number",
  citizenHome: "https://citizenportal.donidcr.gov.np/",
  manualPdf: "https://giwmscdnone.gov.np/media/pdf_upload/Manual-withOTP_q4p4emt.pdf",
};

export const nidDownloadEnidContent = {
  np: {
    backLabel: "राष्ट्रिय परिचयपत्र सेवामा फर्कनुहोस्",
    eyebrow: "राष्ट्रिय परिचयपत्र · eNID डाउनलोड गाइड (OTP प्रणाली)",
    title: "eNID (डिजिटल परिचयपत्र) कसरी डाउनलोड गर्ने? — आवश्यक विवरण र PDF पासवर्ड",
    subtitle:
      "राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग (DONIDCR) को आधिकारिक OTP म्यानुअलअनुसार नागरिक पोर्टलबाट मोबाइल OTP प्रमाणीकरण गरी पासवर्ड-सुरक्षित eNID कार्ड डाउनलोड गर्ने पूर्ण प्रक्रिया।",
    flowSteps: [
      "नागरिकता विवरण प्रविष्टि",
      "Captcha र Search",
      "मोबाइलमा ६ अंकको OTP",
      "eNID कार्ड PDF डाउनलोड",
      "पासवर्ड राखी PDF खोल्ने",
    ],
    tocTitle: "eNID डाउनलोड गाइड",
    portalCard: {
      kicker: "आधिकारिक सरकारी पोर्टल · OTP प्रमाणीकरण सहित",
      title: "DONIDCR Citizen Portal — Download Your eNID",
      desc: "विभागको नागरिक पोर्टल खोलेर नागरिकता र जन्ममिति विवरण प्रविष्ट गरी तुरुन्तै आफ्नो eNID कार्ड PDF डाउनलोड गर्नुहोस्।",
      ctaNp: "नेपाली पोर्टल खोल्नुहोस्",
      ctaEn: "English Portal",
      manualCta: "आधिकारिक OTP म्यानुअल (PDF)",
    },
    sections: {
      requirements: {
        num: "01",
        id: "requirements",
        title: "के-के आवश्यक पर्छ? (Requirements)",
        subtitle: "eNID डाउनलोड सुरु गर्नुअघि तयार राख्नुपर्ने पूर्वसर्त र विवरणहरू",
        prereqTitle: "पहिले नै पूरा हुनुपर्ने सर्तहरू",
        prereqs: [
          "बायोमेट्रिक दर्ता सम्पन्न भई राष्ट्रिय परिचय नम्बर (NIN) जारी भइसकेको हुनुपर्ने।",
          "दर्ता गर्दा प्रणालीमा लिंक गरिएको सक्रिय मोबाइल नम्बर (SMS बाट ६ अंकको OTP प्राप्त गर्न) साथमा हुनुपर्ने।",
          "विवरण हुबहु मिलाउनको लागि नेपाली नागरिकताको सक्कल प्रमाणपत्र अगाडि राख्नुपर्ने।",
        ],
        tableTitle: "पोर्टलमा भर्नुपर्ने ५ मुख्य विवरण",
        headers: ["विवरण (Field)", "कसरी भर्ने?"],
        rows: [
          [
            "पूरा नाम (नेपालीमा)",
            "सक्कल नागरिकता प्रमाणपत्रमा उल्लेख भएअनुसार देवनागरी Unicode मा लेख्ने।",
          ],
          [
            "पूरा नाम (अंग्रेजीमा)",
            "नागरिकता वा बायोमेट्रिक दर्ता रसिदमा भएको ठ्याक्कै English हिज्जेअनुसार लेख्ने।",
          ],
          [
            "जन्ममिति (वि.सं. / BS)",
            "नागरिकतामा उल्लेख भएको विक्रम संवत् जन्ममिति (YYYY-MM-DD ढाँचामा) राख्ने।",
          ],
          [
            "नागरिकता जारी मिति",
            "नागरिकता प्रमाणपत्र जारी भएको मिति (जन्ममिति र जारी मिति नझुक्किनुहोस्)।",
          ],
          [
            "Captcha कोड",
            "स्क्रिनमा देखिएको सुरक्षा अक्षर/अंक ठीकसँग भरेर Search थिच्ने।",
          ],
        ],
      },
      steps: {
        num: "02",
        id: "download-steps",
        title: "चरणबद्ध eNID डाउनलोड प्रक्रिया (Step-by-Step)",
        subtitle: "आधिकारिक Manual-withOTP अनुसार ६ सजिला चरणहरू",
        list: [
          {
            title: "आधिकारिक Citizen Portal खोल्नुहोस्",
            text: "माथिको 'नेपाली पोर्टल खोल्नुहोस्' वा citizenportal.donidcr.gov.np मा गएर 'Download Your eNID' / 'राष्ट्रिय परिचय नम्बर खोजी' विकल्प छनोट गर्नुहोस्।",
          },
          {
            title: "नागरिकता विवरण र Captcha भरेर Search गर्नुहोस्",
            text: "पूरा नाम (नेपाली), पूरा नाम (अंग्रेजी), जन्ममिति (वि.सं.), नागरिकता जारी मिति र Captcha प्रविष्ट गरी Search / खोज्नुहोस् बटन थिच्नुहोस्।",
          },
          {
            title: "मोबाइलमा ६ अंकको OTP प्राप्त गर्नुहोस्",
            text: "विवरण मिलेपछि दर्ता गर्दा राखिएको मोबाइल नम्बरमा SMS बाट ६ अंकको OTP आउँछ। तुरुन्त नआएमा 'Resend OTP / OTP पुनः पठाउनुहोस्' थिच्नुहोस्।",
          },
          {
            title: "OTP प्रविष्ट गरी प्रमाणित गर्नुहोस्",
            text: "मोबाइलमा आएको ६ अंकको OTP कोड बक्समा राखेर 'Verify OTP / OTP प्रमाणित गर्नुहोस्' बटनमा क्लिक गर्नुहोस्।",
          },
          {
            title: "स्क्रिनमा देखिएको विवरण र फोटो रुजु गर्नुहोस्",
            text: "OTP प्रमाणित भएपछि स्क्रिनमा तपाईंको फोटो, राष्ट्रिय परिचय नम्बर (NIN) र व्यक्तिगत विवरण खुल्छ।",
          },
          {
            title: "Download Card थिचेर PDF सेभ गर्नुहोस्",
            text: "'Download Card / कार्ड डाउनलोड गर्नुहोस्' मा क्लिक गरी फाइल डाउनलोड गर्नुहोस्। यो PDF सुरक्षाका लागि पासवर्डले लक गरिएको हुन्छ।",
          },
        ],
        note: "OTP बिना eNID डाउनलोड हुँदैन; सुरक्षाको लागि प्रत्येक पटक दर्ता भएको मोबाइल नम्बरमा पठाइएको OTP अनिवार्य प्रमाणित गर्नुपर्छ।",
      },
      password: {
        num: "03",
        id: "pdf-password",
        title: "डाउनलोड भएको PDF खोल्ने पासवर्ड (Password Format)",
        subtitle: "eNID PDF फाइल खोल्दा माग्ने पासवर्ड बनाउने आधिकारिक सूत्र र क्याल्कुलेटर",
        ruleTitle: "आधिकारिक पासवर्ड नियम",
        ruleDesc:
          "अंग्रेजी पहिलो नामको सुरुका ४ अक्षर (CAPITAL letters मा) + जन्म वर्ष वि.सं. (YYYY को ४ अंक) सँगै जोडेर राख्नुहोस्।",
        exampleLabel: "उदाहरण:",
        exampleDetail:
          "यदि नाम RAMESH र जन्ममिति (वि.सं.) 2050-01-01 छ भने पासवर्ड: RAME2050 हुन्छ।",
        calcTitle: "आफ्नो eNID PDF पासवर्ड जाँच गर्नुहोस्",
        nameLabel: "अंग्रेजी पूरा नाम / पहिलो नाम",
        namePlaceholder: "उदाहरण: Ramesh Thapa",
        yearLabel: "जन्म वर्ष (वि.सं. YYYY)",
        yearPlaceholder: "उदाहरण: 2050",
        resultLabel: "तपाईंको PDF पासवर्ड:",
        copyBtn: "Password Copy",
        copiedBtn: "कपी भयो!",
        shortNameNote:
          "नोट: यदि तपाईंको नाममा ४ भन्दा कम अक्षर छन् भने उपलब्ध अक्षर र बीचको नाम/थरको अक्षर मिलेर ४ अक्षर र जन्म वर्ष मिलाएर प्रयास गर्नुहोस्।",
      },
      troubleshooting: {
        num: "04",
        id: "troubleshooting",
        title: "समस्या आएमा के गर्ने? (Troubleshooting)",
        subtitle: "विवरण नभेटीएमा वा OTP नआएमा अपनाउनुपर्ने समाधान",
        items: [
          {
            title: "Data Not Found / विवरण फेला परेन भनेमा",
            text: "नेपाली Unicode हिज्जे (ह्रस्व/दीर्घ, खुट्टा काटेको अक्षर), अंग्रेजी Spelling, वि.सं. जन्ममिति वा नागरिकता जारी मिति सक्कल नागरिकतासँग ठ्याक्कै मिलेको जाँच गर्नुहोस्। सानो गल्तीले पनि रेकर्ड देखिँदैन।",
          },
          {
            title: "मोबाइलमा OTP नआएमा वा नम्बर फेरिएमा",
            text: "OTP प्रणालीले बायोमेट्रिक दर्ता गर्दा राखिएको मोबाइल नम्बरमा मात्र पठाउँछ। सिम बन्द भएको, हराएको वा दर्ता गर्दा नम्बर नराखिएको भए जिल्ला प्रशासन कार्यालय (DAO) वा स्थानीय NID एकाइमा गई मोबाइल नम्बर अद्यावधिक गर्नुपर्छ।",
          },
          {
            title: "भौतिक कार्ड र eNID बीचको फरक",
            text: "eNID भौतिक स्मार्ट कार्ड छपाइ भएर हातमा नआउन्जेल आधिकारिक पहिचान र NIN प्रमाणको रूपमा प्रयोग गर्न सकिने डिजिटल रूप हो। भौतिक कार्ड छापिएपछि तोकिएको कार्यालयबाट संकलन गर्नुपर्छ।",
          },
        ],
      },
    },
    ctaTitle: "अवस्था जाँच वा नयाँ दर्ता सम्बन्धी गाइड",
    ctaDesc: "आफ्नो कार्ड छापियो कि छापिएन हेर्न Status Check गाइड वा आवश्यक कागजातको सूची हेर्नुहोस्।",
    ctaStatus: "कार्डको अवस्था जाँच (Status Check)",
    ctaDocs: "आवश्यक कागजातहरू",
  },
  en: {
    backLabel: "Back to National ID Services",
    eyebrow: "National ID · eNID Download Guide (OTP Manual)",
    title: "How to Download eNID Card Online — Requirements, OTP & PDF Password",
    subtitle:
      "Complete step-by-step guide based on the official DONIDCR OTP User Manual to retrieve your provisional digital National ID (eNID) card from the Citizen Portal.",
    flowSteps: [
      "Enter Citizenship Details",
      "Captcha & Search",
      "6-Digit SMS OTP",
      "Download eNID PDF",
      "Unlock with Password",
    ],
    tocTitle: "eNID Download Sections",
    portalCard: {
      kicker: "Official Government Portal · With SMS OTP Verification",
      title: "DONIDCR Citizen Portal — Download Your eNID",
      desc: "Open the official Citizen Portal, verify your identity with your citizenship details and mobile OTP, and download your eNID card PDF.",
      ctaNp: "Open Nepali Portal",
      ctaEn: "Open English Portal",
      manualCta: "Official OTP Manual (PDF)",
    },
    sections: {
      requirements: {
        num: "01",
        id: "requirements",
        title: "Requirements Before You Start",
        subtitle: "Prerequisites and exact form fields needed on the portal",
        prereqTitle: "Mandatory Prerequisites",
        prereqs: [
          "Biometric enrollment must be completed and your National Identity Number (NIN) must already be generated.",
          "Access to the active mobile number registered during your NID biometric enrollment (to receive the 6-digit OTP via SMS).",
          "Keep your original Nepali Citizenship Certificate handy to enter matching spelling and Bikram Sambat (B.S.) dates.",
        ],
        tableTitle: "5 Required Details on the Portal",
        headers: ["Field", "How to Enter"],
        rows: [
          [
            "Full Name (Nepali)",
            "Enter in Devanagari Unicode exactly matching your citizenship certificate.",
          ],
          [
            "Full Name (English)",
            "Enter the exact English spelling printed on your citizenship or enrollment slip.",
          ],
          [
            "Date of Birth (B.S.)",
            "Your Bikram Sambat birth date in YYYY-MM-DD format as recorded on citizenship.",
          ],
          [
            "Citizenship Issue Date",
            "Bikram Sambat issue date from your citizenship certificate (do not confuse with DOB).",
          ],
          [
            "Captcha Code",
            "Type the security verification characters displayed on screen before clicking Search.",
          ],
        ],
      },
      steps: {
        num: "02",
        id: "download-steps",
        title: "Step-by-Step eNID Download Process",
        subtitle: "6 official steps following the DONIDCR Manual-withOTP guide",
        list: [
          {
            title: "Open the Official Citizen Portal",
            text: "Go to citizenportal.donidcr.gov.np using the portal button above and select 'Download Your eNID' / 'Check National ID Number'.",
          },
          {
            title: "Enter Citizenship Details & Captcha",
            text: "Fill in Full Name (Nepali & English), DOB (B.S.), Citizenship Issue Date, and the Captcha code, then click Search.",
          },
          {
            title: "Receive the 6-Digit SMS OTP",
            text: "Once your record matches, a 6-digit OTP is sent via SMS to your registered mobile number. Use 'Resend OTP' if it does not arrive within a minute.",
          },
          {
            title: "Verify the OTP Code",
            text: "Type the 6-digit OTP into the verification field on screen and click 'Verify OTP'.",
          },
          {
            title: "Review Your Profile & Photo",
            text: "After verification, your photograph, National Identity Number (NIN), and details appear on screen.",
          },
          {
            title: "Click 'Download Card' to Save PDF",
            text: "Click 'Download Card' to save the password-protected eNID PDF file to your phone or computer.",
          },
        ],
        note: "eNID cannot be downloaded without OTP verification. Every download request requires confirming the SMS OTP sent to your registered mobile number.",
      },
      password: {
        num: "03",
        id: "pdf-password",
        title: "eNID PDF Password Format & Helper",
        subtitle: "How to unlock your downloaded password-protected eNID PDF file",
        ruleTitle: "Official Password Formula",
        ruleDesc:
          "First 4 letters of your English name in CAPITAL letters + your 4-digit Bikram Sambat (B.S.) birth year (YYYY).",
        exampleLabel: "Example:",
        exampleDetail:
          "If your name is RAMESH and your B.S. Date of Birth is 2050-01-01, your PDF password is: RAME2050.",
        calcTitle: "Check Your eNID PDF Password",
        nameLabel: "Your English Full Name / First Name",
        namePlaceholder: "Example: Ramesh Thapa",
        yearLabel: "Birth Year (B.S. YYYY)",
        yearPlaceholder: "Example: 2050",
        resultLabel: "Your PDF Password:",
        copyBtn: "Copy Password",
        copiedBtn: "Copied!",
        shortNameNote:
          "Note: If your first name has fewer than 4 letters, the portal takes the first 4 alphabetic characters from your full name followed by the 4-digit B.S. year.",
      },
      troubleshooting: {
        num: "04",
        id: "troubleshooting",
        title: "Common Issues & Solutions",
        subtitle: "What to do if records are not found or OTP does not arrive",
        items: [
          {
            title: "Record Not Found / Mismatch",
            text: "Double-check Nepali Unicode spelling, English spelling, B.S. Date of Birth, and Citizenship Issue Date against your original citizenship certificate. Even a single character mismatch prevents the OTP prompt.",
          },
          {
            title: "OTP Not Received or Old Mobile Number",
            text: "The OTP goes strictly to the mobile number saved during biometric enrollment. If that SIM is lost or no number was linked, visit your District Administration Office (DAO) or local NID branch to update your phone number.",
          },
          {
            title: "Using Provisional eNID vs Physical Card",
            text: "The downloaded eNID serves as a valid provisional digital ID showing your NIN until you collect the printed physical card from your designated distribution office.",
          },
        ],
      },
    },
    ctaTitle: "Check Card Printing Status or New Registration",
    ctaDesc: "Track whether your physical card is printed or view the required documents guide.",
    ctaStatus: "Check National ID Status",
    ctaDocs: "Required Documents",
  },
};
