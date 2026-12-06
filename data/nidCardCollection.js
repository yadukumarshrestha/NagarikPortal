export const CARD_STATUS_PORTAL = {
  np: "https://citizenportal.donidcr.gov.np/np/check-nid-card-status",
  en: "https://citizenportal.donidcr.gov.np/en/check-nid-card-status",
};

export const nidCardCollectionContent = {
  np: {
    backLabel: "राष्ट्रिय परिचयपत्र सेवामा फर्कनुहोस्",
    eyebrow: "राष्ट्रिय परिचयपत्र · कार्ड सङ्कलन गाइड",
    title: "राष्ट्रिय परिचयपत्रको कार्ड लिने प्रक्रिया (Card Collection Process)",
    subtitle:
      "तपाईंको राष्ट्रिय परिचयपत्र कार्ड प्रिन्ट भएर आएपछि अवस्था जाँच गर्ने, कहाँबाट कार्ड लिने र कार्यालय जाँदा साथमा लैजानुपर्ने कागजातको पूरा विवरण।",
    flowSteps: [
      "अवस्था जाँच (RSN + Captcha)",
      "SMS सूचना पुष्टि",
      "कार्यालय पहिचान",
      "आवश्यक कागजात तयारी",
      "स्वयं उपस्थित भई कार्ड बुझ्ने",
    ],
    tocTitle: "कार्ड लिने प्रक्रिया",
    sections: {
      verify: {
        num: "01",
        id: "check-ready",
        title: "१. कार्ड तयार भयो कि भएन जाँच गर्ने",
        subtitle:
          "सबैभन्दा पहिले सेवाग्राहीको कार्ड प्रिन्ट भएर सम्बन्धित कार्यालयमा आइपुगेको छ कि छैन जाँच गर्नुपर्छ।",
        stepsTitle: "जाँच गर्ने प्रक्रिया",
        steps: [
          "NID Card Status Check पोर्टल खोल्ने।",
          "आवेदन स्लिपमा भएको Request Number (RSN) प्रविष्ट गर्ने।",
          "स्क्रिनमा देखिएको Captcha कोड भरेर Search गर्ने।",
          "दर्ता गर्दा दिइएको मोबाइलमा कार्ड तयार भएको SMS आएको छ कि छैन जाँच गर्ने।",
        ],
        portalCta: "NID Card Status Check खोल्नुहोस्",
        statusGuideCta: "पूरा Status Check र SMS 30001 गाइड",
        note: "कार्ड छपाइ भई सम्बन्धित वितरण केन्द्रमा पुगेपछि सामान्यतया दर्ता गरिएको मोबाइल नम्बरमा SMS आउँछ।",
      },
      where: {
        num: "02",
        id: "collection-office",
        title: "२. कहाँबाट कार्ड लिने?",
        subtitle: "कार्ड तयार भएपछि SMS आउँछ — आवेदन दिएको स्थान र SMS निर्देशनअनुसार कार्ड लिनुपर्छ",
        headers: ["आवेदन दिएको स्थान", "कार्ड प्राप्त गर्ने स्थान"],
        rows: [
          ["जिल्ला प्रशासन कार्यालय (DAO)", "सम्बन्धित जिल्ला प्रशासन कार्यालय"],
          ["इलाका प्रशासन कार्यालय", "सम्बन्धित वितरण केन्द्रको निर्देशनअनुसार"],
          [
            "स्थानीय तह / वडा दर्ता केन्द्र",
            "SMS मा उल्लेख भएको स्थान वा सम्बन्धित जिल्ला प्रशासन कार्यालयको निर्देशनअनुसार",
          ],
        ],
        note: "SMS मा उल्लेख भएको कार्यालय, कोठा वा वितरण तालिका एकपटक राम्रोसँग पढेर मात्र कार्यालय जानुहोस्।",
      },
      checklist: {
        num: "03",
        id: "collection-checklist",
        title: "३. कार्ड लिन जाँदा आवश्यक कागजात",
        subtitle: "कार्यालय हिँड्नुअघि तलको Card Collection Checklist पूरा गर्नुहोस्",
        checklistTitle: "Card Collection Checklist",
        hint: "साथमा तयार भइसकेका बुँदामा क्लिक गरी टिक लगाउनुहोस्",
        readyLabel: "तयार",
        resetLabel: "रिसेट",
        items: [
          "सेवाग्राही स्वयं उपस्थित हुने।",
          "राष्ट्रिय परिचयपत्रको Confirmation Page / दर्ता स्लिप।",
          "कार्ड तयार भएको SMS।",
          "सक्कल नागरिकता प्रमाणपत्र।",
          "आवश्यक परे आवेदन नम्बर वा NIN विवरण।",
        ],
        note: "भौतिक कार्ड बुझ्दा बायोमेट्रिक वा व्यक्तिगत पहिचान रुजु गर्नुपर्ने हुनाले सेवाग्राही स्वयं उपस्थित हुनुपर्छ।",
      },
    },
    ctaTitle: "भौतिक कार्ड आइसकेको छैन वा अन्य जानकारी चाहिन्छ?",
    ctaDesc:
      "कार्ड नआउन्जेल डिजिटल eNID डाउनलोड गर्न, अवस्था जाँच गर्न वा नयाँ दर्ता गाइड हेर्न सक्नुहुन्छ।",
    ctaEnid: "Download eNID गाइड",
    ctaStatus: "अवस्था जाँच (Status Check)",
    ctaNewReg: "नयाँ दर्ता गाइड र फाराम",
  },
  en: {
    backLabel: "Back to National ID Services",
    eyebrow: "National ID · Physical Card Pickup Guide",
    title: "National ID Card Collection Process",
    subtitle:
      "How to verify if your printed National ID card has arrived at the office, where to pick it up, and the required checklist to carry.",
    flowSteps: [
      "Verify Status (RSN + Captcha)",
      "Check Readiness SMS",
      "Confirm Pickup Office",
      "Prepare Originals & Slip",
      "Appear in Person & Collect",
    ],
    tocTitle: "Collection Sections",
    sections: {
      verify: {
        num: "01",
        id: "check-ready",
        title: "1. Verify Whether Your Card Is Ready",
        subtitle:
          "First confirm that your National ID card has been printed and dispatched to your respective office.",
        stepsTitle: "How to verify before visiting",
        steps: [
          "Open the official NID Card Status Check portal.",
          "Enter your 16-digit Request Number (RSN) from your enrollment slip.",
          "Fill in the Captcha code and click Search.",
          "Check your registered mobile phone for any card-readiness SMS notification.",
        ],
        portalCta: "Open NID Card Status Check",
        statusGuideCta: "Full Status Check & SMS 30001 Guide",
        note: "Once your card is printed and ready for handover, an SMS notification is sent to your registered mobile number.",
      },
      where: {
        num: "02",
        id: "collection-office",
        title: "2. Where to Collect the Card?",
        subtitle: "Pick up your card from the office indicated in your SMS or based on where you applied",
        headers: ["Where You Applied", "Where to Collect Card"],
        rows: [
          ["District Administration Office (DAO)", "Concerned District Administration Office (DAO)"],
          ["Area Administration Office (Ilaka)", "As instructed by the concerned distribution center"],
          [
            "Local Level / Ward Enrollment Camp",
            "Location specified in SMS or as directed by your DAO",
          ],
        ],
        note: "Check the office name, counter details, or schedule mentioned in the readiness SMS before visiting.",
      },
      checklist: {
        num: "03",
        id: "collection-checklist",
        title: "3. Required Documents for Card Collection",
        subtitle: "Complete this interactive Card Collection Checklist before leaving for the office",
        checklistTitle: "Card Collection Checklist",
        hint: "Tick off each requirement as you prepare it",
        readyLabel: "ready",
        resetLabel: "Reset",
        items: [
          "Applicant must appear in person.",
          "National ID Confirmation Page / Biometric enrollment slip.",
          "Card readiness SMS notification.",
          "Original Nepali Citizenship Certificate.",
          "Application Number or NIN details if requested.",
        ],
        note: "Personal attendance is mandatory because biometric or identity verification may be required during card handover.",
      },
    },
    ctaTitle: "Card Still Pending or Need Digital Copy First?",
    ctaDesc:
      "Download your provisional eNID via OTP, re-check card printing status, or review registration guides.",
    ctaEnid: "Download eNID Guide",
    ctaStatus: "Check National ID Status",
    ctaNewReg: "New Registration & Forms",
  },
};
