"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp, FilePenLine, Printer } from "lucide-react";
import { lp } from "@/lib/site";

export default function GuideFormLaunchCard({
  lang,
  formSlug,
  num,
  title,
  subtitle,
  primaryCta,
  inlineShowLabel,
  inlineHideLabel,
  metaLine,
  children,
}) {
  const isNp = lang === "np";
  const [showInline, setShowInline] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("autoprint") === "1") {
        setShowInline(true);
      }
    } catch {
      /* ignore URL parse errors */
    }
  }, []);

  const formHref = lp(lang, `/forms/${formSlug}`);

  return (
    <div className="guide-form-launch-wrap">
      <div className="guide-form-launch-card no-print">
        <div className="guide-form-launch-head">
          {num && <span className="guide-num tabular-nums">{num}</span>}
          <div className="guide-form-launch-copy">
            <h2>{title}</h2>
            <p>{subtitle}</p>
            {metaLine && <p className="guide-form-meta tabular-nums">{metaLine}</p>}
          </div>
        </div>

        <div className="guide-form-launch-actions">
          <Link href={formHref} className="btn btn-accent">
            <FilePenLine size={16} aria-hidden="true" />
            <span>
              {primaryCta || (isNp ? "A4 फाराम भर्ने पृष्ठ खोल्नुहोस्" : "Open Dedicated A4 Form Page")}
            </span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          {children && (
            <button
              type="button"
              className="btn btn-ghost"
              aria-expanded={showInline}
              onClick={() => setShowInline((v) => !v)}
            >
              <Printer size={15} aria-hidden="true" />
              <span>
                {showInline
                  ? inlineHideLabel || (isNp ? "यहीँ फाराम लुकाउनुहोस्" : "Hide Inline Preview")
                  : inlineShowLabel || (isNp ? "यही पृष्ठमा फाराम खोल्नुहोस्" : "Fill Form Inline Here")}
              </span>
              {showInline ? (
                <ChevronUp size={15} aria-hidden="true" />
              ) : (
                <ChevronDown size={15} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {showInline && children && <div className="guide-form-inline-body">{children}</div>}
    </div>
  );
}
