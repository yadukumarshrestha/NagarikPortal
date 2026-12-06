import { site, lp } from "./site";
import { dict } from "./i18n";

const BASE_KEYWORDS = {
  en: [
    "Nepal government services",
    "NagarikPortal",
    "Nagarik Portal",
    "National ID Nepal",
    "NID help Nepal",
    "Rastriya Parichayapatra",
    "DONIDCR Citizen Portal",
    "eNID download",
  ],
  np: [
    "नेपाल सरकारी सेवा",
    "NagarikPortal",
    "नागरिक पोर्टल",
    "राष्ट्रिय परिचयपत्र",
    "NID help Nepal",
    "Rastriya Parichayapatra",
    "DONIDCR",
    "eNID डाउनलोड",
  ],
};

// canonical + hreflang + OpenGraph + Twitter + keywords एकैचोटि
export function pageMetadata({
  lang,
  path = "/",
  title,
  description,
  image,
  keywords = [],
  type = "website",
}) {
  const t = dict[lang] ?? dict.en;
  const url = site.url + lp(lang, path);
  const og = image || "/og-image.png";
  const resolvedTitle = typeof title === "string" ? title : title?.absolute || site.name;
  const mergedKeywords = Array.from(new Set([...keywords, ...(BASE_KEYWORDS[lang] || BASE_KEYWORDS.en)]));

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
  };
}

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
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } }
    : {}),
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
    isPartOf: { "@id": `${site.url}/#website` },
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
