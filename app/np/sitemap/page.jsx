import SitemapView from "@/components/views/SitemapView";
import { pageMetadata } from "@/lib/seo";
import { GLOBAL_SEO_TAGS } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "np",
  path: "/sitemap",
  title: "साइटम्याप — सम्पूर्ण सरकारी सेवा र फारामको सूची — NagarikPortal",
  description:
    "NagarikPortal मा उपलब्ध सबै सरकारी सेवा गाइड, राष्ट्रिय परिचयपत्र उप-पृष्ठ, प्रिन्ट गर्न मिल्ने A4 फाराम, XML साइटम्याप र आधिकारिक पोर्टल सूची।",
  keywords: GLOBAL_SEO_TAGS.np,
});

export default function Page() {
  return <SitemapView lang="np" />;
}
