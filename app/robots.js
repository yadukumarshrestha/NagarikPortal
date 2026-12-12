import { site } from "@/lib/site";

// Google Search, AdSense, Bing, and AI discovery crawlers allowed with canonical Sitemap Index
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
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
        disallow: "/api/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
