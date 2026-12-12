import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export function GET() {
  const rawId = (site.adsenseClient || "ca-pub-6670225324904207").trim();
  const publisherId = rawId.startsWith("ca-") ? rawId.slice(3) : rawId;
  const body = `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Robots-Tag": "all",
    },
  });
}
