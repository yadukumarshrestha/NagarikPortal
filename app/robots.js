import { site } from "@/lib/site";

// Google Search, Bing, and AI discovery / generative search crawlers allowed with complete sitemaps
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Google-Extended",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "anthropic-ai",
          "PerplexityBot",
          "Applebot",
        ],
        allow: "/",
      },
    ],
    sitemap: [
      `${site.url}/sitemap.xml`,
      `${site.url}/sitemaps/national-id.xml`,
      `${site.url}/sitemaps/services.xml`,
      `${site.url}/sitemaps/core.xml`,
      `${site.url}/sitemaps/images.xml`,
    ],
    host: site.url,
  };
}
