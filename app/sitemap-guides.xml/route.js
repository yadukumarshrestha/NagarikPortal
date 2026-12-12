import {
  buildBilingualSitemapResponse,
  getNationalIdSitemapEntries,
  resolveRequestBaseUrl,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return buildBilingualSitemapResponse(getNationalIdSitemapEntries(), baseUrl);
}
