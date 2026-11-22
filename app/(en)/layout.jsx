import "../globals.css";
import Shell from "@/components/Shell";
import { bodyFont, displayFont } from "@/lib/fonts";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata;

export default function EnLayout({ children }) {
  return (
    <Shell lang="en" fonts={`${bodyFont.variable} ${displayFont.variable}`}>
      {children}
    </Shell>
  );
}
