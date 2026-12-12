export const NOT_PRINTED_PORTAL_URLS = {
  citizenPortalNp: "https://citizenportal.donidcr.gov.np/np/check-nid-card-status",
  citizenPortalEn: "https://citizenportal.donidcr.gov.np/en/check-nid-card-status",
};

export const nidCardNotPrintedContent = {
  np: {
    backLabel: "राष्ट्रिय परिचयपत्र सेवामा फर्कनुहोस्",
    eyebrow: "राष्ट्रिय परिचयपत्र · कार्ड नछापिएमा वा अड्किएमा",
    title: "यदि राष्ट्रिय परिचयपत्रको कार्ड छापिएको छैन भने के गर्ने?",
    subtitle:
      "यदि तपाईंको राष्ट्रिय परिचयपत्र (National ID Card) अझै छापिएको छैन भने सबैभन्दा पहिले आफ्नो कार्डको हालको अवस्था बुझ्नुहोस्। कार्ड नछापिएको कारण तपाईंले विवरण दर्ता गराएको स्थान र कार्डको Status अनुसार फरक हुन सक्छ।",
    flowSteps: [
      "दर्ता स्थान पहिचान",
      "Citizen Portal मा Status जाँच",
      "Status अनुसार कदम चाल्ने",
      "Rejected भए सक्कल कागजात र फाराम",
      "कार्ड छपाइ / सङ्कलन",
    ],
    tocTitle: "समाधानका उपायहरू",
    sections: {
      mobileTeam: {
        num: "01",
        id: "mobile-team",
        title: "१. घुम्ती टोलीमार्फत विवरण दर्ता गराउनुभएको भए",
        subtitle: "वडा वा टोलमा आएको Mobile Enrollment Team बाट दर्ता भएको अवस्था",
        paragraphs: [
          "यदि तपाईंले घुम्ती टोली (Mobile Enrollment Team) मार्फत राष्ट्रिय परिचयपत्रको विवरण दर्ता गराउनुभएको हो भने कार्ड वितरणका लागि पुनः घुम्ती टोली आउने व्यवस्था हुन सक्छ।",
          "त्यसैले सम्बन्धित स्थानमा घुम्ती टोलीमार्फत कार्ड वितरण हुने जानकारी स्थानीय प्रशासन, वडा कार्यालय वा विभागको टोल फ्री नम्बर ११४७ (1147) मा फोन गरी लिनुहोस्।",
        ],
      },
      officeTeam: {
        num: "02",
        id: "office-enrollment",
        title: "२. जिल्ला प्रशासन कार्यालय, इलाका प्रशासन कार्यालय वा राष्ट्रिय परिचयपत्र एकाइमा विवरण दर्ता गराउनुभएको भए",
        subtitle: "स्थायी दर्ता एकाइबाट विवरण बुझाएको कति समयमा कार्ड आउँछ?",
        paragraphs: [
          "यदि तपाईंले भर्खरै मात्र राष्ट्रिय परिचयपत्रका लागि विवरण दर्ता गराउनुभएको हो भने कार्ड छपाइ तथा वितरण प्रक्रियामा केही समय लाग्न सक्छ।",
          "तर विवरण दर्ता गराएको १–२ वर्ष वा सोभन्दा बढी समय भइसक्दा पनि कार्ड प्राप्त गर्नुभएको छैन भने तुरुन्त आफ्नो कार्डको हालको अवस्था जाँच गर्नुहोस् वा विभागको टोल फ्री नम्बर ११४७ मा बुझ्नुहोस्।",
        ],
      },
      statusCheck: {
        num: "03",
        id: "check-status",
        title: "३. आफ्नो राष्ट्रिय परिचयपत्रको Status कसरी जाँच गर्ने?",
        subtitle: "राष्ट्रिय परिचयपत्रको कार्ड छपाइको अवस्था थाहा पाउन विभागको Citizen Portal प्रयोग गर्न सकिन्छ।",
        portalKicker: "आधिकारिक पोर्टल · DONIDCR Citizen Portal",
        portalTitle: "Citizen Portal मा कार्डको Status जाँच गर्नुहोस्",
        portalDesc:
          "आफ्नो Request Number (RSN) वा National Identity Number (NIN) र Captcha प्रविष्ट गरी कार्ड उत्पादनको हालको अवस्था हेर्नुहोस्।",
        btnNp: "Citizen Portal खोल्नुहोस् (नेपाली)",
        btnEn: "Open Citizen Portal (English)",
        btnGuide: "पूरा Status Check र SMS गाइड",
        casesIntro: "Status मा देखिने अवस्थाअनुसार निम्न प्रक्रिया अपनाउनुहोस्:",
        cases: [
          {
            code: "A. Plan for Production",
            tone: "plan",
            title: "छपाइका लागि योजनामा रहेको अवस्था",
            desc: "यदि तपाईंको Status मा Plan for Production देखिएको छ भने तपाईंको कार्ड छपाइका लागि योजनामा रहेको बुझिन्छ। अर्थात् कार्ड उत्पादन प्रक्रियामा लैजाने योजना बनेको छ। केही समय प्रतीक्षा गर्नुहोस् र पछि पुनः Status जाँच गर्नुहोस्।",
            actionType: "status",
            actionLabel: "Status पुनः जाँच गर्ने तरिका हेर्नुहोस्",
          },
          {
            code: "B. Not Approved / Terminated",
            tone: "rejected",
            title: "विवरण सच्याउन वा फाराम पेश गर्नुपर्ने अवस्था",
            desc: "यदि Status मा Not Approved वा Terminated (Rejected) देखिएको छ भने आफ्नो सक्कल नागरिकता र सच्याउनुपर्ने विवरण प्रमाणित गर्ने सक्कल कागजात लिएर नजिकको जिल्ला प्रशासन कार्यालय, इलाका प्रशासन कार्यालय वा राष्ट्रिय परिचयपत्र एकाइमा सम्पर्क गर्नुहोस् र तलको फाराम भरी पेश गर्नुहोस्।",
            actionType: "form",
            actionLabel: "डिजिटल कार्ड परिवर्तन फाराम (A4) भर्नुहोस्",
            secondaryActionHref: "#rejected-required-docs",
            secondaryActionLabel: "चाहिने सक्कल कागजात हेर्नुहोस्",
          },
          {
            code: "C. Receive at Delivery Location",
            tone: "ready",
            title: "कार्ड तयार भई कार्यालयमा आइपुगेको अवस्था",
            desc: "यदि Status मा Receive at Delivery Location देखिएको छ भने तपाईंको कार्ड छपाइ भइसकेको र तपाईंले राष्ट्रिय परिचयपत्रका लागि विवरण दर्ता गराएको सम्बन्धित कार्यालयमा आइपुगेको बुझिन्छ। अब सम्बन्धित व्यक्ति स्वयं उपस्थित भई कार्ड सङ्कलन गर्न सक्नुहुन्छ।",
            actionType: "collect",
            actionLabel: "Card Collection Process र आवश्यक कागजात हेर्नुहोस्",
          },
        ],
        warningTitle: "महत्त्वपूर्ण सुझाव:",
        warningText:
          "कार्डको Status नहेरी अनावश्यक रूपमा पुनः विवरण दर्ता नगराउनुहोस्। पहिले Citizen Portal बाट आफ्नो कार्डको अवस्था जाँच गर्नुहोस् र देखिएको Status अनुसार सम्बन्धित कार्यालयमा सम्पर्क गर्नुहोस्।",
      },
      requiredDocs: {
        num: "04",
        id: "rejected-required-docs",
        title: "४. कार्ड Rejected / Not Approved भएमा वा विवरण सच्याउन (Edit) परेमा चाहिने कागजात",
        subtitle:
          "Rejected वा विवरण फरक परेको अवस्थामा आफ्नै सक्कल नागरिकता र जुन विवरण सच्याउनुपर्ने हो त्यही प्रमाणित गर्ने सक्कल कागजात अनिवार्य साथमा लैजानुपर्छ।",
        mandatoryTitle: "सबै आवेदकका लागि अनिवार्य कागजात",
        mandatoryItems: [
          "आफ्नै सक्कल नेपाली नागरिकता प्रमाणपत्र (Original Citizenship Certificate) — अनिवार्य।",
          "भरिएको राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम (Card Rejection Form) — तलको डिजिटल A4 फाराम प्रिन्ट गरी पेश गर्न सकिने।",
          "पहिले दर्ता गर्दा पाएको Confirmation Page / दर्ता स्लिप र Application No. वा NIN नम्बर (उपलब्ध भएमा)।",
        ],
        editIntro:
          "विवरण सच्याउन (Edit / Change गर्न) परेमा — के सच्याउने हो त्यहीअनुसारको सक्कल प्रमाणपत्र:",
        tableHeaders: ["कुन विवरण सच्याउन / Edit गर्न परेको हो?", "चाहिने सक्कल प्रमाणपत्र / कागजात (Original Document)"],
        editRows: [
          {
            field: "श्रीमती / श्रीमान्को नाम वा मृत्यु विवरण सच्याउनुपर्ने भएमा",
            docs: "श्रीमती (वा श्रीमान्) को सक्कल नागरिकता प्रमाणपत्र र सक्कल विवाह दर्ता प्रमाणपत्र (वा नाता प्रमाणित)। श्रीमान् वा श्रीमतीको मृत्यु भइसकेको भए सक्कल मृत्यु दर्ता प्रमाणपत्र (Death Certificate) र विवाह दर्ता अनिवार्य।",
          },
          {
            field: "आफ्नो नाम, थर वा हिज्जे (Spelling) फरक परेमा",
            docs: "आफ्नै सक्कल नागरिकता प्रमाणपत्र (र अंग्रेजी नाम/थर मिलाउनुपरे राहदानी वा शैक्षिक प्रमाणपत्रको सक्कल प्रति)।",
          },
          {
            field: "बुबा वा आमाको नाम सच्याउनुपर्ने भएमा",
            docs: "आफ्नै सक्कल नागरिकता तथा बुबा/आमाको सक्कल नागरिकता प्रमाणपत्र (वा जन्म दर्ता / वडाको आधिकारिक प्रमाण)।",
          },
          {
            field: "जन्ममिति (Date of Birth) फरक परेमा",
            docs: "सक्कल जन्म दर्ता प्रमाणपत्र, शैक्षिक प्रमाणपत्र (SEE/SLC वा सोसरह) वा राहदानी।",
          },
          {
            field: "स्थायी ठेगाना परिवर्तन वा सच्याउनुपर्ने भएमा",
            docs: "सक्कल बसाइँसराइ प्रमाणपत्र (Migration Certificate) र अद्यावधिक ठेगाना खुलेको नागरिकता।",
          },
          {
            field: "अन्य कुनै विवरण परिवर्तन गर्नुपरेमा",
            docs: "जे विवरण सच्याउनुपर्ने हो सोही परिवर्तनलाई प्रमाणित गर्ने सम्बद्ध आधिकारिक सक्कल कागजात।",
          },
        ],
        noteTitle: "सक्कल प्रति अनिवार्य:",
        noteText:
          "कार्यालयमा रुजु (Verification) का लागि सबै सम्बन्धित कागजातको सक्कल प्रति (Original) अनिवार्य साथमा बोक्नुहोस् (साथै आवश्यक परे पेश गर्न १-१ प्रति फोटोकपी पनि राख्नुहोस्)।",
      },
      rejectionForm: {
        num: "05",
        id: "card-rejection-form",
        title: "५. Not Approved / Terminated भएमा भर्नुपर्ने फाराम (A4 डिजिटल ढाँचा)",
        subtitle:
          "कार्ड बनेको तर जारी नभएको वा विवरण फरक परेको अवस्थामा विवरण सच्याई नयाँ कार्ड जारी गर्न पेश गरिने आधिकारिक 'राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम (Card Rejection Form)'।",
      },
    },
    ctaTitle: "अन्य राष्ट्रिय परिचयपत्र सेवाहरू",
    ctaDesc:
      "कार्ड तयार भइसकेको भए कार्ड लिने प्रक्रिया हेर्नुहोस्, वा डिजिटल प्रति चाहिएमा eNID डाउनलोड गाइड हेर्नुहोस्।",
    ctaCollect: "कार्ड लिने प्रक्रिया",
    ctaEnid: "Download eNID गाइड",
    ctaStatus: "अवस्था जाँच (Status Check)",
  },
  en: {
    backLabel: "Back to National ID Services",
    eyebrow: "National ID · Card Printing Pending or Rejected",
    title: "What to Do If Your National ID Card Is Not Printed?",
    subtitle:
      "If your physical National ID card has not been printed yet, check your current application status first. The next step depends on where you enrolled and what status appears on the portal.",
    flowSteps: [
      "Identify Enrollment Center",
      "Check Status on Citizen Portal",
      "Follow Status Result",
      "Carry Original Docs & Form",
      "Wait or Collect Printed Card",
    ],
    tocTitle: "Resolution Steps",
    sections: {
      mobileTeam: {
        num: "01",
        id: "mobile-team",
        title: "1. If You Enrolled Through a Mobile Enrollment Team (Ghumti Toli)",
        subtitle: "Registration done at ward or community camps",
        paragraphs: [
          "If your biometric details were collected by a Mobile Enrollment Team (घुम्ती टोली), another mobile distribution team may revisit your area to hand over printed cards.",
          "Contact your local Ward Office, Municipality, or call DONIDCR's toll-free helpline at 1147 to confirm when mobile card distribution is scheduled in your area.",
        ],
      },
      officeTeam: {
        num: "02",
        id: "office-enrollment",
        title: "2. If You Enrolled at DAO, Ilaka Office, or Permanent NID Unit",
        subtitle: "Standard printing timeline vs long pending applications",
        paragraphs: [
          "If you applied recently, card printing and dispatch naturally take some processing time.",
          "However, if it has already been 1–2 years or longer since enrollment and you still have not received your card, immediately verify your card status online or call DONIDCR toll-free at 1147.",
        ],
      },
      statusCheck: {
        num: "03",
        id: "check-status",
        title: "3. How to Check Your National ID Status?",
        subtitle: "Use the official DONIDCR Citizen Portal to track your card production status.",
        portalKicker: "Official Portal · DONIDCR Citizen Portal",
        portalTitle: "Check Card Status on Citizen Portal",
        portalDesc:
          "Enter your 16-digit Request Number (RSN) or 10-digit NIN along with the Captcha to view your real-time card production status.",
        btnNp: "Open Citizen Portal (Nepali)",
        btnEn: "Open Citizen Portal (English)",
        btnGuide: "Full Status Check & SMS Guide",
        casesIntro: "Follow the specific step based on the status displayed on screen:",
        cases: [
          {
            code: "A. Plan for Production",
            tone: "plan",
            title: "Card Is Queued for Printing",
            desc: "If the status shows 'Plan for Production', your card is approved and scheduled to enter the printing queue. Wait for printing to complete and check status again later.",
            actionType: "status",
            actionLabel: "View Status Tracking Guide",
          },
          {
            code: "B. Not Approved / Terminated",
            tone: "rejected",
            title: "Correction / Card Rejection Form Required",
            desc: "If the status shows 'Not Approved' or 'Terminated' (Rejected), visit your nearest DAO, Ilaka Administration Office, or NID unit with your Original Citizenship Certificate, original supporting proof for any details you need to edit, and the filled Card Rejection Form below.",
            actionType: "form",
            actionLabel: "Fill Digital A4 Card Rejection Form",
            secondaryActionHref: "#rejected-required-docs",
            secondaryActionLabel: "View Required Original Documents",
          },
          {
            code: "C. Receive at Delivery Location",
            tone: "ready",
            title: "Card Printed & Arrived at Pickup Office",
            desc: "If the status shows 'Receive at Delivery Location', your card has been printed and has arrived at the office where you registered. You may now visit in person to collect your card.",
            actionType: "collect",
            actionLabel: "View Card Collection Process & Checklist",
          },
        ],
        warningTitle: "Important Advice:",
        warningText:
          "Do NOT re-register or submit a new enrollment without checking your status first. Always verify your status on the Citizen Portal and coordinate with the concerned office accordingly.",
      },
      requiredDocs: {
        num: "04",
        id: "rejected-required-docs",
        title: "4. Required Documents If Card Is Rejected / Details Need Editing",
        subtitle:
          "Always carry your own Original Nepali Citizenship Certificate plus the specific original supporting document proving whatever detail you want to correct or edit.",
        mandatoryTitle: "Mandatory Documents for All Rejected / Correction Cases",
        mandatoryItems: [
          "Applicant's Original Nepali Citizenship Certificate (आफ्नै सक्कल नेपाली नागरिकता प्रमाणपत्र) — strictly required.",
          "Completed Card Rejection / Correction Form — fill and print the exact A4 digital form provided below.",
          "Original Enrollment Confirmation Page / Registration Slip and Application Number or NIN (if available).",
        ],
        editIntro:
          "Original Supporting Documents Required Based on What Detail Is Being Edited:",
        tableHeaders: ["Detail Being Edited / Corrected", "Required Original Supporting Document"],
        editRows: [
          {
            field: "Spouse's (Wife's / Husband's) name or widow/widower status error",
            docs: "Spouse's Original Citizenship Certificate + Original Marriage Registration Certificate (विवाह दर्ता) or relationship verification. If spouse has passed away, carry Original Death Certificate and Marriage Registration.",
          },
          {
            field: "Applicant's own name or English spelling mismatch",
            docs: "Applicant's Original Citizenship Certificate (plus Original Passport or Academic Certificate if correcting English spelling).",
          },
          {
            field: "Father's or Mother's name correction",
            docs: "Applicant's Original Citizenship + Father's / Mother's Original Citizenship Certificate (or official Birth Registration).",
          },
          {
            field: "Date of Birth correction",
            docs: "Original Birth Registration Certificate, Academic Certificate (SEE/SLC or equivalent), or Passport.",
          },
          {
            field: "Permanent address change or mismatch",
            docs: "Original Migration Certificate (बसाइँसराइ प्रमाणपत्र) and updated Citizenship Certificate.",
          },
          {
            field: "Any other detail modification",
            docs: "Whichever official original document directly supports and verifies the detail being changed.",
          },
        ],
        noteTitle: "Originals Are Required:",
        noteText:
          "Photocopies alone are not accepted for biometric/record verification. Bring all relevant original certificates along with 1 photocopy set each.",
      },
      rejectionForm: {
        num: "05",
        id: "card-rejection-form",
        title: "5. Official Card Rejection / Correction Form (Printable A4 Digital Format)",
        subtitle:
          "For 'Not Approved / Terminated' or mismatched card details before handover — fill out this exact A4 replica form digitally and print or download as PDF.",
      },
    },
    ctaTitle: "Other National ID Guides",
    ctaDesc:
      "Need to collect a printed card, check status via SMS, or download your provisional eNID?",
    ctaCollect: "Card Collection Process",
    ctaEnid: "Download eNID Guide",
    ctaStatus: "Check National ID Status",
  },
};
