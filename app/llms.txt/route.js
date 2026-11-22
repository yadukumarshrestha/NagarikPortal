import { site } from "@/lib/site";
import { services } from "@/data/services";

// GEO: AI खोज प्रणालीका लागि साइटको छोटो सारांश (llms.txt परम्परा)
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "> Sajilo Sathi is a free, independent guide to Nepal's government services. For each service it lists required documents, application steps and a link to the official online form. Not an official government website.",
    "",
    "## Languages",
    `- English: ${site.url}/`,
    `- Nepali (नेपाली): ${site.url}/np`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name.en}](${site.url}/services/${s.slug}): ${s.short.en}`),
    "",
    "## About",
    `- [About](${site.url}/about)`,
    `- [Contact](${site.url}/contact)`,
    `- [Disclaimer](${site.url}/disclaimer)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
