import { site, lp } from "./site";
import { dict } from "./i18n";

export const SITE_PUBLISHED_ISO = "2026-01-15T00:00:00.000Z";
export const SITE_MODIFIED_ISO = "2026-12-06T00:00:00.000Z";

const BASE_KEYWORDS = {
  en: [
    "Nepal government services",
    "NagarikPortal",
    "Nagarik Portal",
    "National ID Nepal",
    "National ID card Nepal status check",
    "NID help Nepal",
    "Rastriya Parichayapatra",
    "DONIDCR Citizen Portal",
    "eNID download",
    "NID toll free 1147",
    "SMS 30001 NIN check",
  ],
  np: [
    "नेपाल सरकारी सेवा",
    "NagarikPortal",
    "नागरिक पोर्टल",
    "राष्ट्रिय परिचयपत्र",
    "राष्ट्रिय परिचयपत्र अवस्था जाँच",
    "NID help Nepal",
    "Rastriya Parichayapatra",
    "DONIDCR",
    "eNID डाउनलोड",
    "टोल फ्री ११४७",
  ],
};

// canonical + hreflang + OpenGraph + Twitter + Bing/Geo/Dublin Core + keywords एकैचोटि
export function pageMetadata({
  lang,
  path = "/",
  title,
  description,
  image,
  keywords = [],
  type = "website",
  modifiedTime = SITE_MODIFIED_ISO,
}) {
  const t = dict[lang] ?? dict.en;
  const url = site.url + lp(lang, path);
  const og = image || "/og-image.png";
  const resolvedTitle = typeof title === "string" ? title : title?.absolute || site.name;
  const mergedKeywords = Array.from(new Set([...keywords, ...(BASE_KEYWORDS[lang] || BASE_KEYWORDS.en)]));
  const contentLang = lang === "np" ? "ne-NP" : "en";

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: url,
      languages: {
        en: site.url + lp("en", path),
        ne: site.url + lp("np", path),
        "x-default": site.url + lp("en", path),
      },
    },
    openGraph: {
      type,
      siteName: site.name,
      title: resolvedTitle,
      description,
      url,
      locale: t.ogLocale,
      alternateLocale: [dict[lang === "np" ? "en" : "np"].ogLocale],
      images: [
        {
          url: og,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${resolvedTitle} — ${site.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [og],
    },
    other: {
      "content-language": contentLang,
      "DC.title": resolvedTitle,
      "DC.description": description,
      "DC.language": contentLang,
      "og:updated_time": modifiedTime,
      "article:published_time": SITE_PUBLISHED_ISO,
      "article:modified_time": modifiedTime,
      "article:author": site.ownerUrl,
      "article:publisher": site.url,
    },
  };
}

const verification = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } }
    : {}),
};

export const rootMetadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  category: "Citizen Guide & Public Services",
  authors: [{ name: site.owner, url: site.ownerUrl }],
  creator: site.owner,
  publisher: site.name,
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "google-adsense-account": site.adsenseClient,
    "geo.region": "NP",
    "geo.country": "NP",
    "geo.placename": "Nepal",
    "geo.position": "27.7172;85.3240",
    ICBM: "27.7172, 85.3240",
    distribution: "global",
    rating: "general",
    "revisit-after": "3 days",
    "DC.coverage": "Nepal",
    "DC.creator": site.owner,
    "DC.publisher": site.name,
  },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
};

export function buildWebPageNode({
  url,
  name,
  description,
  lang,
  breadcrumbId,
  mainEntityId,
  keywords,
  hasPart,
}) {
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: lang === "np" ? "ne-NP" : "en",
    datePublished: SITE_PUBLISHED_ISO,
    dateModified: SITE_MODIFIED_ISO,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${site.url}/og-image.png`,
    },
    isPartOf: { "@id": `${site.url}/#website` },
    publisher: { "@id": `${site.url}/#org` },
    author: { "@type": "Person", name: site.owner, url: site.ownerUrl },
    ...(breadcrumbId ? { breadcrumb: { "@id": breadcrumbId } } : {}),
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    ...(hasPart && hasPart.length > 0 ? { hasPart } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".nid-subtitle", ".detail-lead", ".nid-faq-sec"],
    },
  };
}

export function buildBreadcrumbNode({ id, items }) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqNode({ id, url, faqs }) {
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    ...(url ? { url } : {}),
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildWebAppNode({ url, name, description, lang }) {
  return {
    "@type": "WebApplication",
    "@id": `${url}#tool`,
    name,
    description,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: lang === "np" ? ["ne-NP", "en"] : ["en", "ne-NP"],
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NPR",
    },
    provider: { "@id": `${site.url}/#org` },
  };
}
