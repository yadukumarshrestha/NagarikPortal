import { site } from "@/lib/site";
import { renderSitemapIndex, XML_HEADERS } from "@/lib/sitemaps";

export function GET() {
  const xml = renderSitemapIndex([
    { loc: `${site.url}/sitemaps/core.xml` },
    { loc: `${site.url}/sitemaps/services.xml` },
    { loc: `${site.url}/sitemaps/national-id.xml` },
    { loc: `${site.url}/sitemaps/images.xml` },
  ]);
  return new Response(xml, { headers: XML_HEADERS });
}
