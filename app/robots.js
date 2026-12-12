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
          "Mediapartners-Google",
          "Googlebot",
          "Googlebot-Image",
          "Google-Extended",
          "Bingbot",
          "msnbot",
          "MicrosoftPreview",
          "DuckDuckBot",
          "Yandex",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-Web",
          "anthropic-ai",
          "PerplexityBot",
          "Perplexity-User",
          "Applebot",
          "Applebot-Extended",
          "Meta-ExternalAgent",
        ],
        allow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
