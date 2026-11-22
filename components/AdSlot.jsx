"use client";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import { dict } from "@/lib/i18n";

// NEXT_PUBLIC_ADSENSE_SLOT (वा slot prop) नभए केही देखाउँदैन — खाली box बन्दैन।
export default function AdSlot({ lang, slot }) {
  const t = dict[lang] ?? dict.en;
  const id = slot || site.adsenseSlot;
  const pushed = useRef(false);

  useEffect(() => {
    if (!id || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      /* ad blocker वा script लोड भएको छैन */
    }
  }, [id]);

  if (!id || !site.adsenseClient) return null;
  return (
    <aside className="ad container" aria-label={t.ad}>
      <span className="ad-label">{t.ad}</span>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={site.adsenseClient}
        data-ad-slot={id}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
