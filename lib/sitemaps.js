import {
  analyzeSitemapEntries,
  getServerSitemapIndexResponse,
  getServerSitemapResponse,
} from "next-advanced-sitemap";
import { site, lp } from "@/lib/site";
import { services } from "@/data/services";
import { forms } from "@/data/forms";
import { pageSlugs } from "@/lib/i18n";

// Verified W3C Datetime (YYYY-MM-DD) values matching actual content updates.
// Google Sitemaps Overview: never auto-stamp "now"; keep lastmod accurate and stable.
const LASTMOD = {
  home: "2026-12-14",
  sitemap: "2026-12-12",
  legalPages: "2026-12-10",
  services: "2026-12-14",
  guides: "2026-12-14",
  forms: "2026-12-12",
};

/**
 * Always resolve to the canonical site origin matching <link rel="canonical">
 * and robots.txt, per Google Sitemaps best practices (canonical URLs only).
 */
export function resolveRequestBaseUrl() {
  return site.url.replace(/\/$/, "");
}

export const CORE_PATHS = [
  { path: "/", lastmod: LASTMOD.home, changefreq: "daily", priority: 1.0 },
  { path: "/sitemap", lastmod: LASTMOD.sitemap, changefreq: "weekly", priority: 0.6 },
  ...pageSlugs.map((slug) => ({
    path: `/${slug}`,
    lastmod: LASTMOD.legalPages,
    changefreq: "monthly",
    priority: 0.4,
  })),
];

export const SERVICE_PATHS = services.map((s) => ({
  path: `/services/${s.slug}`,
  lastmod: LASTMOD.services,
  changefreq: "weekly",
  priority: 0.9,
  imagePath: s.image && !s.image.startsWith("http") ? s.image : null,
  image: s.image && s.image.startsWith("http") ? { url: s.image, title: `${s.name.en} — ${s.name.np}`, caption: `${s.name.en} (${s.name.np}) official Department of Passports gallery image.` } : undefined,
  imageTitle: `${s.name.en} — ${s.name.np}`,
  imageCaption: `${s.name.en} (${s.name.np}) document checklist and application guide in Nepal.`,
}));

export const FORM_PATHS = [
  {
    path: "/forms",
    lastmod: LASTMOD.forms,
    changefreq: "weekly",
    priority: 0.9,
    title: "Printable Nepal Government Forms (A4 PDF Directory)",
    caption: "Fill and print Nepali & English government A4 application forms on NagarikPortal.",
  },
  ...forms.map((f) => ({
    path: `/forms/${f.slug}`,
    lastmod: LASTMOD.forms,
    changefreq: "weekly",
    priority: 0.9,
  })),
];

export const NATIONAL_ID_ENTRIES = [
  {
    path: "/services/national-id/naya-darta",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "National ID New Registration Guide & Printable A4 Offline Form",
    caption: "9-step online Pre-Enrollment guide and digital A4 offline NID form in Nepal.",
  },
  {
    path: "/services/national-id/required-documents",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "National ID Required Documents in Nepal (Complete Checklist)",
    caption: "Original citizenship and conditional marriage, migration and date-of-birth documents for National ID registration.",
  },
  {
    path: "/services/national-id/awastha-jach",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "Check National ID Card Status Online & SMS 30001",
    caption: "Check NID card status via DONIDCR Citizen Portal and retrieve NIN via SMS 30001.",
  },
  {
    path: "/services/national-id/card-line-prakriya",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "National ID Card Collection Process (DAO & Ilaka Checklist)",
    caption: "Where to collect your printed National ID card and required pickup checklist.",
  },
  {
    path: "/services/national-id/card-na-chhapiyema",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "If National ID Card Is Not Printed & Card Rejection Form (A4 PDF)",
    caption: "Fix Not Approved, Terminated, Plan for Production and print Card Rejection Form.",
  },
  {
    path: "/services/national-id/chhapinu-aghi-ferbadal",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.8,
    title: "Update National ID Details Before Printing (Schedule-8 A4 Form)",
    caption: "Correct personal details before card printing using printable Schedule-8 A4 form.",
  },
  {
    path: "/services/national-id/card-aayapachhi-ferbadal",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.8,
    title: "Update Details After Receiving National ID Card (NPR 500 & Form)",
    caption: "NPR 500 online/bank reprint fee payment guide and printable A4 Replacement Form.",
  },
  {
    path: "/services/national-id/card-pratilipi",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "Lost, Damaged, Destroyed or Unusable National ID Card Replacement",
    caption: "Replace lost or damaged Nepal National ID card with NPR 500 fee and A4 form.",
  },
  {
    path: "/services/national-id/download-enid",
    lastmod: LASTMOD.guides,
    changefreq: "weekly",
    priority: 0.9,
    title: "Download eNID Card Online (OTP Manual & PDF Password)",
    caption: "6-digit SMS OTP steps and PDF password calculator to download digital eNID.",
  },
];

export function getCoreSitemapEntries() {
  return CORE_PATHS.map((entry) => ({
    ...entry,
    imagePath: entry.path === "/" ? "/og-image.png" : null,
    imageTitle: entry.path === "/" ? "NagarikPortal — Nepal Government Office Guide" : undefined,
    imageCaption:
      entry.path === "/"
        ? "Bilingual citizen guide for National ID, eNID, Driving Licence, PAN Card, and Police Report in Nepal."
        : undefined,
  }));
}

export function getNationalIdSitemapEntries() {
  return NATIONAL_ID_ENTRIES.map((e) => ({
    ...e,
    imagePath: "/images/services/national-id.jpg",
    imageTitle: e.title,
    imageCaption: e.caption,
  }));
}

// Include every published service sub-guide declared in the service data.
// This keeps the sitemap in sync when new category / quick-guide links are added.
export function getServiceDetailSitemapEntries() {
  const details = services.flatMap((service) => {
    const categories = (service.categories || []).map((item) => ({
      path: item.href,
      lastmod: LASTMOD.guides,
      changefreq: "weekly",
      priority: 0.8,
      title: item.title?.en || service.name.en,
      caption: item.summary?.en || service.short.en,
    }));
    const quickGuides = (service.quickGuides || []).map((item) => ({
      path: item.href,
      lastmod: LASTMOD.guides,
      changefreq: "weekly",
      priority: 0.8,
      title: item.title?.en || item.badge?.en || service.name.en,
      caption: item.summary?.en || item.description?.en || service.short.en,
    }));
    return [...categories, ...quickGuides];
  });

  // Keep the guide sitemap focused on service guide routes. Some service cards
  // link directly to printable forms; those belong only in sitemap-forms.xml.
  return details.filter(
    (entry) => typeof entry.path === "string" && entry.path.startsWith("/services/")
  );
}

export function getAllSitemapEntries() {
  const entries = [
    ...getCoreSitemapEntries(),
    ...SERVICE_PATHS,
    ...FORM_PATHS,
    ...getNationalIdSitemapEntries(),
    ...getServiceDetailSitemapEntries(),
  ];
  // Avoid duplicate <loc> values if a guide is also declared in a static list.
  return [...new Map(entries.map((entry) => [entry.path, entry])).values()];
}

export function toAdvancedSitemapEntries(entries, baseUrl = site.url) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const defaultOg = `${cleanBase}/og-image.png`;

  return entries.flatMap((entry) => {
    const enHref = cleanBase + lp("en", entry.path);
    const neHref = cleanBase + lp("np", entry.path);
    const alternates = [
      { hreflang: "en", href: enHref },
      { hreflang: "ne", href: neHref },
      { hreflang: "x-default", href: enHref },
    ];

    const imgLoc = entry.image?.url
      ? entry.image.url
      : entry.imagePath
        ? `${cleanBase}${entry.imagePath}`
        : entry.path === "/"
          ? defaultOg
          : null;

    const imgTitle = entry.image?.title || entry.imageTitle || entry.title || `${site.name} Guide`;
    const imgCaption = entry.image?.caption || entry.imageCaption || entry.caption || "";

    const images = imgLoc
      ? [
          {
            loc: imgLoc,
            title: imgTitle,
            ...(imgCaption ? { caption: imgCaption } : {}),
            geo_location: "Nepal",
          },
        ]
      : undefined;

    return ["en", "np"].map((lang) => ({
      url: lang === "en" ? enHref : neHref,
      lastmod: entry.lastmod || LASTMOD.home,
      changefreq: entry.changefreq || "weekly",
      priority: typeof entry.priority === "number" ? entry.priority : Number(entry.priority ?? 0.8),
      alternates,
      ...(images ? { images } : {}),
    }));
  });
}

function getSitemapOptions(baseUrl) {
  return {
    autoLastmod: false,
    sortByPriority: true,
    maxAge: 3600,
    strict: baseUrl.startsWith("https://"),
    trailingSlash: "remove",
  };
}

export function buildBilingualSitemapResponse(entries, baseUrl = site.url) {
  const mapped = toAdvancedSitemapEntries(entries, baseUrl);
  return getServerSitemapResponse(mapped, getSitemapOptions(baseUrl));
}

export function buildSitemapIndexResponse(sitemaps) {
  const indexEntries = sitemaps.map((sm) => ({
    loc: sm.loc,
    lastmod: sm.lastmod || LASTMOD.home,
  }));
  return getServerSitemapIndexResponse(indexEntries, {
    maxAge: 3600,
    autoLastmod: false,
  });
}

export function getSitemapIndexEntries(baseUrl = site.url) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  return [
    { loc: `${cleanBase}/sitemap-pages.xml`, lastmod: LASTMOD.home },
    { loc: `${cleanBase}/sitemap-services.xml`, lastmod: LASTMOD.services },
    { loc: `${cleanBase}/sitemap-guides.xml`, lastmod: LASTMOD.guides },
    { loc: `${cleanBase}/sitemap-forms.xml`, lastmod: LASTMOD.forms },
    { loc: `${cleanBase}/sitemap-images.xml`, lastmod: LASTMOD.services },
  ];
}

export function getImageSitemapEntries(baseUrl = site.url) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const homeAlternates = [
    { hreflang: "en", href: `${cleanBase}/` },
    { hreflang: "ne", href: `${cleanBase}/np` },
    { hreflang: "x-default", href: `${cleanBase}/` },
  ];

  const homeEntries = ["en", "np"].map((lang) => ({
    url: lang === "en" ? `${cleanBase}/` : `${cleanBase}/np`,
    lastmod: LASTMOD.home,
    changefreq: "daily",
    priority: 1.0,
    alternates: homeAlternates,
    images: [
      {
        loc: `${cleanBase}/og-image.png`,
        title:
          lang === "np"
            ? `${site.name} — नेपाल सरकारी सेवा गाइड`
            : `${site.name} — Nepal Government Services Guide`,
        caption:
          lang === "np"
            ? "राष्ट्रिय परिचयपत्र, लाइसेन्स, प्यान र प्रहरी रिपोर्ट गाइड।"
            : "Bilingual guide to National ID, Driving Licence, PAN Card and Police Report in Nepal.",
        geo_location: "Nepal",
      },
      {
        loc: `${cleanBase}/images/hero-portal.jpg`,
        title:
          lang === "np"
            ? "नेपाल सरकारी सेवा नागरिक पोर्टल"
            : "Nepal Government Office Services Portal Guide",
        caption: "NagarikPortal citizen guide hero illustration.",
        geo_location: "Nepal",
      },
    ],
  }));

  const serviceEntries = services
    .filter((s) => s.image)
    .flatMap((s) => {
      const enHref = cleanBase + lp("en", `/services/${s.slug}`);
      const neHref = cleanBase + lp("np", `/services/${s.slug}`);
      return ["en", "np"].map((lang) => ({
        url: lang === "en" ? enHref : neHref,
        lastmod: LASTMOD.services,
        changefreq: "weekly",
        priority: 0.9,
        alternates: [
          { hreflang: "en", href: enHref },
          { hreflang: "ne", href: neHref },
          { hreflang: "x-default", href: enHref },
        ],
        images: [
          {
            loc: `${cleanBase}${s.image}`,
            title: `${s.name[lang]} — ${s.office[lang]}`,
            caption: s.short[lang],
            geo_location: "Nepal",
          },
        ],
      }));
    });

  return [...homeEntries, ...serviceEntries];
}

export function buildImageSitemapResponse(baseUrl = site.url) {
  return getServerSitemapResponse(getImageSitemapEntries(baseUrl), getSitemapOptions(baseUrl));
}

export function getSitemapHealthReport(baseUrl = site.url) {
  return analyzeSitemapEntries(toAdvancedSitemapEntries(getAllSitemapEntries(), baseUrl));
}

export function getAllBilingualUrls() {
  return toAdvancedSitemapEntries(getAllSitemapEntries(), site.url).map((entry) => entry.url);
}
