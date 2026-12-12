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
  downloadBlankRejectionA4Pdf,
  downloadPrintRejectionPdf,
  downloadRejectionA4Pdf,
} from "@/lib/nidRejectionPdfGenerator";
import { hasAsciiLetters, romanToNepali } from "@/lib/romanToNepali";
import { lp } from "@/lib/site";

const STORAGE_KEY = "nagarikportal_nid_rejection_form_v1";

const initialForm = {
  nin: "",
  wrong1: "",
  wrong2: "",
  wrong3: "",
  correct1: "",
  correct2: "",
  correct3: "",
  applicantName: "",
  applicantAddress: "",
  applicantPhone: "",
  reason: "",
  otherReason: "",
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
    <span className="rej-nin-boxes" role="group" aria-label={ariaLabel}>
      {chars.map((ch, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={10}
          className="rej-nin-cell"
          value={ch}
          onChange={(e) => handleCellChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          aria-label={`${ariaLabel} ${idx + 1}`}
        />
      ))}
    </span>
  );
}

export default function NidCardRejectionForm({ lang, formBasePath = "/services/national-id/card-na-chhapiyema" }) {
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
      const next = { ...prev, [field]: val };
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

  const toggleReason = (val) => {
    setForm((prev) => {
      const next = { ...prev, reason: prev.reason === val ? "" : val };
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
      const filename = await downloadRejectionA4Pdf(prepared);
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
      await downloadBlankRejectionA4Pdf();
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
        const filename = await downloadPrintRejectionPdf(prepared);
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
                ? "Official A4 Format — Digital Card Rejection / Correction Form"
                : "आधिकारिक A4 ढाँचा — राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम (Card Rejection Form)"}
            </span>
          </p>
          <p className="nid-form-sub">
            {isEn
              ? "Exact A4 replica of the official form for 'Not Approved / Terminated' or mismatched details. Fill in the lines below to print on A4 paper or save as PDF."
              : "यो फाराम आधिकारिक फारामको हुबहु A4 ढाँचामा तयार पारिएको छ। विवरण भरेर सिधै A4 पेपरमा प्रिन्ट गर्नुहोस् वा PDF डाउनलोड गर्नुहोस्।"}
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
                  href={lp(lang, `${formBasePath}?autoprint=1#card-rejection-form`)}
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

      {/* Exact 1-Page A4 Digital Form */}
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
          className="a4-sheet rej-sheet"
          aria-label="राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम"
        >
          <div className="a4-page-tag no-print">Page 1 / 1 · A4</div>

          <header className="rej-header">
            <h2>राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम</h2>
            <p className="rej-subtitle">
              (राष्ट्रिय परिचयपत्र बनेको तर सम्बन्धित व्यक्तिलाई जारी नगरिसकेको अवस्थामा कार्डको
              <br />
              विवरण संशोधन गरी नयाँ कार्ड जारी गर्नुपरेमा)
            </p>
            <p className="rej-en-title">(Card Rejection Form)</p>
          </header>

          <div className="rej-salutation">
            <p>श्रीमान् महानिर्देशकज्यू</p>
            <p>राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग</p>
            <p>सिंहदरबार, काठमाडौँ ।</p>
          </div>

          <p className="rej-subject">
            विषयः- <u>विवरण सच्याई नयाँ परिचयपत्र पाउँ ।</u>
          </p>

          <div className="rej-body">
            <p>महोदय,</p>
            <p className="rej-body-para">
              <span className="rej-indent-space">मेरो</span>
              <NinDigitBoxes
                value={form.nin}
                onChange={(val) => setField("nin", val)}
                ariaLabel="राष्ट्रिय परिचयपत्र नम्बर (NIN)"
              />
              <span>
                नम्बरको राष्ट्रिय परिचयपत्र निम्न कारणले गर्दा देहाय अनुसारको विवरण फरक परेको हुँदा सो
                सच्याई यो कार्ड रद्द गरी नयाँ कार्डको लागि निवेदन गर्दछु ।
              </span>
            </p>
          </div>

          {/* Two-Column Mismatched vs Correct Details */}
          <div className="rej-compare-grid">
            <div className="rej-compare-col">
              <p className="rej-col-head">
                <u>फरक परेको विवरण</u>
              </p>
              <div className="rej-line-row">
                <label htmlFor="wrong1">१.</label>
                <input
                  id="wrong1"
                  type="text"
                  className="rej-line-input"
                  value={form.wrong1}
                  onChange={update("wrong1")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="wrong2">२.</label>
                <input
                  id="wrong2"
                  type="text"
                  className="rej-line-input"
                  value={form.wrong2}
                  onChange={update("wrong2")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="wrong3">३.</label>
                <input
                  id="wrong3"
                  type="text"
                  className="rej-line-input"
                  value={form.wrong3}
                  onChange={update("wrong3")}
                />
              </div>
            </div>

            <div className="rej-compare-col">
              <p className="rej-col-head">
                <u>हुनुपर्ने विवरण</u>
              </p>
              <div className="rej-line-row">
                <label htmlFor="correct1">१.</label>
                <input
                  id="correct1"
                  type="text"
                  className="rej-line-input"
                  value={form.correct1}
                  onChange={update("correct1")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="correct2">२.</label>
                <input
                  id="correct2"
                  type="text"
                  className="rej-line-input"
                  value={form.correct2}
                  onChange={update("correct2")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="correct3">३.</label>
                <input
                  id="correct3"
                  type="text"
                  className="rej-line-input"
                  value={form.correct3}
                  onChange={update("correct3")}
                />
              </div>
            </div>
          </div>

          {/* Right-Aligned Applicant Box */}
          <div className="rej-applicant-wrap">
            <div className="rej-applicant-box">
              <p className="rej-box-title">
                <u>निवेदक</u>
              </p>
              <div className="rej-box-row">
                <label className="rej-box-lbl" htmlFor="applicantName">
                  नाम/थर
                </label>
                <span>:</span>
                <input
                  id="applicantName"
                  type="text"
                  className="rej-line-input"
                  value={form.applicantName}
                  onChange={update("applicantName")}
                />
              </div>
              <div className="rej-box-row">
                <label className="rej-box-lbl" htmlFor="applicantAddress">
                  ठेगाना
                </label>
                <span>:</span>
                <input
                  id="applicantAddress"
                  type="text"
                  className="rej-line-input"
                  value={form.applicantAddress}
                  onChange={update("applicantAddress")}
                />
              </div>
              <div className="rej-box-row">
                <span className="rej-box-lbl">सही</span>
                <span>:</span>
                <span className="rej-static-line" aria-hidden="true" />
              </div>
              <div className="rej-box-row">
                <label className="rej-box-lbl" htmlFor="applicantPhone">
                  सम्पर्क नं.
                </label>
                <span>:</span>
                <input
                  id="applicantPhone"
                  type="text"
                  className="rej-line-input"
                  value={form.applicantPhone}
                  onChange={update("applicantPhone")}
                />
              </div>
            </div>
          </div>

          {/* Bottom Official Section */}
          <div className="rej-bottom-grid">
            <div className="rej-staff-section">
              <p className="rej-staff-kicker">
                <u>कर्मचारीले भर्ने:</u>
              </p>
              <p className="rej-staff-heading">
                <u>विवरण फरक पर्नुको कारण</u>
              </p>

              <div className="rej-reason-list">
                <button
                  type="button"
                  className="rej-reason-row"
                  aria-pressed={form.reason === "applicant"}
                  onClick={() => toggleReason("applicant")}
                >
                  <span>१. आफैले गलत विवरण दिएको</span>
                  <span className={`rej-check-box ${form.reason === "applicant" ? "is-checked" : ""}`}>
                    {form.reason === "applicant" ? "✓" : ""}
                  </span>
                </button>

                <button
                  type="button"
                  className="rej-reason-row"
                  aria-pressed={form.reason === "staff"}
                  onClick={() => toggleReason("staff")}
                >
                  <span>२. कर्मचारीले गलत प्रविष्टि गरेको</span>
                  <span className={`rej-check-box ${form.reason === "staff" ? "is-checked" : ""}`}>
                    {form.reason === "staff" ? "✓" : ""}
                  </span>
                </button>

                <div className="rej-reason-row rej-reason-other">
                  <button
                    type="button"
                    className="rej-reason-other-btn"
                    aria-pressed={form.reason === "other"}
                    onClick={() => toggleReason("other")}
                  >
                    <span>३. अन्य</span>
                  </button>
                  <input
                    id="otherReason"
                    type="text"
                    className="rej-other-input"
                    value={form.otherReason}
                    onChange={update("otherReason")}
                    aria-label="अन्य कारण"
                  />
                </div>
              </div>
            </div>

            <div className="rej-officer-box">
              <p className="rej-box-title">
                <u>रुजु/प्रमाणित गर्ने अधिकारी</u>
              </p>
              <div className="rej-box-row">
                <span className="rej-box-lbl">पद</span>
                <span>:</span>
                <span className="rej-officer-space" />
              </div>
              <div className="rej-box-row">
                <span className="rej-box-lbl">दस्तखत</span>
                <span>:</span>
                <span className="rej-officer-space" />
              </div>
              <div className="rej-box-row">
                <span className="rej-box-lbl">मिति</span>
                <span>:</span>
                <span className="rej-officer-space" />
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
