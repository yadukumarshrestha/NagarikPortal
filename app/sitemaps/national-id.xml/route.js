import { site } from "@/lib/site";
import { NATIONAL_ID_ENTRIES, renderBilingualUrlSet, XML_HEADERS } from "@/lib/sitemaps";

export function GET() {
  const entries = NATIONAL_ID_ENTRIES.map((e) => ({
    ...e,
    image: {
      url: `${site.url}/images/services/national-id.jpg`,
      title: e.title,
      caption: e.caption,
    },
  }));
  return new Response(renderBilingualUrlSet(entries), { headers: XML_HEADERS });
}
