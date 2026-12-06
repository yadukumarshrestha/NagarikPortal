"use client";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Languages,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  downloadBlankReplacementA4Pdf,
  downloadPrintReplacementPdf,
  downloadReplacementA4Pdf,
} from "@/lib/nidReplacementPdfGenerator";
import { hasAsciiLetters, romanToNepali } from "@/lib/romanToNepali";
import { lp } from "@/lib/site";

const STORAGE_KEY = "nagarikportal_nid_replacement_form_v1";

const initialForm = {
  date: "",
  nin: "",
  reason: "",
  otherReason: "",
  previousCount: "",
  wrong1: "",
  wrong2: "",
  wrong3: "",
  correct1: "",
  correct2: "",
  correct3: "",
  oldDetail1: "",
  oldDetail2: "",
  oldDetail3: "",
  updatedDetail1: "",
  updatedDetail2: "",
  updatedDetail3: "",
  applicantName: "",
  applicantAddress: "",
  applicantPhone: "",
};

const ROMAN_FIELDS = new Set(["applicantName", "applicantAddress"]);

function NinDigitBoxes({ value = "", onChange, ariaLabel }) {
  const refs = useRef([]);
  const clean = value.replace(/[^0-9०-९a-zA-Z]/g, "").slice(0, 10);
  const chars = Array.from({ length: 10 }, (_, i) => clean[i] || "");

  const handleCellChange = (idx, raw) => {
    const cleaned = raw.replace(/[^0-9०-९a-zA-Z]/g, "");
    if (!cleaned) {
      const next = [...chars];
      next[idx] = "";
      onChange(next.join(""));
      return;
    }

    if (cleaned.length > 1) {
      const merged = [...chars];
      for (let k = 0; k < cleaned.length && idx + k < 10; k += 1) {
        merged[idx + k] = cleaned[k];
      }
      onChange(merged.join(""));
      refs.current[Math.min(9, idx + cleaned.length)]?.focus();
      return;
    }

    const next = [...chars];
    next[idx] = cleaned;
    onChange(next.join(""));
    if (idx < 9) {
      refs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !chars[idx] && idx > 0) {
      e.preventDefault();
      const next = [...chars];
      next[idx - 1] = "";
      onChange(next.join(""));
      refs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      refs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < 9) {
      refs.current[idx + 1]?.focus();
    }
  };

  return (
    <span className="rej-nin-boxes rep-nin-boxes" role="group" aria-label={ariaLabel}>
      {chars.map((ch, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={10}
          className="rej-nin-cell rep-nin-cell"
          value={ch}
          onChange={(e) => handleCellChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          aria-label={`${ariaLabel} ${idx + 1}`}
        />
      ))}
    </span>
  );
}

export default function NidCardReplacementForm({
  lang,
  formBasePath = "/services/national-id/card-aayapachhi-ferbadal",
}) {
  const [form, setForm] = useState(initialForm);
  const [romanEnabled, setRomanEnabled] = useState(true);
  const [activeRoman, setActiveRoman] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [printing, setPrinting] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState("");
  const [downloadError, setDownloadError] = useState(false);
  const [printNoteFile, setPrintNoteFile] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setForm((prev) => ({ ...prev, ...JSON.parse(saved) }));
      }
    } catch {
      /* ignore storage errors */
    }

    let timerId;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("autoprint") === "1" && window.self === window.top) {
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, "", cleanUrl);
        timerId = window.setTimeout(async () => {
          if (document.fonts?.ready) {
            await document.fonts.ready;
          }
          window.print();
        }, 350);
      }
    } catch {
      /* ignore */
    }
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  const persist = (next) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const update = (field) => (e) => {
    const val = e.target.value;

    if (romanEnabled && ROMAN_FIELDS.has(field)) {
      let nextVal = val;
      if (/\s$/.test(val) && hasAsciiLetters(val)) {
        nextVal = romanToNepali(val);
      }

      if (hasAsciiLetters(nextVal)) {
        setActiveRoman({
          field,
          raw: nextVal,
          preview: romanToNepali(nextVal),
        });
      } else {
        setActiveRoman(null);
      }

      setForm((prev) => {
        const next = { ...prev, [field]: nextVal };
        persist(next);
        return next;
      });
      return;
    }

    setForm((prev) => {
      const next = {
        ...prev,
        [field]: val,
        ...(field === "otherReason" && val.trim() ? { reason: "other" } : {}),
      };
      persist(next);
      return next;
    });
  };

  const convertRomanField = (field) => {
    if (!romanEnabled || !ROMAN_FIELDS.has(field)) return;
    setForm((prev) => {
      const cur = prev[field];
      if (!cur || !hasAsciiLetters(cur)) return prev;
      const converted = romanToNepali(cur);
      if (converted === cur) return prev;
      const next = { ...prev, [field]: converted };
      persist(next);
      return next;
    });
    setActiveRoman((prev) => (prev?.field === field ? null : prev));
  };

  const handleFormBlurCapture = (e) => {
    const field = e.target?.id;
    if (field && ROMAN_FIELDS.has(field)) {
      convertRomanField(field);
    } else {
      setActiveRoman(null);
    }
  };

  const handleFormKeyDownCapture = (e) => {
    if (e.key === "Enter" && e.target?.tagName === "INPUT") {
      const field = e.target.id;
      if (field && ROMAN_FIELDS.has(field)) {
        e.preventDefault();
        convertRomanField(field);
      }
    }
  };

  const setField = (field, val) => {
    setForm((prev) => {
      const next = { ...prev, [field]: val };
      persist(next);
      return next;
    });
  };

  const toggleChoice = (field, val) => {
    setForm((prev) => {
      const next = { ...prev, [field]: prev[field] === val ? "" : val };
      persist(next);
      return next;
    });
  };

  const flushRomanFields = (source) => {
    const prepared = { ...source };
    if (romanEnabled) {
      let changed = false;
      for (const f of ROMAN_FIELDS) {
        if (hasAsciiLetters(prepared[f])) {
          prepared[f] = romanToNepali(prepared[f]);
          changed = true;
        }
      }
      if (changed) {
        setForm(prepared);
        persist(prepared);
        setActiveRoman(null);
      }
    }
    return prepared;
  };

  const resetForm = () => {
    setForm(initialForm);
    setActiveRoman(null);
    setDownloadedFile("");
    setDownloadError(false);
    setPrintNoteFile("");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const handleDownloadFilled = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadError(false);
    setDownloadedFile("");
    setPrintNoteFile("");
    try {
      const prepared = flushRomanFields(form);
      const filename = await downloadReplacementA4Pdf(prepared);
      setDownloadedFile(filename);
      setTimeout(() => setDownloadedFile(""), 4500);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadBlank = async () => {
    setDownloadError(false);
    try {
      await downloadBlankReplacementA4Pdf();
    } catch {
      setDownloadError(true);
    }
  };

  const handlePrint = async () => {
    if (printing) return;
    setDownloadError(false);
    setPrintNoteFile("");
    const prepared = flushRomanFields(form);

    let printStarted = false;
    const onBeforePrint = () => {
      printStarted = true;
    };
    window.addEventListener("beforeprint", onBeforePrint);
    try {
      window.print();
    } catch {
      /* fallback below */
    } finally {
      window.removeEventListener("beforeprint", onBeforePrint);
    }

    const isEmbedded = typeof window !== "undefined" && window.self !== window.top;
    if (!printStarted && isEmbedded) {
      setPrinting(true);
      try {
        const filename = await downloadPrintReplacementPdf(prepared);
        setPrintNoteFile(filename);
      } catch {
        setDownloadError(true);
      } finally {
        setPrinting(false);
      }
    }
  };

  const isEn = lang === "en";

  return (
    <div className="nid-offline-wrap">
      {/* Toolbar */}
      <div className="nid-form-toolbar no-print">
        <div className="nid-form-toolbar-copy">
          <p className="nid-form-kicker">
            <FileText size={16} aria-hidden="true" />
            <span>
              {isEn
                ? "Official A4 Format — Digital Card Replacement Form"
                : "आधिकारिक A4 ढाँचा — राष्ट्रिय परिचयपत्रको लागि दरखास्त फाराम (कार्डको प्रतिलिपि फाराम)"}
            </span>
          </p>
          <p className="nid-form-sub">
            {isEn
              ? "Exact 1-page A4 replica of the official Card Replacement Form. Fill in your NIN, reason, prior copies, and updated details to print on A4 or download PDF."
              : "यो फाराम आधिकारिक कार्डको प्रतिलिपि दरखास्त फारामको हुबहु A4 ढाँचामा तयार पारिएको छ। विवरण भरेर सिधै A4 पेपरमा प्रिन्ट गर्नुहोस् वा PDF डाउनलोड गर्नुहोस्।"}
          </p>
        </div>

        <div className="nid-form-actions">
          <button
            type="button"
            className={`btn ${romanEnabled ? "btn-primary" : "btn-ghost"}`}
            aria-pressed={romanEnabled}
            onClick={() => {
              setRomanEnabled((v) => !v);
              setActiveRoman(null);
            }}
          >
            <Languages size={16} aria-hidden="true" />
            <span>
              {romanEnabled
                ? isEn
                  ? "Romanized → नेपाली: ON"
                  : "Romanized → नेपाली: चालु"
                : isEn
                  ? "Romanized → नेपाली: OFF"
                  : "Romanized → नेपाली: बन्द"}
            </span>
          </button>

          <button type="button" className="btn btn-ghost" onClick={handleDownloadBlank}>
            <Download size={16} aria-hidden="true" />
            <span>{isEn ? "Download Blank PDF" : "खाली PDF डाउनलोड"}</span>
          </button>

          <button type="button" className="btn btn-ghost" onClick={resetForm}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>{isEn ? "Reset" : "रिसेट"}</span>
          </button>

          <button
            type="button"
            className="btn btn-ghost"
            onClick={handlePrint}
            disabled={printing}
          >
            <Printer size={16} aria-hidden="true" />
            <span>
              {printing
                ? isEn
                  ? "Preparing Print..."
                  : "प्रिन्ट तयार हुँदैछ..."
                : isEn
                  ? "Print"
                  : "प्रिन्ट"}
            </span>
          </button>

          <button
            type="button"
            className="btn btn-accent"
            onClick={handleDownloadFilled}
            disabled={downloading}
          >
            {downloadedFile ? (
              <CheckCircle2 size={16} aria-hidden="true" />
            ) : (
              <Download size={16} aria-hidden="true" />
            )}
            <span>
              {downloading
                ? isEn
                  ? "Generating A4 PDF..."
                  : "PDF बन्दैछ..."
                : downloadedFile
                  ? isEn
                    ? "A4 PDF Downloaded!"
                    : "A4 PDF डाउनलोड भयो!"
                  : isEn
                    ? "Download Filled A4 PDF"
                    : "भरिएको A4 PDF डाउनलोड"}
            </span>
          </button>
        </div>

        {(downloadedFile || downloadError || printNoteFile) && (
          <div className="nid-toolbar-feedback">
            {downloadedFile && (
              <p className="nid-feedback-ok">
                {isEn
                  ? `Your A4 PDF (${downloadedFile}) has been saved.`
                  : `तपाईंको A4 PDF (${downloadedFile}) सफलतापूर्वक डाउनलोड भयो।`}
              </p>
            )}
            {downloadError && (
              <p className="nid-feedback-err">
                {isEn
                  ? "Could not start download in this browser view. Try opening the app in a standalone tab."
                  : "यो ब्राउजर प्रिभ्यूमा डाउनलोड सुरु हुन सकेन। कृपया छुट्टै ट्याबमा खोलेर प्रयास गर्नुहोस्।"}
              </p>
            )}
            {printNoteFile && (
              <div className="nid-feedback-note nid-print-fallback">
                <p>
                  {isEn
                    ? `Embedded previews block direct browser print dialogs, so your print-ready PDF (${printNoteFile}) has been downloaded automatically — open it to print, or open this form in a full tab to print directly:`
                    : `प्रिभ्यू विन्डोभित्र ब्राउजरको Print डायलग ब्लक हुने भएकाले तपाईंको Print-Ready PDF (${printNoteFile}) डाउनलोड गरिएको छ — त्यो खोलेर प्रिन्ट गर्नुहोस्, वा नयाँ ट्याबमा खोली सिधै Print गर्नुहोस्:`}
                </p>
                <a
                  href={lp(lang, `${formBasePath}?autoprint=1#card-replacement-form`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Printer size={15} aria-hidden="true" />
                  <span>{isEn ? "Open in New Tab & Print" : "नयाँ ट्याबमा खोलेर Print गर्नुहोस्"}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>

      {activeRoman && (
        <div className="nid-roman-preview no-print" aria-live="polite">
          <Languages size={15} aria-hidden="true" />
          <span>
            <strong>{activeRoman.raw}</strong> → <strong>{activeRoman.preview}</strong>
          </span>
          <span className="nid-roman-hint">
            {isEn
              ? "(Press Space, Enter, or move to next field to convert)"
              : "(Space, Enter वा अर्को बक्समा जाँदा स्वतः नेपाली बन्छ)"}
          </span>
        </div>
      )}

      {/* Exact 1-Page A4 Digital Card Replacement Form */}
      <form
        className="a4-viewport"
        onBlurCapture={handleFormBlurCapture}
        onKeyDownCapture={handleFormKeyDownCapture}
        onSubmit={(e) => {
          e.preventDefault();
          handleDownloadFilled();
        }}
      >
        <section
          className="a4-sheet rep-sheet"
          aria-label="राष्ट्रिय परिचयपत्रको लागि दरखास्त फाराम (कार्डको प्रतिलिपि फाराम)"
        >
          <div className="a4-page-tag no-print">Page 1 / 1 · A4</div>

          <header className="rep-header">
            <h2>राष्ट्रिय परिचयपत्रको लागि दरखास्त फाराम</h2>
            <p className="rep-subtitle">(कार्डको प्रतिलिपि फाराम)</p>
            <p className="rep-en-title">(Card Replacement Form)</p>
          </header>

          <div className="rep-top-date-row">
            <div className="rep-salutation">
              <p>श्रीमान् महानिर्देशकज्यू</p>
              <p>राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग</p>
              <p>सिंहदरबार, काठमाडौँ ।</p>
            </div>
            <div className="rep-date-wrap">
              <label htmlFor="rep-date">मिति:</label>
              <input
                id="rep-date"
                type="text"
                className="rep-dotted-input"
                value={form.date}
                onChange={update("date")}
              />
            </div>
          </div>

          <p className="rep-subject">
            विषयः- <u>राष्ट्रिय परिचयपत्रको प्रतिलिपि पाउँ ।</u>
          </p>

          <div className="rep-body">
            <p>महोदय,</p>
            <p className="rep-body-para">
              <span className="rep-indent-space">मेरो</span>
              <NinDigitBoxes
                value={form.nin}
                onChange={(val) => setField("nin", val)}
                ariaLabel="राष्ट्रिय परिचयपत्र नम्बर (NIN)"
              />
              <span>
                नम्बरको राष्ट्रिय परिचयपत्र कार्ड निम्न कारणले प्रतिलिपि लिनुपर्ने भएको हुँदा प्रतिलिपि
                उपलब्ध गराई दिनुहुन अनुरोध गर्दछु ।
              </span>
            </p>
          </div>

          {/* Two-Column Checkboxes: Reason & Prior Replacements */}
          <div className="rep-check-grid">
            <div>
              <p className="rep-col-head">
                <u>प्रतिलिपि लिनुपर्ने कारण</u>
              </p>
              <div className="rep-check-list">
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.reason === "lost"}
                  onClick={() => toggleChoice("reason", "lost")}
                >
                  <span>१. हराएको</span>
                  <span className={`rep-check-box ${form.reason === "lost" ? "is-checked" : ""}`}>
                    {form.reason === "lost" ? "✓" : ""}
                  </span>
                </button>
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.reason === "stolen"}
                  onClick={() => toggleChoice("reason", "stolen")}
                >
                  <span>२. चोरी भएको</span>
                  <span className={`rep-check-box ${form.reason === "stolen" ? "is-checked" : ""}`}>
                    {form.reason === "stolen" ? "✓" : ""}
                  </span>
                </button>
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.reason === "mismatch"}
                  onClick={() => toggleChoice("reason", "mismatch")}
                >
                  <span>३. विवरण फरक परेको</span>
                  <span className={`rep-check-box ${form.reason === "mismatch" ? "is-checked" : ""}`}>
                    {form.reason === "mismatch" ? "✓" : ""}
                  </span>
                </button>
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.reason === "damaged"}
                  onClick={() => toggleChoice("reason", "damaged")}
                >
                  <span>४. कार्ड बिग्रिएको</span>
                  <span className={`rep-check-box ${form.reason === "damaged" ? "is-checked" : ""}`}>
                    {form.reason === "damaged" ? "✓" : ""}
                  </span>
                </button>
                <div className="rep-other-row">
                  <label htmlFor="otherReason">५. अन्य (उल्लेख गर्नुहोस)</label>
                  <input
                    id="otherReason"
                    type="text"
                    className="rep-dotted-input"
                    value={form.otherReason}
                    onChange={update("otherReason")}
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="rep-col-head">
                <u>यो भन्दा पहिला प्रतिलिपि लिएको</u>
              </p>
              <div className="rep-check-list">
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.previousCount === "1"}
                  onClick={() => toggleChoice("previousCount", "1")}
                >
                  <span>१. एक पटक</span>
                  <span className={`rep-check-box ${form.previousCount === "1" ? "is-checked" : ""}`}>
                    {form.previousCount === "1" ? "✓" : ""}
                  </span>
                </button>
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.previousCount === "2"}
                  onClick={() => toggleChoice("previousCount", "2")}
                >
                  <span>२. दुई पटक</span>
                  <span className={`rep-check-box ${form.previousCount === "2" ? "is-checked" : ""}`}>
                    {form.previousCount === "2" ? "✓" : ""}
                  </span>
                </button>
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.previousCount === "3"}
                  onClick={() => toggleChoice("previousCount", "3")}
                >
                  <span>३. तीन पटक</span>
                  <span className={`rep-check-box ${form.previousCount === "3" ? "is-checked" : ""}`}>
                    {form.previousCount === "3" ? "✓" : ""}
                  </span>
                </button>
                <button
                  type="button"
                  className="rep-check-row"
                  aria-pressed={form.previousCount === "4+"}
                  onClick={() => toggleChoice("previousCount", "4+")}
                >
                  <span>४. तीन पटक भन्दा बढी</span>
                  <span className={`rep-check-box ${form.previousCount === "4+" ? "is-checked" : ""}`}>
                    {form.previousCount === "4+" ? "✓" : ""}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 1: Mismatched vs Correct Details */}
          <div className="rep-compare-section">
            <p className="rep-section-title">
              <u>विवरण फरक परेको भएमा</u>
            </p>
            <div className="rep-compare-grid">
              <div className="rep-compare-col">
                <p className="rep-col-head">
                  <u>फरक परेको विवरण</u>
                </p>
                {["wrong1", "wrong2", "wrong3"].map((f, idx) => (
                  <div key={f} className="rep-line-row">
                    <label htmlFor={f}>{["१.", "२.", "३."][idx]}</label>
                    <input
                      id={f}
                      type="text"
                      className="rep-dotted-input"
                      value={form[f]}
                      onChange={update(f)}
                    />
                  </div>
                ))}
              </div>

              <div className="rep-compare-col">
                <p className="rep-col-head">
                  <u>हुनुपर्ने विवरण</u>
                </p>
                {["correct1", "correct2", "correct3"].map((f, idx) => (
                  <div key={f} className="rep-line-row">
                    <label htmlFor={f}>{["१.", "२.", "३."][idx]}</label>
                    <input
                      id={f}
                      type="text"
                      className="rep-dotted-input"
                      value={form[f]}
                      onChange={update(f)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Interim Updates Between Issue & Replacement */}
          <div className="rep-compare-section">
            <p className="rep-mid-note">
              कार्ड जारी भएको समय र हाल प्रतिलिपि लिन आउँदाको समय बीचमा आफ्नो अन्य कुनै विवरण अद्यावधिक
              गर्नुपर्ने भए सो समेत उल्लेख गर्नुहोस् ।
            </p>
            <div className="rep-compare-grid">
              <div className="rep-compare-col">
                <p className="rep-col-head">
                  <u>पुरानो कार्डमा भएको विवरण</u>
                </p>
                {["oldDetail1", "oldDetail2", "oldDetail3"].map((f, idx) => (
                  <div key={f} className="rep-line-row">
                    <label htmlFor={f}>{["१.", "२.", "३."][idx]}</label>
                    <input
                      id={f}
                      type="text"
                      className="rep-dotted-input"
                      value={form[f]}
                      onChange={update(f)}
                    />
                  </div>
                ))}
              </div>

              <div className="rep-compare-col">
                <p className="rep-col-head">
                  <u>अद्यावधिक हुनुपर्ने विवरण</u>
                </p>
                {["updatedDetail1", "updatedDetail2", "updatedDetail3"].map((f, idx) => (
                  <div key={f} className="rep-line-row">
                    <label htmlFor={f}>{["१.", "२.", "३."][idx]}</label>
                    <input
                      id={f}
                      type="text"
                      className="rep-dotted-input"
                      value={form[f]}
                      onChange={update(f)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Boxes: Left = निवेदक, Right = रुजु/प्रमाणित गर्ने अधिकारी */}
          <div className="rep-bottom-grid">
            <div className="rep-box">
              <p className="rep-box-title">
                <u>निवेदक</u>
              </p>
              <div className="rep-box-row">
                <label className="rep-box-lbl" htmlFor="applicantName">
                  नाम/थर
                </label>
                <span>:</span>
                <input
                  id="applicantName"
                  type="text"
                  className="rep-solid-input"
                  value={form.applicantName}
                  onChange={update("applicantName")}
                />
              </div>
              <div className="rep-box-row">
                <label className="rep-box-lbl" htmlFor="applicantAddress">
                  ठेगाना
                </label>
                <span>:</span>
                <input
                  id="applicantAddress"
                  type="text"
                  className="rep-solid-input"
                  value={form.applicantAddress}
                  onChange={update("applicantAddress")}
                />
              </div>
              <div className="rep-box-row">
                <span className="rep-box-lbl">सही</span>
                <span>:</span>
                <span className="rep-solid-static" aria-hidden="true" />
              </div>
              <div className="rep-box-row">
                <label className="rep-box-lbl" htmlFor="applicantPhone">
                  सम्पर्क नं.
                </label>
                <span>:</span>
                <input
                  id="applicantPhone"
                  type="text"
                  className="rep-solid-input"
                  value={form.applicantPhone}
                  onChange={update("applicantPhone")}
                />
              </div>
            </div>

            <div className="rep-box">
              <p className="rep-box-title">
                <u>रुजु/प्रमाणित गर्ने अधिकारी</u>
              </p>
              <div className="rep-box-row">
                <span className="rep-officer-lbl">पद</span>
                <span>:</span>
                <span className="rep-solid-static" aria-hidden="true" />
              </div>
              <div className="rep-box-row">
                <span className="rep-officer-lbl">दस्तखत</span>
                <span>:</span>
                <span className="rep-solid-static" aria-hidden="true" />
              </div>
              <div className="rep-box-row">
                <span className="rep-officer-lbl">मिति</span>
                <span>:</span>
                <span className="rep-solid-static" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <div className="nid-bottom-print no-print">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handlePrint}
            disabled={printing}
          >
            <Printer size={16} aria-hidden="true" />
            <span>
              {printing
                ? isEn
                  ? "Preparing Print..."
                  : "प्रिन्ट तयार हुँदैछ..."
                : isEn
                  ? "Print"
                  : "प्रिन्ट"}
            </span>
          </button>
          <button type="submit" className="btn btn-accent" disabled={downloading}>
            <Download size={16} aria-hidden="true" />
            <span>
              {downloading
                ? isEn
                  ? "Generating A4 PDF..."
                  : "PDF बन्दैछ..."
                : isEn
                  ? "Download Filled A4 PDF"
                  : "भरिएको A4 PDF डाउनलोड"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
