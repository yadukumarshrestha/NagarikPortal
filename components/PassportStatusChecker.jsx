"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ExternalLink, LoaderCircle, Search, ShieldCheck } from "lucide-react";

const OFFICIAL_STATUS_URL = "https://nepalpassport.gov.np/en#check-status";

function statusLabel(status, np) {
  if (status === "FinishedDisapproved") return np ? "निवेदन अस्वीकृत" : "Application disapproved";
  return String(status || "").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ");
}

export default function PassportStatusChecker({ lang = "en" }) {
  const np = lang === "np";
  const [referenceId, setReferenceId] = useState("");
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const value = referenceId.trim();
    if (!/^[a-zA-Z0-9-]{5,50}$/.test(value)) {
      setError(np ? "कृपया सही Reference Number लेख्नुहोस्।" : "Please enter a valid Reference Number.");
      setResult(null);
      return;
    }
    if (!consent) {
      setError(np ? "कृपया सहमति दिएर मात्र अगाडि बढ्नुहोस्।" : "Please provide consent before continuing.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/passport-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referenceId: value, consent: true }),
        cache: "no-store",
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok || !payload?.data) {
        throw new Error(payload?.error || (np ? "अहिले राहदानीको अवस्था प्राप्त गर्न सकिएन।" : "Unable to retrieve passport status right now."));
      }
      setResult(payload.data);
      setReferenceId("");
      setConsent(false);
    } catch (requestError) {
      setError(requestError?.message || (np ? "सेवासँग सम्पर्क हुन सकेन।" : "Could not connect to the status service."));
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
          <h3>{np ? "आफ्नो e-Passport को अवस्था जाँच्नुहोस्" : "Check your e-Passport status"}</h3>
          <p>{np ? "आफ्नै वा जाँच गर्न स्पष्ट अनुमति पाएको आवेदनको Reference Number प्रयोग गर्नुहोस्।" : "Use your own Reference Number, or one you are explicitly authorized to check."}</p>
        </div>
      </div>

      <form className="passport-status-form" onSubmit={handleSubmit}>
        <label htmlFor="passport-reference-id">{np ? "Reference Number / Barcode" : "Reference Number / Barcode"}</label>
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
          <button type="submit" className="btn btn-primary" disabled={loading || !referenceId.trim() || !consent}>
            {loading ? <LoaderCircle size={17} className="passport-status-spinner" /> : <Search size={17} />}
            {loading ? (np ? "जाँच हुँदैछ..." : "Checking...") : (np ? "अवस्था जाँच्नुहोस्" : "Check status")}
          </button>
        </div>

        <label className="passport-status-consent">
          <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
          <span>{np
            ? "म यो Reference Number प्रयोग गर्न अधिकृत छु। मेरो अनुरोधमा यो नम्बर राहदानी विभागको status service मा जाँचका लागि पठाइनेछ भन्ने कुरा बुझें।"
            : "I am authorized to use this Reference Number. I understand it will be sent to the Department of Passports status service to retrieve the application status."}</span>
        </label>
      </form>

      <div className="passport-status-privacy" id="passport-status-privacy">
        {np
          ? "गोपनीयता: NagarikPortal ले Reference Number Database मा स्थायी रूपमा राख्दैन। अनुरोध विभागको सेवा र hosting provider हुँदै प्रशोधन हुन सक्छ। सुरक्षा log मा नम्बर वा आवेदनको विवरण राखिँदैन।"
          : "Privacy: NagarikPortal does not permanently store the Reference Number in a database. The request is processed through the Department's service and hosting provider. Security logs do not contain the Reference Number or application details."}
      </div>

      {error && <div className="passport-status-feedback passport-status-error" role="alert"><AlertCircle size={18} /><span>{error}</span></div>}

      {result && (
        <section className="passport-status-result" aria-live="polite">
          <div className="passport-status-result-top">
            <strong>{np ? "राहदानी आवेदनको अवस्था" : "Passport application status"}</strong>
            <span className={`passport-status-badge ${disapproved ? "is-disapproved" : "is-neutral"}`}>{statusLabel(result.status, np)}</span>
          </div>
          {displayMessage && <p className="passport-status-message">{displayMessage}</p>}
          {result.date && <p className="passport-status-date">{np ? "अन्तिम अद्यावधिक मिति:" : "Last updated:"} <time dateTime={result.date}>{result.date}</time></p>}
          {disapproved && <div className="passport-status-next-step"><AlertCircle size={17} /><span>{np ? "निवेदन अस्वीकृत देखिएमा आफ्नो राहदानी नामांकन केन्द्रसँग सम्पर्क गर्नुहोस्।" : "If your application is disapproved, contact your passport enrolment centre for the next steps."}</span></div>}
          <div className="passport-status-source"><CheckCircle2 size={15} />{np ? "राहदानी विभागको सेवाबाट प्राप्त जवाफ" : "Response received from the Department of Passports"}</div>
        </section>
      )}

      <a className="passport-status-official-link" href={OFFICIAL_STATUS_URL} target="_blank" rel="noopener noreferrer">
        {np ? "विभागको आधिकारिक Status Check खोल्नुहोस्" : "Open the official Department status checker"} <ExternalLink size={14} />
      </a>
    </div>
  );
}
