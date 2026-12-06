"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, X } from "lucide-react";
import { dict } from "@/lib/i18n";
import { lp } from "@/lib/site";
import { searchTopics } from "@/data/searchIndex";

export default function Hero({ lang, items, popular, topics = [] }) {
  const t = dict[lang] ?? dict.en;
  const router = useRouter();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [submittedQuery, setSubmittedQuery] = useState("");

  useEffect(() => {
    try {
      const param = new URLSearchParams(window.location.search).get("q");
      if (param) {
        setQ(param);
        setSubmittedQuery(param);
      }
    } catch {
      /* ignore URL parse error */
    }
  }, []);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    return searchTopics(topics, q);
  }, [q, topics]);

  const submittedResults = useMemo(() => {
    if (!submittedQuery.trim()) return [];
    return searchTopics(topics, submittedQuery);
  }, [submittedQuery, topics]);

  const submit = (e) => {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;
    if (results.length === 1) {
      router.push(lp(lang, results[0].href));
      return;
    }
    setSubmittedQuery(trimmed);
    setFocused(false);
  };

  const clearSearch = () => {
    setQ("");
    setSubmittedQuery("");
    setFocused(false);
  };

  const showDropdown = focused && q.trim().length > 0;
  const showPanel = submittedQuery.trim().length > 0 && !showDropdown;

  return (
    <section className="hero" id="search">
      <img
        src="/images/hero-portal.jpg"
        alt=""
        aria-hidden="true"
        className="hero-bg-img"
        referrerPolicy="no-referrer"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-inner">
        <p className="hero-hello rise" style={{ "--d": "0ms" }}>
          {t.hero.hello}
        </p>
        <h1 className="rise" style={{ "--d": "80ms" }}>
          {t.hero.title}
        </h1>
        <p className="hero-slogan rise" style={{ "--d": "160ms" }}>
          {t.slogan}
        </p>

        <form className="search rise" style={{ "--d": "240ms" }} onSubmit={submit} role="search">
          <Search size={20} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              if (!e.target.value.trim()) setSubmittedQuery("");
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            placeholder={t.hero.placeholder}
            aria-label={t.hero.searchLabel}
            autoComplete="off"
          />
          {q.trim() && (
            <button
              type="button"
              className="search-clear"
              aria-label={t.hero.clearSearch}
              onClick={clearSearch}
            >
              <X size={17} aria-hidden="true" />
            </button>
          )}
          <button type="submit" className="btn btn-accent search-submit">
            {t.hero.button}
          </button>

          {showDropdown && (
            <ul className="suggest" role="listbox" aria-label={t.hero.resultsHeading}>
              {results.length === 0 ? (
                <li className="suggest-empty">{t.hero.none}</li>
              ) : (
                <>
                  <li className="suggest-meta" aria-hidden="true">
                    <span>{t.hero.resultsHeading}</span>
                    <strong className="tabular-nums">{results.length}</strong>
                  </li>
                  {results.map((item) => (
                    <li key={item.id}>
                      <Link href={lp(lang, item.href)}>
                        <span className="suggest-emoji" aria-hidden="true">{item.emoji}</span>
                        <span className="suggest-copy">
                          <span className="suggest-badge">{item.badge}</span>
                          <strong>{item.title}</strong>
                          <small>{item.desc}</small>
                        </span>
                        <ArrowRight size={16} className="suggest-arrow" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </>
              )}
            </ul>
          )}
        </form>

        {showPanel && (
          <div className="hero-results" role="region" aria-label={t.hero.resultsHeading}>
            <div className="hero-results-head">
              <h2>
                {t.hero.resultsHeading}: &ldquo;{submittedQuery}&rdquo; ({submittedResults.length})
              </h2>
              <button type="button" className="hero-results-close" onClick={clearSearch}>
                <X size={15} aria-hidden="true" />
                <span>{t.hero.clearSearch}</span>
              </button>
            </div>
            {submittedResults.length === 0 ? (
              <p className="hero-results-empty">{t.hero.none}</p>
            ) : (
              <div className="hero-results-grid">
                {submittedResults.map((item) => (
                  <Link key={item.id} href={lp(lang, item.href)} className="hero-result-card">
                    <div className="hero-result-top">
                      <span className="hero-result-emoji" aria-hidden="true">{item.emoji}</span>
                      <span className="hero-result-badge">{item.badge}</span>
                      <ArrowRight size={15} className="hero-result-arrow" aria-hidden="true" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="popular rise" style={{ "--d": "320ms" }}>
          <span className="popular-label">{t.hero.popular}</span>
          <div className="popular-list">
            {popular.map((s, i) => (
              <Link key={s.slug} href={lp(lang, `/services/${s.slug}`)} className="quick-link">
                <span className="quick-num tabular-nums">0{i + 1}</span>
                <span>{s.name}</span>
              </Link>
            ))}
            <Link href={lp(lang, "/services/national-id/awastha-jach")} className="quick-link">
              <span className="quick-num tabular-nums">05</span>
              <span>{lang === "np" ? "अवस्था जाँच (30001)" : "NID Status (30001)"}</span>
            </Link>
            <Link href={lp(lang, "/services/national-id/card-na-chhapiyema")} className="quick-link">
              <span className="quick-num tabular-nums">06</span>
              <span>{lang === "np" ? "कार्ड नछापिएमा / फाराम" : "NID Not Printed / Rejection"}</span>
            </Link>
            <Link href={lp(lang, "/services/national-id/card-line-prakriya")} className="quick-link">
              <span className="quick-num tabular-nums">07</span>
              <span>{lang === "np" ? "कार्ड कसरी लिने" : "Card Collection"}</span>
            </Link>
            <Link href={lp(lang, "/services/national-id/download-enid")} className="quick-link">
              <span className="quick-num tabular-nums">08</span>
              <span>{lang === "np" ? "eNID डाउनलोड" : "Download eNID"}</span>
            </Link>
          </div>
        </div>
      </div>

      <svg className="mountains" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120V78l120-42 100 46 140-70 130 74 110-44 160 66 130-80 140 70 120-50 160 58 130-34v68z" fill="#132f58" opacity=".45" />
        <path d="M0 120v-24l150-30 110 34 160-48 140 44 170-40 140 36 160-50 130 46 140-26 140 20v38z" fill="#f7f8fa" />
      </svg>
    </section>
  );
}
