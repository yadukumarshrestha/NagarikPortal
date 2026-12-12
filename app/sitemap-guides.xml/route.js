import {
  buildBilingualSitemapResponse,
  getNationalIdSitemapEntries,
  getServiceDetailSitemapEntries,
  resolveRequestBaseUrl,
} from "@/lib/sitemaps";

export function GET(request) {
  const baseUrl = resolveRequestBaseUrl(request);
  const entries = [
    ...getNationalIdSitemapEntries(),
    ...getServiceDetailSitemapEntries(),
  ];
  // A guide may be declared in both the curated NID list and service data.
  const uniqueEntries = [...new Map(entries.map((entry) => [entry.path, entry])).values()];
  return buildBilingualSitemapResponse(uniqueEntries, baseUrl);
}
