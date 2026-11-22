import { site, lp } from "./site";
import { dict } from "./i18n";

// canonical + hreflang + OpenGraph + Twitter एकैचोटि
export function pageMetadata({ lang, path = "/", title, description, image }) {
  const t = dict[lang];
  const url = site.url + lp(lang, path);
  const og = image || "/og-image.png";
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: site.url + lp("en", path),
        ne: site.url + lp("np", path),
        "x-default": site.url + lp("en", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url,
      locale: t.ogLocale,
      alternateLocale: [dict[lang === "np" ? "en" : "np"].ogLocale],
      images: [{ url: og, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

export const rootMetadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.owner, url: site.ownerUrl }],
  creator: site.owner,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: { "google-adsense-account": site.adsenseClient },
};
