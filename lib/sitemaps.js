import { site, lp } from "@/lib/site";
import { services } from "@/data/services";
import { forms } from "@/data/forms";
import { pageSlugs } from "@/lib/i18n";

const SITE_LASTMOD = "2026-12-12";

export function xmlEscape(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function resolveRequestBaseUrl(request) {
  const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/$/, "");
  if (envUrl && !/yourdomain\.com|example\.com/i.test(envUrl)) {
    return envUrl;
  }
  if (request && typeof request.headers?.get === "function") {
    const rawHost = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
      .split(",")[0]
      .trim();
    const hostOnly = rawHost.split(":")[0].toLowerCase();
    if (
      hostOnly &&
      hostOnly !== "localhost" &&
      hostOnly !== "127.0.0.1" &&
      hostOnly !== "0.0.0.0"
    ) {
      const rawProto = (request.headers.get("x-forwarded-proto") || "https")
        .split(",")[0]
        .trim()
        .toLowerCase();
      const proto = rawProto === "http" ? "http" : "https";
      return `${proto}://${rawHost}`;
    }
  }
  return site.url;
}

export const CORE_PATHS = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/sitemap", changefreq: "weekly", priority: "0.6" },
  ...pageSlugs.map((slug) => ({ path: `/${slug}`, changefreq: "monthly", priority: "0.4" })),
];

export const SERVICE_PATHS = services.map((s) => ({
  path: `/services/${s.slug}`,
  changefreq: "weekly",
  priority: s.slug === "national-id" ? "0.95" : "0.9",
  imagePath: s.image || null,
  imageTitle: `${s.name.en} — ${s.name.np}`,
  imageCaption: `${s.name.en} (${s.name.np}) document checklist and application guide in Nepal.`,
}));

export const FORM_PATHS = [
  {
    path: "/forms",
    changefreq: "weekly",
    priority: "0.9",
    title: "Printable Nepal Government Forms (A4 PDF Directory)",
    caption: "Fill and print Nepali & English government A4 application forms on NagarikPortal.",
  },
  ...forms.map((f) => ({
    path: `/forms/${f.slug}`,
    changefreq: "weekly",
    priority: "0.9",
    imagePath:
      f.serviceSlug === "driving-licence"
        ? "/images/services/driving-licence.png"
        : "/images/services/national-id.jpg",
    imageTitle: `${f.name.en} — ${f.name.np}`,
    imageCaption: f.seoDesc.en,
  })),
];

export const NATIONAL_ID_ENTRIES = [
  {
    path: "/services/national-id/naya-darta",
    changefreq: "weekly",
    priority: "0.9",
    title: "National ID New Registration Guide & Printable A4 Offline Form",
    caption: "9-step online Pre-Enrollment guide and digital A4 offline NID form in Nepal.",
  },
  {
    path: "/services/national-id/naya-darta/required-documents",
    changefreq: "weekly",
    priority: "0.85",
    title: "Required Documents for National ID Registration in Nepal",
    caption: "Mandatory citizenship rules and conditional marriage/migration documents checklist.",
  },
  {
    path: "/services/national-id/awastha-jach",
    changefreq: "weekly",
    priority: "0.9",
    title: "Check National ID Card Status Online & SMS 30001",
    caption: "Check NID card status via DONIDCR Citizen Portal and retrieve NIN via SMS 30001.",
  },
  {
    path: "/services/national-id/card-line-prakriya",
    changefreq: "weekly",
    priority: "0.9",
    title: "National ID Card Collection Process (DAO & Ilaka Checklist)",
    caption: "Where to collect your printed National ID card and required pickup checklist.",
  },
  {
    path: "/services/national-id/card-na-chhapiyema",
    changefreq: "weekly",
    priority: "0.9",
    title: "If National ID Card Is Not Printed & Card Rejection Form (A4 PDF)",
    caption: "Fix Not Approved, Terminated, Plan for Production and print Card Rejection Form.",
  },
  {
    path: "/services/national-id/chhapinu-aghi-ferbadal",
    changefreq: "weekly",
    priority: "0.85",
    title: "Update National ID Details Before Printing (Schedule-8 A4 Form)",
    caption: "Correct personal details before card printing using printable Schedule-8 A4 form.",
  },
  {
    path: "/services/national-id/card-aayapachhi-ferbadal",
    changefreq: "weekly",
    priority: "0.85",
    title: "Update Details After Receiving National ID Card (NPR 500 & Form)",
    caption: "NPR 500 online/bank reprint fee payment guide and printable A4 Replacement Form.",
  },
  {
    path: "/services/national-id/card-pratilipi",
    changefreq: "weekly",
    priority: "0.9",
    title: "Lost, Damaged, Destroyed or Unusable National ID Card Replacement",
    caption: "Replace lost or damaged Nepal National ID card with NPR 500 fee and A4 form.",
  },
  {
    path: "/services/national-id/download-enid",
    changefreq: "weekly",
    priority: "0.9",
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
      changefreq: "weekly",
      priority: "0.85",
      title: item.title?.en || service.name.en,
      caption: item.summary?.en || service.short.en,
    }));
    const quickGuides = (service.quickGuides || []).map((item) => ({
      path: item.href,
      changefreq: "weekly",
      priority: "0.8",
      title: item.title?.en || item.badge?.en || service.name.en,
      caption: item.summary?.en || item.description?.en || service.short.en,
    }));
    return [...categories, ...quickGuides];
  });

  return details.filter((entry) => typeof entry.path === "string" && entry.path.startsWith("/"));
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

export function renderSitemapIndex(sitemaps) {
  const rows = sitemaps
    .map(
      (sm) => `  <sitemap>
    <loc>${xmlEscape(sm.loc)}</loc>
    <lastmod>${sm.lastmod || SITE_LASTMOD}</lastmod>
  </sitemap>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</sitemapindex>
`;
}

export function renderBilingualUrlSet(entries, baseUrl = site.url) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const defaultOg = `${cleanBase}/og-image.png`;
  const urlBlocks = entries.flatMap((entry) =>
    ["en", "np"].map((lang) => {
      const loc = cleanBase + lp(lang, entry.path);
      const enHref = cleanBase + lp("en", entry.path);
      const neHref = cleanBase + lp("np", entry.path);
      const imgLoc = entry.image?.url
        ? entry.image.url
        : entry.imagePath
          ? `${cleanBase}${entry.imagePath}`
          : entry.path === "/"
            ? defaultOg
            : null;
      const imgTitle = entry.image?.title || entry.imageTitle || entry.title || `${site.name} Guide`;
      const imgCaption = entry.image?.caption || entry.imageCaption || entry.caption || "";

      return `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <lastmod>${entry.lastmod || SITE_LASTMOD}</lastmod>
    <changefreq>${entry.changefreq || "weekly"}</changefreq>
    <priority>${entry.priority || "0.8"}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(enHref)}" />
    <xhtml:link rel="alternate" hreflang="ne" href="${xmlEscape(neHref)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(enHref)}" />${
        imgLoc
          ? `
    <image:image>
      <image:loc>${xmlEscape(imgLoc)}</image:loc>
      <image:title>${xmlEscape(imgTitle)}</image:title>${
              imgCaption
                ? `
      <image:caption>${xmlEscape(imgCaption)}</image:caption>`
                : ""
            }
    </image:image>`
          : ""
      }
  </url>`;
    })
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks.join("\n")}
</urlset>
`;
}

export function renderImageSitemap(baseUrl = site.url) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const imageEntries = [
    {
      pageUrl: `${cleanBase}/`,
      images: [
        {
          url: `${cleanBase}/og-image.png`,
          title: `${site.name} — Nepal Government Services Guide`,
          caption: "Bilingual guide to National ID, Driving Licence, PAN Card and Police Report in Nepal.",
        },
        {
          url: `${cleanBase}/images/hero-portal.jpg`,
          title: "Nepal Government Office Services Portal Guide",
          caption: "NagarikPortal citizen guide hero illustration.",
        },
      ],
    },
    ...services
      .filter((s) => s.image)
      .flatMap((s) =>
        ["en", "np"].map((lang) => ({
          pageUrl: cleanBase + lp(lang, `/services/${s.slug}`),
          images: [
            {
              url: `${cleanBase}${s.image}`,
              title: `${s.name[lang]} — ${s.office[lang]}`,
              caption: s.short[lang],
            },
          ],
        }))
      ),
  ];

  const blocks = imageEntries
    .map(
      (item) => `  <url>
    <loc>${xmlEscape(item.pageUrl)}</loc>
${item.images
  .map(
    (img) => `    <image:image>
      <image:loc>${xmlEscape(img.url)}</image:loc>
      <image:title>${xmlEscape(img.title)}</image:title>
      <image:caption>${xmlEscape(img.caption)}</image:caption>
    </image:image>`
  )
  .join("\n")}
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${blocks}
</urlset>
`;
}

export function getAllBilingualUrls() {
  const entries = [...CORE_PATHS, ...SERVICE_PATHS, ...FORM_PATHS, ...NATIONAL_ID_ENTRIES];
  return entries.flatMap((entry) =>
    ["en", "np"].map((lang) => site.url + lp(lang, entry.path))
  );
}

export const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=3600",
};
