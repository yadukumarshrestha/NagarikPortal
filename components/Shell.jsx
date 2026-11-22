import Script from "next/script";
import Header from "./Header";
import Footer from "./Footer";
import { dict } from "@/lib/i18n";
import { site } from "@/lib/site";

// शेलले <html>/<body> रेंडर गर्दैन — त्यो रुट लेआउटद्वारा गरिन्छ।
export default function Shell({ lang, fonts, children }) {
  const t = dict[lang] ?? dict.en;
  return (
    <>
      <a className="skip" href="#main">{lang === "np" ? "मुख्य सामग्रीमा जानुहोस्" : "Skip to content"}</a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      {site.adsenseClient && (
        <Script
          id="adsense"
          async
          strategy="afterInteractive"
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`}
        />
      )}
    </>
  );
}
