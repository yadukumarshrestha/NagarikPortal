import SitemapView from "@/components/views/SitemapView";
import { pageMetadata } from "@/lib/seo";
import { GLOBAL_SEO_TAGS } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/sitemap",
  title: "Sitemap — All Nepal Government Guides & Forms — NagarikPortal",
  description:
    "Browse the complete directory of NagarikPortal guides, National ID subpages, printable A4 PDF forms, XML sitemaps, and official Nepal government portals.",
  keywords: GLOBAL_SEO_TAGS.en,
});

export default function Page() {
  return <SitemapView lang="en" />;
}
