import {
  getCoreSitemapEntries,
  renderBilingualUrlSet,
  resolveRequestBaseUrl,
  XML_HEADERS,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return new Response(renderBilingualUrlSet(getCoreSitemapEntries(), baseUrl), {
    headers: XML_HEADERS,
  });
}
