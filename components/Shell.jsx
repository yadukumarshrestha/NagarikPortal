import Header from "./Header";
import Footer from "./Footer";

// शेलले <html>/<body> रेंडर गर्दैन — त्यो रुट लेआउटद्वारा गरिन्छ।
export default function Shell({ lang, children }) {
  return (
    <>
      <a className="skip" href="#main">{lang === "np" ? "मुख्य सामग्रीमा जानुहोस्" : "Skip to content"}</a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
    </>
  );
}
