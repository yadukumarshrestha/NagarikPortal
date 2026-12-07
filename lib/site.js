// एउटै ठाउँबाट साइटको सेटिङ। Deploy गर्नुअघि NEXT_PUBLIC_SITE_URL सेट गर्नुहोस्।
function resolveSiteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/$/, "");
  if (!raw || /yourdomain\.com/i.test(raw) || /example\.com/i.test(raw)) {
    return "https://yadukumarshrestha.com.np";
  }
  return raw;
}

export const site = {
  name: "NagarikPortal",
  url: resolveSiteUrl(),
  owner: "Yadu Kumar Shrestha",
  ownerUrl: "https://yadukumarshrestha.com.np",
  email: "yadukumarrshrestha@gmail.com",
  whatsapp: "9813885176",
  whatsappLink: "https://wa.me/9779813885176",
  location: { en: "Nepal", np: "नेपाल" },
  social: [
    { label: "Facebook", url: "https://www.facebook.com/skyadu5176/" },
    { label: "Facebook Page", url: "https://www.facebook.com/profile.php?id=61583184962273" },
    { label: "GitHub", url: "https://github.com/yadukumarshrestha" },
  ],
  // Google AdSense
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-6670225324904207",
  adsenseSlot: process.env.NEXT_PUBLIC_ADSENSE_SLOT || "", // AdSense मा बनाएको ad unit ID
};

// भाषा अनुसार link: English => "/", नेपाली => "/np"
export const lp = (lang, path = "/", hash = "") => {
  const base = lang === "np" ? "/np" : "";
  const p = path === "/" ? base || "/" : base + path;
  return hash ? `${p}#${hash}` : p;
};
