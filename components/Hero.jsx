"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { dict } from "@/lib/i18n";
import { lp } from "@/lib/site";

export default function Hero({ lang, items, popular }) {
  const t = dict[lang] ?? dict.en;
  const router = useRouter();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const k = q.trim().toLowerCase();
    if (!k) return [];
    return items.filter((s) => s.keywords.some((w) => w.toLowerCase().includes(k)));
  }, [q, items]);

  const submit = (e) => {
    e.preventDefault();
    if (results[0]) router.push(lp(lang, `/services/${results[0].slug}`));
  };

  const showList = focused && q.trim().length > 0;

  return (
    <section className="hero" id="search">
      <div className="container hero-inner">
        <p className="hero-hello rise" style={{ "--d": "0ms" }}>{t.hero.hello}</p>
        <h1 className="rise" style={{ "--d": "90ms" }}>{t.hero.title}</h1>
        <p className="hero-slogan rise" style={{ "--d": "180ms" }}>{t.slogan}</p>

        <form className="search rise" style={{ "--d": "270ms" }} onSubmit={submit} role="search">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="search-icon">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            placeholder={t.hero.placeholder}
            aria-label={t.hero.searchLabel}
            autoComplete="off"
          />
          <button type="submit" className="btn btn-accent">{t.hero.button}</button>

          {showList && (
            <ul className="suggest">
              {results.length === 0 && <li className="suggest-empty">{t.hero.none}</li>}
              {results.map((s) => (
                <li key={s.slug}>
                  <Link href={lp(lang, `/services/${s.slug}`)}>
                    <span className="suggest-emoji">{s.emoji}</span>
                    <span>
                      <strong>{s.name}</strong>
                      <small>{s.altName}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>

        <div className="popular rise" style={{ "--d": "360ms" }}>
          <span className="popular-label">{t.hero.popular}</span>
          {popular.map((s, i) => (
            <Link key={s.slug} href={lp(lang, `/services/${s.slug}`)} className="chip">
              <b>{i + 1}</b>
              {s.name}
            </Link>
          ))}
        </div>
      </div>

      <svg className="mountains" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 140V92l110-46 90 52 130-82 120 88 100-52 150 76 130-96 140 84 120-60 150 70 100-40v94z" fill="#173B63" opacity=".55" />
        <path d="M0 140v-30l140-34 100 38 160-56 130 52 170-48 140 44 150-60 130 56 120-32v70z" fill="#F6F8FB" />
      </svg>
    </section>
  );
}
