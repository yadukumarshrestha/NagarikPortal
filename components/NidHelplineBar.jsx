"use client";

import { useState } from "react";
import { PhoneCall, Copy, Check, Clock, ShieldCheck, MessageSquare } from "lucide-react";

export default function NidHelplineBar({ lang = "np", compact = false }) {
  const isNp = lang === "np";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText("1147");
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  if (compact) {
    return (
      <aside
        className="nid-helpline-strip no-print"
        aria-label={
          isNp
            ? "राष्ट्रिय परिचयपत्र विभाग टोल फ्री हेल्पलाइन ११४७"
            : "DONIDCR National ID Toll-Free Helpline 1147"
        }
      >
        <div className="nid-helpline-strip-info">
          <span className="nid-helpline-strip-badge" aria-hidden="true">
            <PhoneCall size={15} />
          </span>
          <p className="nid-helpline-strip-text">
            <strong>
              {isNp ? "DONIDCR हेल्पलाइन:" : "DONIDCR Helpline:"}{" "}
              <a href="tel:1147" className="nid-helpline-strip-num tabular-nums">
                1147
              </a>
            </strong>
            <span className="nid-helpline-strip-meta tabular-nums">
              {isNp
                ? "निःशुल्क · SMS: ३०००१ · सोम–शुक्र ९:००–१७:००"
                : "Toll-free · SMS: 30001 · Mon–Fri 9 AM–5 PM"}
            </span>
          </p>
        </div>

        <div className="nid-helpline-strip-actions">
          <a
            href="tel:1147"
            className="nid-strip-call-btn"
            title={isNp ? "११४७ मा सिधै फोन गर्नुहोस्" : "Direct call to 1147"}
          >
            <PhoneCall size={14} aria-hidden="true" />
            <span>{isNp ? "कल ११४७" : "Call 1147"}</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="nid-strip-copy-btn"
            aria-label={isNp ? "टोल फ्री नम्बर ११४७ कपी गर्नुहोस्" : "Copy 1147 toll-free number"}
          >
            {copied ? (
              <>
                <Check size={14} className="text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700 font-semibold">
                  {isNp ? "कपी भयो" : "Copied"}
                </span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>{isNp ? "कपी" : "Copy"}</span>
              </>
            )}
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="nid-helpline-card no-print"
      aria-label={
        isNp
          ? "राष्ट्रिय परिचयपत्र विभाग टोल फ्री हेल्पलाइन ११४७"
          : "DONIDCR National ID Toll-Free Helpline 1147"
      }
    >
      <div className="nid-helpline-left">
        <div className="nid-helpline-icon-wrap" aria-hidden="true">
          <PhoneCall size={22} className="nid-helpline-icon" />
        </div>
        <div className="nid-helpline-text">
          <div className="nid-helpline-tagline">
            <span className="nid-helpline-kicker">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>
                {isNp
                  ? "आधिकारिक सरकारी नागरिक हेल्पलाइन"
                  : "Official Government Citizen Support"}
              </span>
            </span>
            <span className="nid-helpline-dot" aria-hidden="true">·</span>
            <span className="nid-helpline-free">
              {isNp ? "नेपालभर निःशुल्क" : "Toll-Free Across Nepal"}
            </span>
          </div>
          <h2 className="nid-helpline-title">
            {isNp ? (
              <>
                राष्ट्रिय परिचयपत्र विभाग (DONIDCR) टोल फ्री नम्बर:{" "}
                <span className="nid-helpline-inline-num tabular-nums">११४७</span>
              </>
            ) : (
              <>
                Department of National ID (DONIDCR) Toll-Free:{" "}
                <span className="nid-helpline-inline-num tabular-nums">1147</span>
              </>
            )}
          </h2>
          <p className="nid-helpline-desc">
            {isNp
              ? "कार्ड नछापिएमा, अवस्था बुझ्न, विवरण सच्याउन वा अन्य समस्या परेमा नेपालका जुनसुकै मोबाइल वा ल्याण्डलाइनबाट विना शुल्क कल गर्नुहोस्।"
              : "Free citizen assistance from any mobile or landline across Nepal for card delays, status inquiries, or correction advice."}
          </p>
          <div className="nid-helpline-meta">
            <span className="nid-helpline-meta-item">
              <Clock size={13} aria-hidden="true" />
              <span>
                {isNp
                  ? "कार्यालय समय: सोमबार–शुक्रबार ९:०० – १७:०० (जाडोमा १६:००)"
                  : "Hours: Mon–Fri 9:00 AM – 5:00 PM (Winter: 4:00 PM)"}
              </span>
            </span>
            <span className="nid-helpline-meta-sep" aria-hidden="true">·</span>
            <span className="nid-helpline-meta-item">
              <MessageSquare size={13} aria-hidden="true" />
              <span>
                {isNp ? "SMS सेवा: ३०००१" : "SMS Status: 30001"}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="nid-helpline-right">
        <div className="nid-helpline-num-box">
          <span className="nid-helpline-big-num tabular-nums">1147</span>
          <span className="nid-helpline-cost-tag">
            {isNp ? "शुल्क: रु. ० / मिनेट" : "Cost: Free (Rs. 0)"}
          </span>
        </div>
        <div className="nid-helpline-actions">
          <a
            href="tel:1147"
            className="btn btn-accent nid-helpline-call-btn"
            title={isNp ? "११४७ मा सिधै फोन गर्नुहोस्" : "Direct call to 1147"}
          >
            <PhoneCall size={16} aria-hidden="true" />
            <span>{isNp ? "कल गर्नुहोस् (1147)" : "Call 1147"}</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="btn btn-ghost nid-helpline-copy-btn"
            aria-label={isNp ? "टोल फ्री नम्बर ११४७ कपी गर्नुहोस्" : "Copy 1147 toll-free number"}
          >
            {copied ? (
              <>
                <Check size={15} className="text-emerald-600" aria-hidden="true" />
                <span className="text-emerald-700 font-semibold">
                  {isNp ? "कपी भयो!" : "Copied!"}
                </span>
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" />
                <span>{isNp ? "कपी" : "Copy"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
