import {
  buildBilingualSitemapResponse,
  getCoreSitemapEntries,
  resolveRequestBaseUrl,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return buildBilingualSitemapResponse(getCoreSitemapEntries(), baseUrl);
}
