import { site } from "@/lib/site";

// सबै crawler (Google, AI search bots) लाई अनुमति
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
