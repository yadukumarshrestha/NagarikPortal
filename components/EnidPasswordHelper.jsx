"use client";
import { useState } from "react";
import { Copy, Check, KeyRound } from "lucide-react";

export default function EnidPasswordHelper({ copy }) {
  const [name, setName] = useState("");
  const [year, setYear] = useState("");
  const [copied, setCopied] = useState(false);

  const letters = (name || "RAMESH").replace(/[^a-zA-Z]/g, "").slice(0, 4).toUpperCase();
  const yr = (year || "2050").replace(/[^0-9]/g, "").slice(0, 4);
  const password = letters && yr ? `${letters}${yr}` : "RAME2050";
  const hasCustom = Boolean(name.trim() || year.trim());

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  return (
    <div className="enid-pass-calc">
      <p className="enid-calc-title">{copy.calcTitle}</p>
      <div className="enid-calc-inputs">
        <label className="sms-input-label">
          <span>{copy.nameLabel}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="sms-input"
          />
        </label>
        <label className="sms-input-label">
          <span>{copy.yearLabel}</span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={year}
            onChange={(e) => setYear(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder={copy.yearPlaceholder}
            className="sms-input tabular-nums"
          />
        </label>
      </div>

      <div className="sms-output-bar">
        <div className="sms-output-text">
          <span className="sms-output-kicker">
            <KeyRound size={15} aria-hidden="true" />
            <span>{hasCustom ? copy.resultLabel : copy.exampleLabel}</span>
          </span>
          <code className="sms-output-code enid-pass-code tabular-nums">{password}</code>
        </div>

        <button type="button" className="btn btn-primary sms-copy-btn" onClick={handleCopy}>
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          <span>{copied ? copy.copiedBtn : copy.copyBtn}</span>
        </button>
      </div>
    </div>
  );
}
