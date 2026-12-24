import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, FileCheck2 } from "lucide-react";
import { lp } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

const official = {
  en: "https://nepalpassport.gov.np/en/process/process-40",
  np: "https://nepalpassport.gov.np/process/-6",
};
const data = {
  "first-issuance": {
    en: {
      applies: ["You have never held an MRP or e-Passport. If you previously had only a handwritten passport, choose First Issuance – New.", "For applicants aged 16 or above applying inside Nepal, the National Identity Number (NIN) is required. Applicants under 16 follow the minor procedure."],
      docs: ["Original Nepali citizenship certificate (adult) or original Minor Identity Card (minor).", "For applicants aged 16+: NIN / National Identity Card details when applying in Nepal.", "For a minor: original Minor Identity Card, district/area administration verification, parents’/guardian’s original citizenship and, where applicable or requested, parents’ marriage registration or other relationship/guardianship evidence.", "Barcode/QR application PDF and revenue voucher/receipt as applicable."],
      form: ["Choose First Issuance – New.", "Choose 34-page or 66-page booklet.", "Select the correct application location and available appointment date/time.", "Enter the applicant’s name and date of birth exactly as supported by citizenship/Minor ID and other official documents.", "Enter sex as shown on citizenship (M/F/X), address, valid email and active phone number with country code.", "Enter citizenship/Minor ID number. The Department says the field accepts up to 14 digits; if longer, enter the last 14 digits from the right.", "Enter family, identity and other requested details shown by the live portal; upload the required document scans."],
      visit: ["Attend the selected centre at the booked time with original documents and the complete barcode/QR PDF (printed or original PDF on phone, not a screenshot).", "The centre verifies documents, captures photo and biometrics, and completes revenue/payment steps.", "Before signing/approval, carefully verify spelling, date of birth, address and every number."],
    },
    np: {
      applies: ["पहिले MRP वा e-Passport नलिएको भए First Issuance – New छान्नुहोस्। पहिले हस्तलिखित राहदानी मात्र लिएको भए पनि यही विकल्प छानिन्छ।", "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका आवेदकलाई NIN चाहिन्छ। १६ वर्षमुनिका लागि नाबालकसम्बन्धी प्रक्रिया लागू हुन्छ।"],
      docs: ["वयस्कको नेपाली नागरिकताको सक्कल प्रमाणपत्र वा नाबालकको सक्कल नाबालक परिचयपत्र।", "१६ वर्ष वा सोभन्दा माथिका नेपालभित्र आवेदन दिने आवेदकको NIN / राष्ट्रिय परिचयपत्रसम्बन्धी विवरण।", "नाबालकका लागि सक्कल नाबालक परिचयपत्र, जिल्ला/इलाका प्रशासन कार्यालयको प्रमाणीकरण, बाबु–आमा/संरक्षकको सक्कल नागरिकता र अवस्था अनुसार बाबुआमाको विवाह दर्ता वा केन्द्रले मागेको नाता/संरक्षक प्रमाण।", "बारकोड/QR भएको आवेदन PDF र आवश्यकतानुसार राजस्व भौचर/रसिद।"],
      form: ["First Issuance – New विकल्प छान्नुहोस्।", "३४ वा ६६ पृष्ठको पुस्तिका छान्नुहोस्।", "आवेदन गर्ने स्थान र उपलब्ध Appointment मिति/समय छान्नुहोस्।", "नागरिकता/नाबालक परिचयपत्र र अन्य आधिकारिक कागजातमा भएअनुसार नाम र जन्ममिति लेख्नुहोस्।", "नागरिकतामा भएको लिङ्ग (M/F/X), ठेगाना, चलिरहेको Email र देशको कोडसहित सक्रिय मोबाइल नम्बर लेख्नुहोस्।", "नागरिकता/नाबालक परिचयपत्र नम्बर लेख्नुहोस्। विभागका अनुसार यो स्थानमा बढीमा १४ अंक अट्छ; नम्बर लामो भए दायाँपट्टिका अन्तिम १४ अंक लेख्नुहोस्।", "परिवार, परिचय र पोर्टलले मागेका अन्य विवरण भर्नुहोस्; आवश्यक कागजात स्क्यान अपलोड गर्नुहोस्।"],
      visit: ["बुक गरेको समयमा सक्कल कागजात र बारकोड/QR सहितको पूरा PDF लिएर केन्द्र जानुहोस्। प्रिन्ट नभए मोबाइलमा मूल PDF राख्नुहोस्; Screenshot मात्र नलैजानुहोस्।", "केन्द्रले कागजात रुजु, फोटो/बायोमेट्रिक संकलन र लागू हुने राजस्व भुक्तानी प्रक्रिया पूरा गर्छ।", "फाराममा हस्ताक्षर/अन्तिम स्वीकृति गर्नुअघि नामको हिज्जे, जन्ममिति, ठेगाना र सबै नम्बर ध्यान दिएर जाँच्नुहोस्।"],
    },
  },
  renewal: {
    en: {
      applies: ["Choose Renewal if you previously held an MRP or e-Passport and need a new booklet without changing the existing personal data.", "A handwritten passport alone is treated as first issuance, not renewal.", "A valid MRP does not need replacement just because e-Passports are available. The Department says you may apply when less than one year remains, or if the booklet is full, damaged, lost or unusable."],
      docs: ["Original current or expired Nepali passport.", "Original citizenship certificate (or Minor Identity Card for a minor).", "NIN for applicants aged 16+ applying in Nepal.", "For minors: original Minor Identity Card, district/area administration verification and parents’/guardian’s original citizenship as required by the centre.", "Barcode/QR application PDF and revenue voucher/receipt."],
      form: ["Choose Passport – Renewal.", "Select 34 or 66 pages and the correct centre/appointment.", "Enter your previous passport number and details exactly as printed in the old passport and as required by the form.", "Enter current identity details, citizenship number, NIN, address, email and active phone number. If any data needs correction, do not assume ordinary Renewal is the right route; check the Department’s instructions first.", "Upload the requested scans of citizenship and the current/previous passport pages specified by the portal.", "Review every field against your original documents before submission."],
      visit: ["Take the original old/current passport, citizenship, NIN details, appointment PDF and payment receipt/voucher as applicable.", "The centre verifies the old passport and identity, captures biometrics/photo and processes the application.", "If an error is found after submission, request correction before photo capture and final approval. After approval, corrections may require cancellation and a fresh application."],
    },
    np: {
      applies: ["पहिले MRP वा e-Passport लिइसकेको र पुरानै व्यक्तिगत विवरण कायम राखी नयाँ पुस्तिका लिनुपर्ने भए Passport – Renewal छान्नुहोस्।", "हस्तलिखित राहदानी मात्र लिएको भए Renewal होइन, First Issuance – New छानिन्छ।", "MRP बहाल छ भन्दैमा e-Passport बनाउनैपर्छ भन्ने छैन। विभागका अनुसार म्याद एक वर्षभन्दा कम बाँकी हुँदा वा पुस्तिका भरिएको, बिग्रिएको, हराएको वा प्रयोग गर्न नमिल्ने भए आवेदन दिन सकिन्छ।"],
      docs: ["हालको वा म्याद सकिएको पुरानो नेपाली राहदानीको सक्कल।", "नागरिकताको सक्कल प्रमाणपत्र (नाबालक भए नाबालक परिचयपत्र)।", "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका लागि NIN।", "नाबालकका लागि सक्कल नाबालक परिचयपत्र, जिल्ला/इलाका प्रशासन कार्यालयको प्रमाणीकरण र केन्द्रले मागेका बाबु–आमा/संरक्षकका सक्कल कागजात।", "बारकोड/QR सहितको आवेदन PDF र आवश्यक राजस्व भौचर/रसिद।"],
      form: ["Passport – Renewal विकल्प छान्नुहोस्।", "३४ वा ६६ पृष्ठ र सही दर्ता केन्द्र/Appointment छान्नुहोस्।", "पुरानो राहदानी नम्बर र त्यसमा भएका विवरण फारामले मागेअनुसार ठीकसँग लेख्नुहोस्।", "हालको परिचय विवरण, नागरिकता नम्बर, NIN, ठेगाना, Email र सक्रिय मोबाइल नम्बर भर्नुहोस्। विवरण सच्याउनुपर्ने भए साधारण Renewal नै सही विकल्प हो भनी नमान्नुहोस्; विभागको निर्देशन जाँच्नुहोस्।", "पोर्टलले मागेका नागरिकता र पुरानो/हालको राहदानीका पृष्ठहरू स्पष्ट स्क्यान गरी अपलोड गर्नुहोस्।", "Submit गर्नुअघि प्रत्येक विवरण सक्कल कागजातसँग मिलाउनुहोस्।"],
      visit: ["पुरानो/हालको राहदानीको सक्कल, नागरिकता, NIN विवरण, Appointment PDF र लागू हुने भुक्तानी रसिद/भौचर लैजानुहोस्।", "केन्द्रले पुरानो राहदानी र परिचय रुजु गरी फोटो/बायोमेट्रिक संकलन तथा आवेदन प्रक्रिया पूरा गर्छ।", "Submit पछि गल्ती भेटिए फोटो खिच्नुअघि र अन्तिम स्वीकृतिअघि नै सच्याउन अनुरोध गर्नुहोस्। स्वीकृतिपछि रद्द गरी नयाँ आवेदन दिनुपर्ने हुन सक्छ।"],
    },
  },
  "lost-stolen": {
    en: {
      applies: ["Use this route only when the previous passport has actually been lost or stolen.", "A police report and newspaper notice are not required by the Department. Contact the nearest passport application/enrolment centre promptly to report the loss and request official cancellation of the lost passport record.", "A passport reported lost/stolen must not be used for travel even if it is later recovered."],
      docs: ["Original citizenship certificate or Minor Identity Card.", "NIN for applicants aged 16+ applying in Nepal.", "Any available copy/photo/number of the lost passport can help identify the record. If none is available or the details are unreadable, contact the Department/enrolment centre to retrieve the record.", "Barcode/QR application PDF and applicable revenue voucher/receipt.", "For a minor, parents’ citizenship and minor verification documents as required."],
      form: ["Choose Replacement – Lost/Stolen.", "Choose booklet size, application location and appointment.", "Enter personal, citizenship/NIN, address, email and phone details carefully.", "Enter previous passport details if known and answer the portal’s loss-related questions truthfully. Do not invent a passport number or incident detail.", "Upload the documents requested by the live portal and submit after checking all entries."],
      visit: ["Before or immediately after applying, contact the nearest passport application centre and report the loss/theft; follow its record-cancellation and supporting-document instructions.", "Attend with original identity documents, application PDF and payment proof.", "Do not travel on a passport that has been reported lost/stolen, even if found later."],
    },
    np: {
      applies: ["अघिल्लो राहदानी साँच्चिकै हराएको वा चोरी भएको अवस्थामा मात्र यो प्रक्रिया अपनाउनुहोस्।", "विभागको निर्देशनअनुसार प्रहरी रिपोर्ट वा पत्रिकामा सूचना आवश्यक छैन। तर नजिकको राहदानी आवेदन/दर्ता केन्द्रमा तुरुन्त जानकारी गराई हराएको राहदानीको आधिकारिक अभिलेख रद्द गराउनुहोस्।", "हराएको/चोरी भएको भनी रिपोर्ट गरिएको राहदानी पछि भेटिए पनि यात्रा गर्न प्रयोग गर्न मिल्दैन।"],
      docs: ["नागरिकताको सक्कल प्रमाणपत्र वा नाबालक परिचयपत्र।", "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका लागि NIN।", "हराएको राहदानीको उपलब्ध फोटोकपी/फोटो/नम्बर भए अभिलेख पहिचान गर्न सहयोग हुन्छ; थप प्रमाण के चाहिन्छ केन्द्रसँग पुष्टि गर्नुहोस्।", "बारकोड/QR सहितको आवेदन PDF र लागू हुने राजस्व भौचर/रसिद।", "नाबालकका लागि मागिएअनुसार बाबु–आमाको नागरिकता र नाबालक प्रमाणीकरण कागजात।"],
      form: ["Replacement – Lost/Stolen विकल्प छान्नुहोस्।", "पृष्ठ संख्या, आवेदन गर्ने स्थान र Appointment छान्नुहोस्।", "व्यक्तिगत, नागरिकता/NIN, ठेगाना, Email र मोबाइल विवरण ध्यानपूर्वक भर्नुहोस्।", "पुरानो राहदानीको विवरण थाहा भए लेख्नुहोस् र हराएको सम्बन्धी पोर्टलका प्रश्नको सत्य विवरण दिनुहोस्। राहदानी नम्बर वा घटना विवरण अनुमान गरेर नलेख्नुहोस्।", "Live Portal ले मागेका कागजात अपलोड गरी सबै विवरण जाँचेर Submit गर्नुहोस्।"],
      visit: ["नजिकको राहदानी आवेदन केन्द्रमा तुरुन्त सम्पर्क गरी हराएको/चोरी भएको जानकारी दिनुहोस् र पुरानो अभिलेख रद्द गर्ने तथा थप प्रमाण बुझाउने निर्देशन लिनुहोस्।", "सक्कल परिचय कागजात, आवेदन PDF र भुक्तानी प्रमाणसहित केन्द्रमा जानुहोस्।", "हराएको/चोरी भएको भनी रिपोर्ट गरिएको राहदानी पछि भेटिए पनि यात्रा गर्न प्रयोग नगर्नुहोस्।"],
    },
  },
  damaged: {
    en: {
      applies: ["Choose Replacement – Damaged if the passport booklet is torn, damaged, has detached/defaced pages or is otherwise unusable.", "If the issuing office caused the error, the Department instructs applicants to use the Replacement – Damaged route and ask the centre to process it as an Official Error. The published fee table lists eligible Official Error cases as free; confirm eligibility before paying."],
      docs: ["Original damaged passport (do not discard it).", "Original citizenship certificate or Minor Identity Card.", "NIN for applicants aged 16+ applying in Nepal.", "Barcode/QR application PDF and applicable revenue voucher/receipt.", "Additional documents for minors or unusual cases as instructed by the centre."],
      form: ["Choose Replacement – Damaged.", "Select 34 or 66 pages and the correct centre/appointment.", "Enter your identity and previous passport details accurately.", "Provide the reason/condition of damage as requested. Do not select Lost/Stolen if the passport is physically available but damaged.", "Upload clear scans of the requested identity and damaged-passport pages; submit after reviewing all data."],
      visit: ["Carry the damaged passport in original, citizenship/Minor ID, NIN details, application PDF and payment proof.", "The centre examines the damaged booklet and verifies identity before processing replacement.", "If the damage or error was caused by the issuing office, clarify Official Error eligibility with the Department before paying."],
    },
    np: {
      applies: ["राहदानी पुस्तिका च्यातिएको, पाना छुट्टिएको/बिग्रिएको वा अन्य कारणले प्रयोग गर्न नमिल्ने भए Replacement – Damaged छान्नुहोस्।", "जारी गर्ने कार्यालयकै गल्ती भए विभागको निर्देशनअनुसार Replacement – Damaged विकल्प छानी Official Error अन्तर्गत पर्छ कि पर्दैन केन्द्रसँग पुष्टि गर्नुहोस्। योग्य Official Error मा आधिकारिक शुल्क तालिकाले निःशुल्क उल्लेख गरेको छ।"],
      docs: ["बिग्रिएको राहदानीको सक्कल (फाल्नु हुँदैन)।", "नागरिकताको सक्कल प्रमाणपत्र वा नाबालक परिचयपत्र।", "नेपालभित्र आवेदन दिने १६ वर्ष वा सोभन्दा माथिका लागि NIN।", "बारकोड/QR सहितको आवेदन PDF र लागू हुने राजस्व भौचर/रसिद।", "नाबालक वा विशेष अवस्थाका लागि केन्द्रले मागेका थप कागजात।"],
      form: ["Replacement – Damaged विकल्प छान्नुहोस्।", "३४ वा ६६ पृष्ठ र सही केन्द्र/Appointment छान्नुहोस्।", "आफ्नो परिचय तथा पुरानो राहदानीका विवरण ठीकसँग भर्नुहोस्।", "पोर्टलले सोधेअनुसार बिग्रिएको अवस्था/कारण लेख्नुहोस्। राहदानी हातमै छ तर बिग्रिएको हो भने Lost/Stolen नछान्नुहोस्।", "मागिएका परिचय र बिग्रिएको राहदानीका पृष्ठ स्पष्ट स्क्यान गरी अपलोड गरेर सबै विवरण जाँच्नुहोस्।"],
      visit: ["बिग्रिएको राहदानीको सक्कल, नागरिकता/नाबालक परिचयपत्र, NIN विवरण, आवेदन PDF र भुक्तानी प्रमाण लैजानुहोस्।", "केन्द्रले बिग्रिएको पुस्तिका परीक्षण र परिचय रुजु गरेपछि प्रतिस्थापन प्रक्रिया अघि बढाउँछ।", "कार्यालयकै गल्तीका कारण समस्या भएको हो भने रकम तिर्नुअघि Official Error अन्तर्गत पर्छ कि पर्दैन विभागसँग पुष्टि गर्नुहोस्।"],
    },
  },
  "data-correction": {
    en: {
      applies: ["The Department’s application instructions list five choices: First Issuance – New, Renewal, Replacement – Lost/Stolen, Replacement – Damaged, and Modification – Data Correction. Choose the option that matches your case.", "If you notice a mistake after submitting, ask the enrolment officer to correct it when your photograph is taken and before you sign/approve the form. Once approved, the same application cannot be edited.", "For an already-issued passport, the Department says an applicant's own error should use Modification – Data Correction. If the issuing office made the error, choose the Replacement – Damaged route and ask the centre about Official Error processing; the official fee table lists eligible Official Error cases as free."],
      docs: ["Original passport containing the error (if already issued).", "Original citizenship/Minor ID and NIN as applicable.", "Official document that proves the correct information (for example, relevant civil registration or other supporting certificate, depending on the correction). Ask the centre for the exact evidence required for your case.", "Application PDF and applicable payment proof, if the centre instructs you to submit a new application."],
      form: ["First identify whether the error is in a submitted but not yet approved application or in an already-issued passport.", "For a submitted form, contact the enrolment centre immediately and request correction before photo capture/final approval.", "For an issued passport, if the applicant supplied the wrong data, choose Modification – Data Correction as stated by the Department. If the issuing office made the error, choose the Replacement – Damaged route and ask the centre to process it as an Official Error.", "Enter the corrected information exactly as shown on the supporting official document and upload proof requested by the portal."],
      visit: ["Bring the original passport (if issued), citizenship/Minor ID, NIN and the official document proving the correct detail.", "Ask the centre to confirm whether it can correct the pending application or whether cancellation/new application is required.", "Check every corrected field before signing or final approval."],
    },
    np: {
      applies: ["विभागको आवेदन निर्देशनमा पाँच विकल्प छन्: First Issuance – New, Renewal, Replacement – Lost/Stolen, Replacement – Damaged र Modification – Data Correction। आफ्नो अवस्थासँग मिल्ने विकल्प छान्नुहोस्।", "Submit गरेपछि गल्ती थाहा भए फोटो खिच्ने र फाराम अन्तिम स्वीकृत हुने चरणअघि नै दर्ता केन्द्रमा सच्याउन अनुरोध गर्नुहोस्।", "राहदानी जारी भइसकेपछि सिधै सम्पादन हुँदैन। आवेदकले गलत विवरण दिएको भए Modification – Data Correction छान्नुहोस्; कार्यालयकै गल्ती भए Replacement – Damaged अन्तर्गत Official Error प्रक्रियाबारे केन्द्रसँग पुष्टि गर्नुहोस्।"],
      docs: ["गल्ती भएको जारी राहदानीको सक्कल (पहिले नै जारी भइसकेको भए)।", "नागरिकता/नाबालक परिचयपत्र र लागू हुने NIN।", "सही विवरण प्रमाणित गर्ने आधिकारिक कागजात (गल्तीको प्रकारअनुसार सम्बन्धित दर्ता वा अन्य प्रमाणपत्र)। आफ्नो अवस्थाको ठ्याक्कै प्रमाण केन्द्रसँग सोध्नुहोस्।", "केन्द्रले नयाँ आवेदन मागेमा आवेदन PDF र लागू हुने भुक्तानी प्रमाण।"],
      form: ["पहिले गल्ती Submit भएको तर स्वीकृत नभएको फाराममा हो कि जारी भइसकेको राहदानीमा हो छुट्याउनुहोस्।", "फाराम Submit भइसकेको तर स्वीकृत नभएको भए फोटो खिच्नुअघि नै दर्ता केन्द्रमा तुरुन्त सम्पर्क गरी सच्याउन अनुरोध गर्नुहोस्।", "राहदानी जारी भइसकेको र आवेदकले गलत विवरण दिएको भए विभागको निर्देशनअनुसार Modification – Data Correction छान्नुहोस्। कार्यालयकै गल्ती भए Replacement – Damaged अन्तर्गत Official Error प्रक्रिया अपनाउनुहोस्।", "सच्याइएको विवरण प्रमाणित गर्ने आधिकारिक कागजातमा भएअनुसार लेखी पोर्टलले मागेको प्रमाण अपलोड गर्नुहोस्।"],
      visit: ["जारी राहदानी भए त्यसको सक्कल, नागरिकता/नाबालक परिचयपत्र, NIN र सही विवरण प्रमाणित गर्ने आधिकारिक कागजात लैजानुहोस्।", "Pending फाराम सच्याउन मिल्छ कि रद्द गरी नयाँ आवेदन चाहिन्छ भन्ने केन्द्रबाट पुष्टि गर्नुहोस्।", "हस्ताक्षर वा अन्तिम स्वीकृतिअघि सच्याइएका सबै विवरण पुनः जाँच्नुहोस्।"],
    },
  },
};
const labels = {
  en: { applies: "Who should use this option?", docs: "Documents to prepare", form: "Online form: step-by-step filling guide", visit: "At the enrolment centre", fees: "Official Department of Passports fees", note: "Fee and service notes", normal: "New / Renewal", minor: "New / Renewal (under 10)", lost: "Lost / Damaged", minorLost: "Lost / Damaged (under 10)", error: "Official Error", pages: "Booklet", age10: "Age 10 or above", under10: "Under 10", p34: "34 pages", p66: "66 pages", contact: "Before paying", contactText: "Fees differ by service location. The table is the Department of Passports, Tripureshwor fee schedule, not the regular DAO/AAO fee schedule. DAOs/AAOs provide regular service; the Department in Tripureshwor provides expedited service. Confirm the exact amount and payment method with your selected centre before paying.", urgency: "The Department’s fee table lists the amounts shown above. However, its separate location page describes emergency surcharges of NPR 7,000 for 34 pages and NPR 12,000 for 66 pages. Because these official pages present the fee differently, confirm the final total shown in the live Department payment portal before paying. Tripureshwor service is generally completed within two working days; this is not a DAO/AAO service.", upload: "Upload rules", uploadText: "The Department’s pages are inconsistent about upload size (300 KB on one instruction page and 1 MB on another). Follow the size and file type shown by the live portal at the time of application; do not resize based on an old PDF alone.", timeline: "Processing time", timelineText: "The Department’s pages give different regular-service estimates (10–30 days and 15–45 days). Treat these as estimates, not a guarantee. Ask your own enrolment centre.", last: "Important: after you submit", lastText: "You can request a correction at the enrolment centre before photo capture and final approval. Once the form is approved, changes may not be possible; a new/cancelled application and fee may be required." },
  np: { applies: "यो विकल्प कसका लागि हो?", docs: "तयार गर्नुपर्ने कागजात", form: "अनलाइन फाराम कसरी भर्ने? चरणबद्ध तरिका", visit: "दर्ता केन्द्रमा के गर्ने?", fees: "राहदानी विभाग, त्रिपुरेश्वरको आधिकारिक शुल्क", note: "शुल्क र सेवा सम्बन्धी महत्त्वपूर्ण कुरा", normal: "नयाँ / नवीकरण", minor: "नयाँ / नवीकरण (१० वर्षमुनि)", lost: "हराएको / बिग्रिएको", minorLost: "हराएको / बिग्रिएको (१० वर्षमुनि)", error: "कार्यालयको गल्ती", pages: "पुस्तिका", age10: "१० वर्ष वा माथि", under10: "१० वर्षमुनि", p34: "३४ पृष्ठ", p66: "६६ पृष्ठ", contact: "शुल्क तिर्नुअघि", contactText: "शुल्क आवेदन गर्ने स्थान र सेवाअनुसार फरक हुन्छ। यो तालिका राहदानी विभाग, त्रिपुरेश्वरको शुल्क हो; जिल्ला/इलाका प्रशासन कार्यालयको नियमित शुल्क होइन। DAO/AAO बाट नियमित सेवा र त्रिपुरेश्वर विभागबाट द्रुत सेवा उपलब्ध हुन्छ। रकम र भुक्तानी विधि आफ्नो केन्द्रसँग पुष्टि गरेर मात्र तिर्नुहोस्।", urgency: "विभागको शुल्क तालिकामा माथि देखाइएको रकम छ। तर छुट्टै स्थान/सेवा पृष्ठमा द्रुत सेवाको थप दस्तुर ३४ पृष्ठमा रु. ७,००० र ६६ पृष्ठमा रु. १२,००० उल्लेख छ। आधिकारिक पृष्ठहरूमा शुल्क प्रस्तुत गर्ने तरिका फरक भएकाले रकम तिर्नुअघि विभागको Live Payment Portal मा देखिएको अन्तिम कुल रकम पुष्टि गर्नुहोस्। त्रिपुरेश्वरमा सामान्यतया दुई कार्यदिन लाग्छ; यो DAO/AAO सेवा होइन।", upload: "कागजात अपलोड नियम", uploadText: "विभागका फरक निर्देशन पृष्ठमा अपलोड आकारबारे ३०० KB र १ MB दुवै उल्लेख छन्। आवेदन गर्ने बेलामा Live Portal मा देखाइएको आकार र फाइल प्रकार पालना गर्नुहोस्; पुरानो PDF हेरेर मात्र आकार निर्धारण नगर्नुहोस्।", timeline: "राहदानी बन्ने समय", timelineText: "विभागका पृष्ठमा नियमित सेवाको समय १०–३० दिन र १५–४५ दिन फरक-फरक उल्लेख छ। यी अनुमान हुन्, ग्यारेन्टी होइनन्। आफ्नो दर्ता केन्द्रमा सोध्नुहोस्।", last: "Submit गरेपछि ध्यान दिनुहोस्", lastText: "फोटो खिच्ने र अन्तिम स्वीकृतिअघि दर्ता केन्द्रमा सच्याउन अनुरोध गर्न सकिन्छ। फाराम स्वीकृत भएपछि परिवर्तन सम्भव नहुन सक्छ; रद्द गरी नयाँ आवेदन र शुल्क लाग्न सक्छ।" },
};

export default function PassportTopicView({ lang, category }) {
  const np = lang === "np";
  const d = data[category.slug]?.[lang] || data["first-issuance"][lang];
  const t = labels[lang];
  const list = (items) => <ol>{items.map((item, i) => <li key={i}>{item}</li>)}</ol>;
  const bullets = (items) => <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
  const navItems = [
    ["applies", t.applies],
    ["documents", t.docs],
    ["online-steps", t.form],
    ["enrolment-centre", t.visit],
    ["fees", t.fees],
    ["important-notes", t.note],
    ["faq", np ? "प्रश्नोत्तर" : "FAQs"],
  ];
  const stepTitle = (i) => np ? `चरण ${String(i + 1).padStart(2, "०")}` : `Step ${String(i + 1).padStart(2, "0")}`;
  const commonPortalSteps = np ? [
    "राहदानी विभागको आधिकारिक वेबसाइट खोल्नुहोस् र Apply for Passport चयन गरी Pre-enrollment Portal मा जानुहोस्।",
    "निर्देशन पढ्नुहोस्, सहमति/स्वीकृति checkbox टिक गर्नुहोस् र Next थिच्नुहोस्।",
    "स्क्रिनमा मागिएको CAPTCHA सही भरी अगाडि बढ्नुहोस्।",
    "Data Privacy Consent पढेर स्वीकार गर्नुहोस्।",
    "आवेदनको देश, प्रदेश, जिल्ला र Enrollment Location छान्नुहोस्; उपलब्ध Appointment मिति/समय जाँचेर बुक गर्नुहोस्।",
    "त्यसपछि आफ्नो आवेदन प्रकारअनुसार बाँकी विवरण, कागजात Upload र Submit प्रक्रिया पूरा गर्नुहोस्।"
  ] : [
    "Open the Department of Passports website, select Apply for Passport and continue to the Pre-enrollment Portal.",
    "Read the instructions, tick the acknowledgement/consent checkbox and select Next.",
    "Complete the CAPTCHA shown by the portal.",
    "Read and accept the Data Privacy Consent to continue.",
    "Choose the application country, province, district and enrolment location; select an available appointment date/time.",
    "Continue with the service-specific form, document uploads and submission."
  ];
  const pageUrl = `https://yadukumarshrestha.com.np${lp(lang, `/services/passport/${category.slug}`)}`;
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${pageUrl}#howto`,
    "name": category.title,
    "inLanguage": np ? "ne-NP" : "en",
    "step": [
      { "@type": "HowToStep", "position": 1, "name": np ? "आधिकारिक पोर्टल खोल्नुहोस्" : "Open the official portal", "text": np ? "राहदानी विभागको वेबसाइटबाट Apply for Passport खोल्नुहोस्।" : "Open Apply for Passport from the Department of Passports website." },
      ...commonPortalSteps.map((item, i) => ({ "@type": "HowToStep", "position": i + 2, "name": stepTitle(i), "text": item })),
      ...d.form.map((item, i) => ({ "@type": "HowToStep", "position": i + commonPortalSteps.length + 2, "name": stepTitle(i + commonPortalSteps.length), "text": item, "url": `${pageUrl}#passport-step-${i + 1}` })),
      { "@type": "HowToStep", "position": commonPortalSteps.length + d.form.length + 2, "name": np ? "दर्ता केन्द्रमा उपस्थित हुनुहोस्" : "Attend the enrolment centre", "text": d.visit.join(" ") }
    ]
  };
  return (
    <div className="detail">
      <div className="container">
        <nav className="forms-breadcrumb" aria-label={np ? "ब्रेडक्रम्ब" : "Breadcrumb"}>
          <Link href={lp(lang, "/")}>{np ? "गृहपृष्ठ" : "Home"}</Link><span>/</span>
          <Link href={lp(lang, "/services/passport")}>{np ? "राहदानी मार्गदर्शन" : "Passport guide"}</Link><span>/</span>
          <span>{category.title}</span>
        </nav>
        <section className="panel passport-topic-panel">
          <p className="detail-office">{np ? "राहदानी आवेदनको विस्तृत नागरिक मार्गदर्शन" : "Detailed citizen guide to passport application"}</p>
          <h1>{category.title}</h1>
          <p className="detail-lead">{category.summary}</p>
          <div className="passport-required-inline-link">
            <FileCheck2 size={17}/>
            <span>{np ? "सबै आवेदनका लागि चाहिने कागजात एउटै ठाउँमा हेर्नुहोस्।" : "See the complete document checklist for every passport application type."}</span>
            <Link href={lp(lang, "/services/passport/passport-required-document")}>{np ? "आवश्यक कागजात" : "Required documents"} <ArrowRight size={15}/></Link>
          </div>
          <div className="passport-guide-toc" aria-label={np ? "छिटो नेभिगेसन" : "Quick navigation"}>
            <strong>{np ? "यस पृष्ठमा" : "On this page"}</strong>
            <nav>{navItems.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          </div>
          <section id="applies"><h2>{t.applies}</h2>{bullets(d.applies)}</section>
          <section id="documents"><h2>{t.docs}</h2>{bullets(d.docs)}</section>
          <section className="passport-official-guide-note" id="online-steps-intro">
            <h2>{np ? "आधिकारिक फाराम र निर्देशन" : "Official form and instructions"}</h2>
            <p>{np ? <>फाराम भर्नुअघि राहदानी विभागको <a href="https://nepalpassport.gov.np/process/-6" target="_blank" rel="noopener noreferrer">आधिकारिक आवेदन निर्देशन</a> पढ्नुहोस्। Pre-enrollment सधैं सरकारी पोर्टलबाट मात्र गर्नुहोस्।</> : <>Before starting, read the Department's <a href="https://nepalpassport.gov.np/en/process/process-40" target="_blank" rel="noopener noreferrer">official application instructions</a>. Complete pre-enrollment only through the government portal.</>}</p>
          </section>

                    <section id="online-steps"><h2>{t.form}</h2>
            <p>{np ? "आधिकारिक Pre-enrollment पोर्टलमा गएर तलका चरण पालना गर्नुहोस्। स्क्रिनमा देखिएका field/विकल्प समयअनुसार बदलिन सक्छन्; पोर्टलले मागेको विवरणलाई प्राथमिकता दिनुहोस्।" : "Open the official pre-enrollment portal and follow these steps. Field labels and available choices can change; follow the live portal where it differs."}</p>
            <h3>{np ? "पोर्टल सुरु गर्ने साझा चरणहरू" : "Common steps to start the portal"}</h3>
            <div className="passport-step-list">{commonPortalSteps.map((item, i) => <article className="passport-step-card" key={`portal-${i}`}><span className="passport-step-number">{stepTitle(i)}</span><p>{item}</p></article>)}</div>
            <h3>{np ? "तपाईंको आवेदन प्रकारअनुसारका चरणहरू" : "Steps for your application type"}</h3>
            <div className="passport-step-list">{d.form.map((item, i) => <article className="passport-step-card" id={`passport-step-${i + 1}`} key={i}><span className="passport-step-number">{stepTitle(i)}</span><p>{item}</p></article>)}</div>
            <h3>{np ? "फारामका मुख्य विवरण कसरी लेख्ने?" : "How to fill the main personal-detail fields"}</h3>
            <div className="table-wrap"><table><thead><tr><th>{np ? "Portal Field" : "Portal field"}</th><th>{np ? "अर्थ" : "Meaning"}</th><th>{np ? "के विवरण भर्ने?" : "What to enter"}</th></tr></thead><tbody>{(np ? [
              ["Given Name", "थरबाहेकको पहिलो/बीचको नाम", "आधिकारिक परिचयपत्रमा भएको नामअनुसार; उपाधि नथप्ने।"],
              ["Surname", "थर", "कागजातमा भएको थर; थर नभए विभागको निर्देशन पालना गर्ने।"],
              ["Place of Birth", "जन्मस्थान", "नेपालमा जन्मेको भए जिल्ला; विदेशमा जन्मेको भए वास्तविक जन्मदेश।"],
              ["Nationality", "राष्ट्रियता", "सामान्य नेपाली आवेदकका लागि NEPALI।"],
              ["Date of Birth", "जन्ममिति", "आधिकारिक कागजातको मिति सही Gregorian/AD ढाँचामा रूपान्तरण गरी जाँच्ने।"],
              ["Sex", "लिङ्ग", "नागरिकतामा देखिएअनुसार उपलब्ध M/F/X विकल्प।"],
              ["Citizenship / Minor ID", "नागरिकता/नाबालक परिचयपत्र", "नम्बर, जारी मिति र जारी जिल्ला कागजातसँग मिलाउने।"],
              ["National Identity Number", "राष्ट्रिय परिचय नम्बर", "नेपालभित्र आवेदन गर्दा लागू हुने NIN विवरण प्रविष्ट गर्ने।"],
              ["Address", "ठेगाना", "प्रदेश, जिल्ला, स्थानीय तह, वडा र मागिएका टोल/सडक विवरण।"],
              ["Email / Phone", "सम्पर्क विवरण", "सक्रिय इमेल र देशको कोडसहित मोबाइल नम्बर।"],
              ["Father / Mother", "बाबु/आमाको नाम", "आधिकारिक प्रमाणमा भएको पूरा नाम।"],
              ["Previous Passport", "पुरानो राहदानी", "Renewal/Replacement मा पुरानो राहदानीको विवरण जस्ताको तस्तै।"]
            ] : [
              ["Given Name", "First and middle names", "Match the official identity document; do not add titles."],
              ["Surname", "Family name", "Use the surname shown on the official document."],
              ["Place of Birth", "Birth location", "Use the district for a Nepal birth or the actual country for a foreign birth."],
              ["Nationality", "Nationality", "NEPALI for an ordinary Nepali applicant."],
              ["Date of Birth", "Date of birth", "Convert the official date to Gregorian/AD accurately."],
              ["Sex", "Sex marker", "Choose the available M/F/X value matching the citizenship record."],
              ["Citizenship / Minor ID", "Identity document", "Match number, issue date and issuing district."],
              ["National Identity Number", "NIN", "Enter applicable NIN details when applying within Nepal."],
              ["Address", "Residential address", "Enter province, district, local level, ward and requested locality."],
              ["Email / Phone", "Contact details", "Use an active email and phone number with country code."],
              ["Father / Mother", "Parents' names", "Use full names supported by official records."],
              ["Previous Passport", "Previous passport details", "For renewal/replacement, copy details exactly from the previous passport."]
            ]).map(([field, meaning, instruction]) => <tr key={field}><td><strong>{field}</strong></td><td>{meaning}</td><td>{instruction}</td></tr>)}</tbody></table></div>
            <p className="notice">{np ? "फाराममा देखिने वास्तविक field र अनिवार्य चिन्ह पोर्टलको संस्करणअनुसार फरक हुन सक्छ। अनुमान गरेर विवरण नभर्नुहोस्; आधिकारिक कागजात र Live Portal लाई प्राथमिकता दिनुहोस्।" : "Visible fields and required markers can vary by portal version. Never guess a value; follow your official documents and the live portal."}</p></section>
          <section id="enrolment-centre"><h2>{t.visit}</h2>{list(d.visit)}</section>
          <section id="fees">
            <h2>{t.fees}</h2>
            <p>{np ? "शुल्क आवेदन गर्ने कार्यालय, पुस्तिकाको पृष्ठ संख्या, उमेर र राहदानी हराएको/बिग्रिएको अवस्थाअनुसार फरक हुन्छ। DAO/AAO को नियमित शुल्क र त्रिपुरेश्वर विभागको शुल्क मिसाएर नहेर्नुहोस्।" : "Fees depend on the office, booklet size, age and whether the passport is lost or damaged. DAO/AAO regular fees are different from the Department of Passports fees."}</p>
            <h3>{np ? "DAO / AAO — नियमित सेवा" : "DAO / AAO — Regular service"}</h3>
            <div className="table-wrap"><table><thead><tr><th>{np ? "आवेदनको प्रकार" : "Application type"}</th><th>34 {np ? "पृष्ठ" : "pages"}</th><th>66 {np ? "पृष्ठ" : "pages"}</th></tr></thead><tbody>
              <tr><td>{np ? "नयाँ / नवीकरण (१० वर्ष वा माथि)" : "New / Renewal (age 10+)"}</td><td>{np ? "रु. ५,०००" : "NPR 5,000"}</td><td>{np ? "रु. १०,०००" : "NPR 10,000"}</td></tr>
              <tr><td>{np ? "नयाँ / नवीकरण (१० वर्षमुनि)" : "New / Renewal (under 10)"}</td><td>{np ? "रु. २,५००" : "NPR 2,500"}</td><td>{np ? "रु. ५,०००" : "NPR 5,000"}</td></tr>
              <tr><td>{np ? "हराएको / बिग्रिएको (१० वर्ष वा माथि)" : "Lost / Damaged (age 10+)"}</td><td>{np ? "रु. १०,०००" : "NPR 10,000"}</td><td>{np ? "रु. १५,०००" : "NPR 15,000"}</td></tr>
              <tr><td>{np ? "हराएको / बिग्रिएको (१० वर्षमुनि)" : "Lost / Damaged (under 10)"}</td><td>{np ? "कार्यालयबाट पुष्टि गर्नुहोस्" : "Confirm with the DAO / AAO"}</td><td>{np ? "कार्यालयबाट पुष्टि गर्नुहोस्" : "Confirm with the DAO / AAO"}</td></tr>
            </tbody></table></div>
            <p>{np ? "DAO/AAO को नियमित नयाँ/नवीकरण शुल्क ३४ पृष्ठमा रु. ५,००० र ६६ पृष्ठमा रु. १०,००० हो। हराएको वा बिग्रिएको राहदानीमा सामान्य शुल्कमा थप रु. ५,००० लाग्ने नियम छ। १० वर्षमुनिका Lost/Damaged दर रकम तिर्नुअघि सम्बन्धित कार्यालयबाट पुष्टि गर्नुहोस्।" : "The regular DAO/AAO new/renewal fee is NPR 5,000 for 34 pages and NPR 10,000 for 66 pages. Schedule 4 adds NPR 5,000 for a lost or damaged passport. Confirm the under-10 lost/damaged amount with your DAO/AAO before paying."}</p>
            <h3>{np ? "राहदानी विभाग, त्रिपुरेश्वर — द्रुत सेवा" : "Department of Passports, Tripureshwor — Expedited service"}</h3>
            <div className="table-wrap"><table><thead><tr><th>{np ? "आवेदनको प्रकार" : "Application type"}</th><th>34 {np ? "पृष्ठ" : "pages"}</th><th>66 {np ? "पृष्ठ" : "pages"}</th></tr></thead><tbody>
              <tr><td>{np ? "नयाँ / नवीकरण (१० वर्ष वा माथि)" : "New / Renewal (age 10+)"}</td><td>{np ? "रु. १२,०००" : "NPR 12,000"}</td><td>{np ? "रु. २०,०००" : "NPR 20,000"}</td></tr>
              <tr><td>{np ? "नयाँ / नवीकरण (१० वर्षमुनि)" : "New / Renewal (under 10)"}</td><td>{np ? "रु. ९,५००" : "NPR 9,500"}</td><td>{np ? "रु. १४,५००" : "NPR 14,500"}</td></tr>
              <tr><td>{np ? "हराएको / बिग्रिएको (१० वर्ष वा माथि)" : "Lost / Damaged (age 10+)"}</td><td>{np ? "रु. १७,०००" : "NPR 17,000"}</td><td>{np ? "रु. २५,०००" : "NPR 25,000"}</td></tr>
              <tr><td>{np ? "हराएको / बिग्रिएको (१० वर्षमुनि)" : "Lost / Damaged (under 10)"}</td><td>{np ? "रु. १४,५००" : "NPR 14,500"}</td><td>{np ? "रु. १९,५००" : "NPR 19,500"}</td></tr>
              <tr><td>{np ? "कार्यालयको गल्ती (Official Error)" : "Official Error"}</td><td>{np ? "निःशुल्क" : "Free"}</td><td>{np ? "निःशुल्क" : "Free"}</td></tr>
            </tbody></table></div>
            <p>{np ? "विभागले त्रिपुरेश्वरमा दर्तापछि सामान्यतया २ कार्यदिन उल्लेख गरेको छ। DAO/AAO र विदेशस्थित नेपाली नियोगमा यो द्रुत सेवा उपलब्ध हुँदैन।" : "The Department states that service at Tripureshwor is generally completed within two working days after enrolment. This expedited service is not available at DAOs/AAOs or Nepali missions abroad."}</p>
            <p className="notice">{np ? "DAO/AAO को नियमित सेवाका लागि सम्बन्धित कार्यालयले तोकेको बैंक भौचर/भुक्तानी विधि अपनाउनुहोस्। राहदानी विभागको ConnectIPS अनलाइन भुक्तानी द्रुत सेवाका लागि मात्र हो। शुल्क तथा समय परिवर्तन हुन सक्ने भएकाले रकम बुझाउनुअघि आधिकारिक तालिका र Live Portal जाँच्नुहोस्।" : "For regular DAO/AAO service, use the bank voucher/payment method instructed by that office. The Department's ConnectIPS online payment is only for its expedited service. Fees and timelines can change; verify the official schedule and live portal before paying."}</p>
          </section>
          <section id="important-notes"><h2>{t.note}</h2>
            <h3>{t.contact}</h3><p>{t.contactText}</p><p>{t.urgency}</p>
            <h3>{t.upload}</h3><p>{t.uploadText}</p>
            <h3>{t.timeline}</h3><p>{t.timelineText}</p>
            <h3>{t.last}</h3><p>{t.lastText}</p>
          </section>
          <section id="faq">
            <h2>{np ? "बारम्बार सोधिने प्रश्नहरू" : "Frequently asked questions"}</h2>
            {(np ? [
              ["Submit गरेपछि गल्ती सच्याउन मिल्छ?", "फोटो खिचेर फाराममा दस्तखत/अन्तिम स्वीकृति दिनुअघि Verification वा Live Enrolment कर्मचारीलाई सच्याउन अनुरोध गर्नुहोस्। अन्तिम स्वीकृतिपछि प्रक्रिया रद्द वा नयाँ आवेदन आवश्यक पर्न सक्छ।"],
              ["Appointment को दिन के लैजाने?", "बारकोड र QR भएको पूरा PDF, नागरिकता/नाबालक परिचयपत्रको सक्कल, लागू हुने NIN विवरण, पुरानो राहदानी भए त्यसको सक्कल र राजस्व रसिद/भौचर लैजानुहोस्।"],
              ["३४ वा ६६ पृष्ठमध्ये कुन रोज्ने?", "धेरै यात्रा गरी थप भिसा/प्रवेश छापका लागि पृष्ठ चाहिने सम्भावना भए ६६ पृष्ठ रोज्न सकिन्छ। दुवैको राहदानी मान्यता समान हुन्छ।"],
              ["राहदानी हराएर पछि भेटिए के गर्ने?", "हराएको/चोरी भएको भनी रिपोर्ट गरिएको राहदानी प्रयोग गरेर यात्रा नगर्नुहोस्। नजिकको आवेदन केन्द्रलाई जानकारी दिनुहोस्।"],
              ["जिल्ला प्रशासन कार्यालयबाट द्रुत सेवा पाइन्छ?", "पाइँदैन। DAO/AAO मा नियमित सेवा हुन्छ; द्रुत सेवा राहदानी विभाग, त्रिपुरेश्वरबाट मात्र उपलब्ध हुन्छ।"]
            ] : [
              ["Can I correct a form after submitting it?", "Ask the verification or live-enrolment officer to correct it before the photograph is taken and the form is signed/finally approved. After final approval, cancellation or a fresh application may be required."],
              ["What should I bring to my appointment?", "Bring the complete barcode/QR application PDF, original citizenship/Minor ID, applicable NIN details, previous passport if any, and the applicable revenue receipt/voucher."],
              ["Should I choose 34 or 66 pages?", "Choose 66 pages if you expect to need more visa/entry stamp pages. Both booklet sizes have the same passport validity."],
              ["What if my reported lost passport is later found?", "Do not use a passport reported lost or stolen for travel, even if recovered. Inform the nearest application centre."],
              ["Can I get expedited service at a DAO?", "No. Regular service is available at DAOs/AAOs; expedited service is available at the Department of Passports in Tripureshwor."]
            ]).map(([question, answer]) => <article className="passport-faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}
          </section>
          <div className="detail-actions">
            <a className="btn btn-primary" href="https://online.nepalpassport.gov.np/" target="_blank" rel="noopener noreferrer">{np ? "आधिकारिक Pre-enrollment खोल्नुहोस्" : "Open official pre-enrollment"} <ExternalLink size={15} /></a>
            <a className="btn btn-ghost" href={official[lang]} target="_blank" rel="noopener noreferrer">{np ? "विभागको आधिकारिक निर्देशन" : "Official Department instructions"} <ExternalLink size={15} /></a>
          </div>
          <p className="notice">{np ? "यो NagarikPortal को स्वतन्त्र नागरिक मार्गदर्शन हो, सरकारी वेबसाइट होइन। आवेदन Submit वा भुक्तानी गर्नुअघि Live Portal र सम्बन्धित दर्ता केन्द्रको पछिल्लो निर्देशन जाँच गर्नुहोस्।" : "This is an independent NagarikPortal citizen guide, not a government website. Check the live portal and your enrolment centre’s latest instructions before submitting or paying."}</p>
          <Link href={lp(lang, "/services/passport")} className="btn btn-ghost"><ArrowLeft size={15} /> {np ? "मुख्य राहदानी गाइडमा फर्कनुहोस्" : "Back to the main passport guide"}</Link>
        </section>
      </div>
    </div>
  );
}
