import "../globals.css";
import Shell from "@/components/Shell";
import { bodyFont, displayFont } from "@/lib/fonts";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata;

export default function NpLayout({ children }) {
  return (
    <Shell lang="np" fonts={`${bodyFont.variable} ${displayFont.variable}`}>
      {children}
    </Shell>
  );
}
