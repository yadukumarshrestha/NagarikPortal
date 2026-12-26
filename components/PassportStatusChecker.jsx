"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, LoaderCircle, Search, ShieldCheck } from "lucide-react";

const OFFICIAL_STATUS_URL = "https://nepalpassport.gov.np/en#check-status";

function statusLabel(status, np) {
  if (status === "FinishedDisapproved") {
    return np ? "निवेदन अस्वीकृत" : "Application disapproved";
  }

  return String(status || "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ");
}

export default function PassportStatusChecker({ lang = "en" }) {
  const np = lang === "np";
  const [referenceId, setReferenceId] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const value = referenceId.trim();
    if (!/^[a-zA-Z0-9-]{5,50}$/.test(value)) {
      setError(
        np
          ? "कृपया सही Reference Number लेख्नुहोस्।"
          : "Please enter a valid Reference Number."
      );
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/passport-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referenceId: value }),
        cache: "no-store",
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok || !payload?.data) {
        throw new Error(
          payload?.error ||
            (np
              ? "अहिले राहदानीको अवस्था प्राप्त गर्न सकिएन।"
              : "Unable to retrieve passport status right now.")
        );
      }

      setResult(payload.data);
    } catch (requestError) {
      setError(
        requestError?.message ||
          (np
            ? "सेवासँग सम्पर्क हुन सकेन। केही समयपछि फेरि प्रयास गर्नुहोस्।"
            : "Could not connect to the status service. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  const disapproved = result?.status === "FinishedDisapproved";
  const displayMessage = result?.last_status || result?.message;

  return (
    <div className="passport-status-checker">
      <div className="passport-status-checker-heading">
        <span className="passport-status-checker-icon"><ShieldCheck size={20} /></span>
        <div>
          <h3>{np ? "आफ्नो राहदानीको अवस्था जाँच्नुहोस्" : "Check your e-Passport status"}</h3>
          <p>
            {np
              ? "राहदानी आवेदन गर्दा प्राप्त Reference Number प्रयोग गर्नुहोस्।"
              : "Enter the Reference Number you received when submitting your passport application."}
          </p>
        </div>
      </div>

      <form className="passport-status-form" onSubmit={handleSubmit}>
        <label htmlFor="passport-reference-id">
          {np ? "Reference Number / Barcode" : "Reference Number / Barcode"}
        </label>
        <div className="passport-status-input-row">
          <input
            id="passport-reference-id"
            type="text"
            value={referenceId}
            onChange={(event) => setReferenceId(event.target.value)}
            placeholder={np ? "Reference Number लेख्नुहोस्" : "Enter your Reference Number"}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={50}
            required
            aria-describedby="passport-status-privacy"
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !referenceId.trim()}>
            {loading ? <LoaderCircle size={17} className="passport-status-spinner" /> : <Search size={17} />}
            {loading
              ? np ? "जाँच हुँदैछ..." : "Checking..."
              : np ? "अवस्था जाँच्नुहोस्" : "Check status"}
          </button>
        </div>
      </form>

      <p className="passport-status-privacy" id="passport-status-privacy">
        {np
          ? "तपाईंको Reference Number राहदानी विभागको आधिकारिक सेवामा जाँचका लागि पठाइन्छ। NagarikPortal ले यसलाई सुरक्षित वा संग्रह गर्दैन।"
          : "Your Reference Number is sent to the Department's status service for this lookup. NagarikPortal does not save or store it."}
      </p>

      {error && (
        <div className="passport-status-feedback passport-status-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <section className="passport-status-result" aria-live="polite">
          <div className="passport-status-result-top">
            <strong>{np ? "राहदानी आवेदनको अवस्था" : "Passport application status"}</strong>
            <span className={`passport-status-badge ${disapproved ? "is-disapproved" : "is-neutral"}`}>
              {statusLabel(result.status, np)}
            </span>
          </div>

          {displayMessage && <p className="passport-status-message">{displayMessage}</p>}

          {result.date && (
            <p className="passport-status-date">
              {np ? "अन्तिम अद्यावधिक मिति:" : "Last updated:"} <time dateTime={result.date}>{result.date}</time>
            </p>
          )}

          {disapproved && (
            <div className="passport-status-next-step">
              <AlertCircle size={17} />
              <span>
                {np
                  ? "निवेदन अस्वीकृत देखिएमा आफ्नो राहदानी नामांकन केन्द्रसँग सम्पर्क गर्नुहोस्।"
                  : "If your application is disapproved, contact your passport enrolment centre for the next steps."}
              </span>
            </div>
          )}

          <div className="passport-status-source">
            <CheckCircle2 size={15} />
            {np ? "राहदानी विभागको सेवाबाट प्राप्त जवाफ" : "Response received from the Department of Passports"}
          </div>
        </section>
      )}

      <a className="passport-status-official-link" href={OFFICIAL_STATUS_URL} target="_blank" rel="noopener noreferrer">
        {np ? "विभागको आधिकारिक Status Check खोल्नुहोस्" : "Open the official Department status checker"}
        <ExternalLink size={14} />
      </a>
    </div>
  );
}
