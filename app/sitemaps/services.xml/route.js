import { SERVICE_PATHS, renderBilingualUrlSet, XML_HEADERS } from "@/lib/sitemaps";

export function GET() {
  return new Response(renderBilingualUrlSet(SERVICE_PATHS), { headers: XML_HEADERS });
}
