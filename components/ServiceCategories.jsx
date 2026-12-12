"use client";
import { useState } from "react";
import Link from "next/link";
import {
  UserPlus,
  SearchCheck,
  CreditCard,
  Clock,
  FilePenLine,
  RefreshCw,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { lp } from "@/lib/site";

const iconMap = {
  "user-plus": UserPlus,
  "search-check": SearchCheck,
  "credit-card": CreditCard,
  clock: Clock,
  "file-pen": FilePenLine,
  refresh: RefreshCw,
  "shield-alert": ShieldAlert,
};

const toneMap = {
  "user-plus": "tone-crimson",
  "search-check": "tone-navy",
  "credit-card": "tone-amber",
  clock: "tone-slate",
  "file-pen": "tone-teal",
  refresh: "tone-indigo",
  "shield-alert": "tone-amber",
};

export default function ServiceCategories({ categories, lang, labels }) {
  const [selectedSlug, setSelectedSlug] = useState(null);

  if (!categories || categories.length === 0) return null;

  const activeCategory = categories.find((c) => c.slug === selectedSlug) || null;

  return (
    <section className="subcat-section" id="categories" aria-labelledby="subcat-heading">
      <div className="subcat-header">
        <h2 id="subcat-heading">{labels.categoriesTitle}</h2>
        <p>{labels.categoriesSub}</p>
      </div>

      <div className="subcat-grid">
        {categories.map((cat, index) => {
          const Icon = iconMap[cat.icon] || FilePenLine;
          const tone = toneMap[cat.icon] || "tone-navy";
          const num = String(index + 1).padStart(2, "0");
          const isSelected = selectedSlug === cat.slug;

          const cardInner = (
            <>
              <div className="subcat-top">
                <span className={`subcat-icon-box ${tone}`} aria-hidden="true">
                  <Icon size={21} strokeWidth={2} />
                </span>
                <span className="subcat-num tabular-nums">{num}</span>
              </div>

              <div className="subcat-body">
                <h3 className="subcat-title">{cat.title}</h3>
                <p className="subcat-desc">{cat.summary}</p>
              </div>

              <div className="subcat-foot">
                <span className="subcat-more">{labels.categoryCta}</span>
                <span className="subcat-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </div>
            </>
          );

          if (cat.href) {
            return (
              <Link key={cat.slug} href={lp(lang, cat.href)} className="subcat-card">
                {cardInner}
              </Link>
            );
          }

          return (
            <button
              key={cat.slug}
              type="button"
              className={`subcat-card ${isSelected ? "is-selected" : ""}`}
              aria-expanded={isSelected}
              onClick={() => setSelectedSlug((prev) => (prev === cat.slug ? null : cat.slug))}
            >
              {cardInner}
            </button>
          );
        })}
      </div>

      {activeCategory && (
        <div className="subcat-preview" role="region" aria-label={activeCategory.title}>
          <div className="subcat-preview-head">
            <div>
              {activeCategory.details?.fee && (
                <p className="subcat-preview-kicker tabular-nums">{activeCategory.details.fee}</p>
              )}
              <h3>{activeCategory.title}</h3>
            </div>
            <button
              type="button"
              className="subcat-preview-close"
              aria-label={labels.categoryClose}
              onClick={() => setSelectedSlug(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="subcat-preview-text">{activeCategory.summary}</p>

          {activeCategory.details?.bullets?.length > 0 && (
            <ul className="subcat-preview-list">
              {activeCategory.details.bullets.map((bullet) => (
                <li key={bullet}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="subcat-preview-actions">
            {activeCategory.details?.formHref && (
              <Link href={lp(lang, activeCategory.details.formHref)} className="btn btn-primary">
                <span>{activeCategory.details.formLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
            <a
              href="#docs-heading"
              className={activeCategory.details?.formHref ? "btn btn-ghost" : "btn btn-primary"}
            >
              {labels.docs}
            </a>
            <a href="#steps-heading" className="btn btn-ghost">
              {labels.steps}
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
