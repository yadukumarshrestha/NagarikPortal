import {
  buildBilingualSitemapResponse,
  FORM_PATHS,
  resolveRequestBaseUrl,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return buildBilingualSitemapResponse(FORM_PATHS, baseUrl);
}
