import {
  renderImageSitemap,
  resolveRequestBaseUrl,
  XML_HEADERS,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return new Response(renderImageSitemap(baseUrl), { headers: XML_HEADERS });
}
