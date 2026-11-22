import { site, lp } from "@/lib/site";
import { services } from "@/data/services";
import { pageSlugs } from "@/lib/i18n";

export default function sitemap() {
  const paths = ["/", ...pageSlugs.map((p) => `/${p}`), ...services.map((s) => `/services/${s.slug}`)];
  const now = new Date();
  return paths.flatMap((path) =>
    ["en", "np"].map((lang) => ({
      url: site.url + lp(lang, path),
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : path.startsWith("/services") ? 0.8 : 0.4,
      alternates: {
        languages: { en: site.url + lp("en", path), ne: site.url + lp("np", path) },
      },
    }))
  );
}
