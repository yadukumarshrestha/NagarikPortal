import { site } from "@/lib/site";

export default function manifest() {
  return {
    name: `${site.name} — Nepal Government Office Guide`,
    short_name: site.name,
    description:
      "Free bilingual Nepal government service guide: National ID, eNID download, driving licence, PAN card, and police report.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f8fa",
    theme_color: "#0e2a47",
    lang: "en",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
