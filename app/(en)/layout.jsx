import "../globals.css";
import Shell from "@/components/Shell";
import { bodyFont, displayFont } from "@/lib/fonts";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e2a47",
};

export default function EnLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <Shell lang="en">{children}</Shell>
      </body>
    </html>
  );
}
