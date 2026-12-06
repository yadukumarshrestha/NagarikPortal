import { CORE_PATHS, renderBilingualUrlSet, XML_HEADERS } from "@/lib/sitemaps";

export function GET() {
  const entries = CORE_PATHS.map((entry) => ({
    ...entry,
    title: entry.path === "/" ? "NagarikPortal — Nepal Government Office Guide" : undefined,
    caption:
      entry.path === "/"
        ? "Bilingual citizen guide for National ID, eNID, Driving Licence, PAN Card, and Police Report in Nepal."
        : undefined,
  }));
  return new Response(renderBilingualUrlSet(entries), { headers: XML_HEADERS });
}
