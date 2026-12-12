import "../globals.css";
import Shell from "@/components/Shell";
import { bodyFont, displayFont } from "@/lib/fonts";
import { rootMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = rootMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e2a47",
};

export default function NpLayout({ children }) {
  return (
    <html lang="ne" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <head>
        {site.adsenseClient && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        <Shell lang="np">{children}</Shell>
      </body>
    </html>
  );
}
