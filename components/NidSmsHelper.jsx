"use client";
import { useState } from "react";
import { Copy, Check, MessageSquare } from "lucide-react";

export default function NidSmsHelper({ copy }) {
  const [appNo, setAppNo] = useState("");
  const [copied, setCopied] = useState(false);

  const cleanNo = appNo.trim() || "1234567890123456";
  const formattedSms = `N ${cleanNo}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedSms);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  return (
    <div className="sms-helper">
      <div className="sms-spec-grid">
        <div className="sms-spec-box">
          <span className="sms-spec-label">{copy.formatLabel}</span>
          <code className="sms-spec-code tabular-nums">{copy.formatCode}</code>
        </div>
        <div className="sms-spec-box sms-spec-target">
          <span className="sms-spec-label">{copy.sendToLabel}</span>
          <strong className="sms-spec-number tabular-nums">{copy.sendToNumber}</strong>
        </div>
      </div>

      <div className="sms-builder">
        <label className="sms-input-label">
          <span>{copy.inputLabel}</span>
          <input
            type="text"
            inputMode="numeric"
            value={appNo}
            onChange={(e) => setAppNo(e.target.value)}
            placeholder={copy.inputPlaceholder}
            className="sms-input tabular-nums"
          />
        </label>

        <div className="sms-output-bar">
          <div className="sms-output-text">
            <span className="sms-output-kicker">
              <MessageSquare size={15} aria-hidden="true" />
              <span>{appNo.trim() ? copy.previewLabel : copy.exampleLabel}</span>
            </span>
            <code className="sms-output-code tabular-nums">{formattedSms}</code>
          </div>

          <div className="sms-output-actions">
            <button type="button" className="btn btn-primary sms-copy-btn" onClick={handleCopy}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copied ? copy.copiedBtn : copy.copyBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
