import {
  FORM_PATHS,
  renderBilingualUrlSet,
  resolveRequestBaseUrl,
  XML_HEADERS,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  return new Response(renderBilingualUrlSet(FORM_PATHS, baseUrl), {
    headers: XML_HEADERS,
  });
}
