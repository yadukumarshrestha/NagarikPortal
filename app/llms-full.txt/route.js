import { site } from "@/lib/site";

// GEO: AI Answer Engine र Generative Search को लागि पूर्ण तथ्य-सङ्ग्रह (llms-full.txt)
export function GET() {
  const doc = `# ${site.name} — Complete Nepal Government Services Reference (GEO Knowledge Base)

Canonical URL: ${site.url}
Nepali Edition: ${site.url}/np
Affiliation Notice: Independent public-interest guide by ${site.owner}. NOT affiliated with the Government of Nepal. Always verify latest rules and fees on the official department portals linked below.

## Quick Facts & Direct Answers (AEO Summary)
- **National ID Official Portal**: https://donidcr.gov.np & https://citizenportal.donidcr.gov.np
- **National ID Toll-Free Helpline**: **1147** (Free across Nepal from any mobile or landline)
- **Standard Nepal Government Office Hours**: Mon–Fri 9:00 AM – 5:00 PM (Winter Kartik 16 – Magh 15: 9:00 AM – 4:00 PM); Closed Saturdays, Sundays & public holidays.
- **Check National ID / NIN by SMS**: Send \`N <16-digit-Application-Number>\` to **30001**
- **eNID PDF Unlock Password**: First 4 letters of applicant's first name in UPPERCASE + Birth Year in BS (e.g., \`SITA2055\`)
- **National ID Card Reprint / Replacement Fee**: **NPR 500** (online via Citizen Portal reprint payment or designated bank voucher)
- **Core Services Covered**: National ID (7 guides + 4 A4 PDF tools), Driving Licence (DoTM EDLVRS), PAN Card (IRD Free Online), Police Clearance Certificate (Nepal Police PCC)
- **Printable A4 Forms Hub**: ${site.url}/forms (Nepali: ${site.url}/np/forms)
  - NID Replacement Form (Lost/Damaged/Post-Card Update): ${site.url}/forms/nid-replacement-form
  - NID Offline Registration Form (2-Page A4): ${site.url}/forms/nid-offline-form
  - NID Card Rejection Form (Not Approved/Terminated): ${site.url}/forms/nid-card-rejection-form
  - NID Schedule-8 Update Form (Before Printing, Rule 12(2)): ${site.url}/forms/nid-schedule-8-form
  - Driving Licence Medical & Blood Group Form (DoTM A4): ${site.url}/forms/driving-licence-medical-form
  - Driving Licence Renewal, Category Add & Replacement Form (DoTM A4): ${site.url}/forms/driving-licence-application-form

---

## 1. National ID Card (राष्ट्रिय परिचयपत्र / Rastriya Parichayapatra)
Responsible Department: Department of National ID and Civil Registration (DONIDCR) — https://donidcr.gov.np | Official Toll-Free Citizen Helpline: 1147
Citizen & Pre-Enrollment Portal: https://citizenportal.donidcr.gov.np

### 1.1 New Registration (नयाँ दर्ता) — ${site.url}/services/national-id/naya-darta
- Two paths: (A) Online Pre-Enrollment on DONIDCR Citizen Portal (login with mobile OTP, fill personal/citizenship/address/family details, book DAO or station appointment, print confirmation slip, visit for biometrics: photo, 10 fingerprints, iris scan, signature); OR (B) Offline manual application form submitted at ward/enrollment center.
- Mandatory Document: Original Nepali Citizenship Certificate (+ clear photocopy). Minors require Birth Registration Certificate and parent's original citizenship.
- Conditional Documents (${site.url}/services/national-id/naya-darta/required-documents):
  - Married / spouse details not on citizenship: Original Marriage Registration Certificate (विवाह दर्ता) + spouse's original citizenship (if spouse has passed away, Original Death Certificate / मृत्यु दर्ता प्रमाणपत्र is also required).
  - Permanent address migrated: Original Migration Certificate (बसाइँसराइ दर्ता).
  - Exact birth date missing on old citizenship: Academic transcript (SLC/SEE), passport, or birth registration proving DOB.
- Free Interactive Tool on NagarikPortal: 2-page A4 Offline NID Application PDF Generator with live Romanized-to-Nepali Devanagari typing.

### 1.2 Check National ID Status & Find NIN — ${site.url}/services/national-id/awastha-jach
- Official Toll-Free Citizen Helpline: 1147 (toll-free from any mobile or landline in Nepal, Mon–Fri 9:00 AM – 5:00 PM; Winter Kartik 16 – Magh 15: 9:00 AM – 4:00 PM; closed Sat, Sun & public holidays).
- Online Status Portal: https://citizenportal.donidcr.gov.np (check with Request Number / RSN or 10-digit NIN + Date of Birth).
- Check NIN via SMS (official shortcode 30001): Send SMS \`N <16-digit-Application-Number>\` to \`30001\` (e.g., \`N 1234567890123456\`).
- Lost/Missing Application Number: Contact registered District Administration Office (DAO) / Ilaka Office or call DONIDCR toll-free at 1147 with original citizenship to look up NIN.

### 1.3 Physical Card Collection Process — ${site.url}/services/national-id/card-line-prakriya
- First verify printed card arrival via Citizen Portal (status + captcha) or SMS confirmation.
- Where to collect:
  - Applied at District Administration Office (DAO) -> Collect at respective DAO.
  - Applied at Ilaka Administration Office / local distribution team -> Collect per respective distribution center notice.
- Required at pickup: Applicant in person (for verification), original Nepali Citizenship Certificate, Confirmation Page / Enrollment Slip, Card Ready SMS, and Application No. / NIN details.

### 1.4 If Card Is Not Printed / Rejected — ${site.url}/services/national-id/card-na-chhapiyema
- Mobile Team (घुम्ती टोली) enrollments: Cards are often distributed when the mobile distribution team revisits the ward/local level; inquire locally.
- Office enrollments delayed 1–2+ years: Check status on Citizen Portal:
  - \`Plan for Production\` / \`Approved\`: Still in printing queue; wait for printing SMS or download eNID if urgent.
  - \`Not Approved\` / \`Terminated\`: Application rejected due to mismatched details or biometric/document issue. Applicant must visit DAO/enrollment unit with original citizenship AND original supporting document proving the corrected detail (e.g., spouse citizenship + marriage certificate if spouse name was wrong), plus submit the Card Rejection Form ("राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम" — free printable A4 PDF on NagarikPortal).
  - \`Receive at Delivery Location\`: Card is already printed and dispatched for pickup.

### 1.5 Update Details Before Card Printing (Schedule-8 / अनुसूची–८) — ${site.url}/services/national-id/chhapinu-aghi-ferbadal
- Applies when NIN is generated / details enrolled, physical card is NOT yet printed, and applicant needs to correct or add personal details under National ID Rule 12(2) using Schedule-8 (अनुसूची–८).
- Process: Check status to confirm card is unprinted -> gather original citizenship + original supporting document for the field being corrected -> visit DAO / NID Unit -> submit Schedule-8 form (free A4 PDF generator on NagarikPortal).

### 1.6 Update Details After Receiving Card & Card Replacement (Lost / Damaged / Destroyed)
- Guide URLs:
  - Update After Receiving Card: ${site.url}/services/national-id/card-aayapachhi-ferbadal
  - Lost, Damaged, Destroyed or Unusable Card: ${site.url}/services/national-id/card-pratilipi
- Official Revenue Fee: **NPR 500 (रु. ५००)** for card reprint/replacement.
- Step 1: Confirm at DAO/NID unit whether online payment or designated bank offline voucher applies.
- Step 2 (Online Payment Portal): Open \`https://citizenportal.donidcr.gov.np/en/nid-card-reprint\` (or \`/np/nid-card-reprint\`), verify details, pay NPR 500 via eSewa, Khalti, ConnectIPS, IME Pay, or card, and download the payment receipt/voucher.
- Step 2 (Offline Bank Voucher): Pay NPR 500 at the office's designated bank into government revenue account (राजस्व खाता) and keep the stamped bank voucher.
- Step 3: Fill the Card Replacement Form ("राष्ट्रिय परिचयपत्रको लागि दरखास्त फाराम (कार्डको प्रतिलिपि फाराम)") — printable exact A4 PDF available on NagarikPortal.
- Step 4: Submit printed application + NPR 500 receipt/voucher + original citizenship + supporting proof (e.g., marriage certificate / spouse citizenship / police report if stolen if requested) at DAO/NID unit.

### 1.7 Download eNID (Digital National ID Card) — ${site.url}/services/national-id/download-enid
- Official Portal: https://citizenportal.donidcr.gov.np (Citizen Portal -> Download eNID).
- Requirements: Registered NIN or Application Number, registered mobile number (receives 6-digit OTP), and citizenship details matching enrollment.
- PDF Unlock Password Formula: **First 4 letters of applicant's first name in UPPERCASE + Birth Year in Bikram Sambat (BS)** (no spaces).
  - Example: First name \`Sita\`, Birth year \`2055\` BS -> Password: \`SITA2055\`.
  - If first name has fewer than 4 letters (e.g., \`Ram\`), follow the exact first letters rule specified in the DONIDCR OTP manual (\`RAM2050\`).
  - Free Interactive PDF Password Calculator available on NagarikPortal.

---

## 2. Driving Licence (सवारी चालक अनुमतिपत्र) — ${site.url}/services/driving-licence
Responsible Office: Department of Transport Management (DoTM) — https://dotm.gov.np
Required Documents: Original & copy of Nepali citizenship certificate, passport-size photo, blood group proof, medical check-up proof (if requested), old licence (for renewal).
Process: Apply online via DoTM EDLVRS system -> pay prescribed fee -> pass written and trial exams on assigned date -> collect printed smart licence.
Free Printable A4 Forms: Medical & Blood Group Certificate (${site.url}/forms/driving-licence-medical-form) | Renewal / Category Add / Replacement Application (${site.url}/forms/driving-licence-application-form).

## 3. PAN Card / Permanent Account Number (स्थायी लेखा नम्बर) — ${site.url}/services/pan-card
Responsible Office: Inland Revenue Department (IRD) — https://ird.gov.np | https://taxpayerportal.ird.gov.np
Required Documents: Nepali citizenship or passport, passport-size photo, address proof, and business registration certificate (for business PAN).
Process: Submit form on Taxpayer Portal -> upload scanned documents -> visit nearest IRD/Taxpayer Service Office if verification requested -> receive PAN certificate.

## 4. Police Clearance / Character Certificate (प्रहरी रिपोर्ट) — ${site.url}/services/police-report
Responsible Office: Nepal Police — https://nepalpolice.gov.np
Required Documents: Original & copy of Nepali citizenship certificate, passport (for foreign travel/visa), passport-size photo, application & fee receipt.
Process: Apply in Nepal Police Online Clearance System -> pay fee -> submit/verify at assigned office -> download/collect police clearance certificate.
`;

  return new Response(doc, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
