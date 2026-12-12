import {
  buildImageSitemapResponse,
  resolveRequestBaseUrl,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return buildImageSitemapResponse(baseUrl);
}
