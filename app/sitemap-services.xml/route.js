import {
  buildBilingualSitemapResponse,
  resolveRequestBaseUrl,
  SERVICE_PATHS,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return buildBilingualSitemapResponse(SERVICE_PATHS, baseUrl);
}
