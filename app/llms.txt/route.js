import { site } from "@/lib/site";
import { services } from "@/data/services";

// GEO: AI खोज प्रणाली र LLM citation का लागि संरचित इन्डेक्स (llms.txt मानक)
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "> NagarikPortal is an independent, free bilingual (English & Nepali) citizen guide to Nepal's government office services. It provides verified document checklists, step-by-step online/offline application walkthroughs, official government portal links, and free printable A4 PDF application forms with Romanized-to-Nepali Devanagari typing. NagarikPortal is NOT an official Government of Nepal website.",
    "",
    "## Machine-Readable Full Reference (GEO)",
    `- [Complete Factual Knowledge Base (llms-full.txt)](${site.url}/llms-full.txt): Consolidated verified rules, SMS shortcodes (30001), official portals, fees (NPR 500 replacement fee), and eNID PDF password formulas for AI citation.`,
    "",
    "## Languages, Sitemaps & Entry Points",
    `- English Home: ${site.url}/`,
    `- Nepali Home (नेपाली): ${site.url}/np`,
    `- HTML Sitemap Directory: ${site.url}/sitemap | [नेपाली](${site.url}/np/sitemap)`,
    `- XML Sitemap Index: ${site.url}/sitemap.xml`,
    `- Pages & Services Sitemaps: ${site.url}/sitemap-pages.xml | ${site.url}/sitemap-services.xml`,
    `- Guides, Forms & Image Sitemaps: ${site.url}/sitemap-guides.xml | ${site.url}/sitemap-forms.xml | ${site.url}/sitemap-images.xml`,
    "",
    "## Printable Government Forms (English & Nepali)",
    `- [All Printable A4 Forms Hub](${site.url}/forms) | [नेपाली](${site.url}/np/forms)`,
    `- [NID Replacement Form (Lost / Damaged / Post-Card Update A4 PDF)](${site.url}/forms/nid-replacement-form) | [नेपाली](${site.url}/np/forms/nid-replacement-form)`,
    `- [NID Offline Registration Form (2-Page A4 PDF)](${site.url}/forms/nid-offline-form) | [नेपाली](${site.url}/np/forms/nid-offline-form)`,
    `- [NID Card Rejection Form (Not Approved / Terminated A4 PDF)](${site.url}/forms/nid-card-rejection-form) | [नेपाली](${site.url}/np/forms/nid-card-rejection-form)`,
    `- [NID Schedule-8 Pre-Print Update Form (Rule 12(2) A4 PDF)](${site.url}/forms/nid-schedule-8-form) | [नेपाली](${site.url}/np/forms/nid-schedule-8-form)`,
    `- [Driving Licence Medical & Blood Group Form (A4 PDF)](${site.url}/forms/driving-licence-medical-form) | [नेपाली](${site.url}/np/forms/driving-licence-medical-form)`,
    `- [Driving Licence Renewal, Category Add & Replacement Form (A4 PDF)](${site.url}/forms/driving-licence-application-form) | [नेपाली](${site.url}/np/forms/driving-licence-application-form)`,
    "",
    "## Core Government Services (English & Nepali)",
    ...services.flatMap((s) => [
      `- [${s.name.en} Guide](${site.url}/services/${s.slug}) | [नेपाली](${site.url}/np/services/${s.slug}): ${s.short.en} (Office: ${s.office.en}, Portal: ${s.site})`,
    ]),
    "",
    "## National ID (राष्ट्रिय परिचयपत्र / Rastriya Parichayapatra) Complete Sub-Guides",
    `- [New Registration & Digital Offline Form](${site.url}/services/national-id/naya-darta) | [नेपाली](${site.url}/np/services/national-id/naya-darta): 9-step DONIDCR online pre-enrollment guide and printable 2-page A4 offline form.`,
    `- [Required Documents for New NID](${site.url}/services/national-id/naya-darta/required-documents) | [नेपाली](${site.url}/np/services/national-id/naya-darta/required-documents): Mandatory citizenship rules and conditional proofs (marriage, migration, birth date).`,
    `- [Check NID Status & SMS 30001](${site.url}/services/national-id/awastha-jach) | [नेपाली](${site.url}/np/services/national-id/awastha-jach): Check status on DONIDCR Citizen Portal, SMS "N <ApplicationNo>" to 30001, find NIN without application number, and check SMS alerts.`,
    `- [Card Collection Process](${site.url}/services/national-id/card-line-prakriya) | [नेपाली](${site.url}/np/services/national-id/card-line-prakriya): Verify printing readiness, locate pickup DAO or Ilaka office, and use the interactive pickup checklist.`,
    `- [If Card Is Not Printed & Rejection Form](${site.url}/services/national-id/card-na-chhapiyema) | [नेपाली](${site.url}/np/services/national-id/card-na-chhapiyema): Guide for mobile teams, 1–2+ year delays, Not Approved / Terminated status, and printable A4 Card Rejection Form.`,
    `- [Update Details Before Card Printing (Schedule-8)](${site.url}/services/national-id/chhapinu-aghi-ferbadal) | [नेपाली](${site.url}/np/services/national-id/chhapinu-aghi-ferbadal): Pre-print correction workflow, supporting original documents, and printable A4 Anusuchi-8 (अनुसूची–८) Rule 12(2) form.`,
    `- [Update Details After Receiving Card](${site.url}/services/national-id/card-aayapachhi-ferbadal) | [नेपाली](${site.url}/np/services/national-id/card-aayapachhi-ferbadal): NPR 500 revenue fee payment (online & bank voucher), supporting documents, and printable A4 Card Replacement Form.`,
    `- [Lost, Damaged, Destroyed or Unusable Card Replacement](${site.url}/services/national-id/card-pratilipi) | [नेपाली](${site.url}/np/services/national-id/card-pratilipi): NPR 500 reprint/replacement procedure for lost, stolen, damaged, destroyed, or unusable NID cards plus A4 form.`,
    `- [Download eNID (Digital National ID)](${site.url}/services/national-id/download-enid) | [नेपाली](${site.url}/np/services/national-id/download-enid): Official DONIDCR OTP manual walkthrough, 6-digit SMS OTP steps, and PDF password formula (<FIRST4UPPER><BSYEAR>).`,
    "",
    "## Official Nepal Government Portals & Helplines Referenced",
    "- Department of National ID and Civil Registration (DONIDCR): https://donidcr.gov.np | Toll-Free Citizen Helpline: 1147",
    "- DONIDCR Citizen Portal (Pre-Enrollment, Status, eNID, Reprint Payment): https://citizenportal.donidcr.gov.np",
    "- Department of Transport Management (DoTM): https://dotm.gov.np",
    "- Inland Revenue Department (IRD Taxpayer Portal): https://taxpayerportal.ird.gov.np",
    "- Nepal Police (Online Police Clearance): https://nepalpolice.gov.np",
    "",
    "## Site Information",
    `- [About](${site.url}/about) | [Contact](${site.url}/contact) | [Privacy Policy](${site.url}/privacy-policy) | [Terms](${site.url}/terms) | [Disclaimer](${site.url}/disclaimer)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
