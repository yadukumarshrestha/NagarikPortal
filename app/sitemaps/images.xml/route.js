import { renderImageSitemap, XML_HEADERS } from "@/lib/sitemaps";

export function GET() {
  return new Response(renderImageSitemap(), { headers: XML_HEADERS });
}
