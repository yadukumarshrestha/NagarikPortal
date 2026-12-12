import {
  buildSitemapIndexResponse,
  getSitemapIndexEntries,
  resolveRequestBaseUrl,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return buildSitemapIndexResponse(getSitemapIndexEntries(baseUrl));
}
