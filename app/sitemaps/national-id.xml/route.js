import {
  getNationalIdSitemapEntries,
  renderBilingualUrlSet,
  resolveRequestBaseUrl,
  XML_HEADERS,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return new Response(renderBilingualUrlSet(getNationalIdSitemapEntries(), baseUrl), {
    headers: XML_HEADERS,
  });
}
