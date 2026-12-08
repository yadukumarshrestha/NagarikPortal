import {
  getAllSitemapEntries,
  renderBilingualUrlSet,
  resolveRequestBaseUrl,
  XML_HEADERS,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  const xml = renderBilingualUrlSet(getAllSitemapEntries(), baseUrl);
  return new Response(xml, { headers: XML_HEADERS });
}
