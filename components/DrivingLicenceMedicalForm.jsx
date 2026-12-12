"use client";
import { useEffect, useState } from "react";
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
  downloadBlankDrivingMedicalA4Pdf,
  downloadDrivingMedicalA4Pdf,
  downloadPrintDrivingMedicalPdf,
} from "@/lib/drivingMedicalPdfGenerator";
import { hasAsciiLetters, romanToNepali } from "@/lib/romanToNepali";
import { lp } from "@/lib/site";

const STORAGE_KEY = "nagarikportal_dl_medical_form_v1";

const initialForm = {
  officeName: "",
  date: "",
  edlvrsNo: "",
  applicantName: "",
  ageSex: "",
  citizenshipNo: "",
  phone: "",
  address: "",
  categories: [],
  bloodGroup: "",
  exams: {
    vision: "",
    color: "",
    hearing: "",
    general: "",
  },
  remarks: "",
  doctorName: "",
  nmcNo: "",
};

const ROMAN_FIELDS = new Set([
  "officeName",
  "applicantName",
  "ageSex",
  "address",
  "remarks",
  "doctorName",
]);

const VEHICLE_CATS = [
  { key: "A", label: "A (बाइक)" },
  { key: "K", label: "K (स्कुटर)" },
  { key: "B", label: "B (कार/जिप)" },
  { key: "Heavy", label: "C/D/E/F (हेभी)" },
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

const EXAM_ROWS = [
  {
    key: "vision",
    label: "१. आँखाको दृष्टि परीक्षण (Visual Acuity / Sight)",
    sub: "दायाँ र बायाँ आँखा टाढा र नजिक स्पष्ट देख्ने",
  },
  {
    key: "color",
    label: "२. रङ पहिचान परीक्षण (Colour Blindness)",
    sub: "रातो, हरियो र पहेंलो ट्राफिक बत्ती छुट्याउने क्षमता",
  },
  {
    key: "hearing",
    label: "३. श्रवण तथा शारीरिक सन्तुलन (Hearing & Limbs)",
    sub: "सामान्य आवाज सुन्ने तथा हात-खुट्टाको सन्तुलन",
  },
  {
    key: "general",
    label: "४. रक्तचाप, मानसिक सन्तुलन र छारेरोग जाँच",
    sub: "उच्च/न्यून रक्तचाप वा सवारी चलाउन असर गर्ने अवस्था",
  },
];

export default function DrivingLicenceMedicalForm({
  lang,
  formBasePath = "/forms/driving-licence-medical-form",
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
        const parsed = JSON.parse(saved);
        setForm((prev) => ({
          ...prev,
          ...parsed,
          exams: { ...prev.exams, ...(parsed.exams || {}) },
          categories: Array.isArray(parsed.categories) ? parsed.categories : [],
        }));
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

  const toggleCategory = (catKey) => {
    setForm((prev) => {
      const exists = prev.categories.includes(catKey);
      const nextCats = exists
        ? prev.categories.filter((c) => c !== catKey)
        : [...prev.categories, catKey];
      const next = { ...prev, categories: nextCats };
      persist(next);
      return next;
    });
  };

  const setBloodGroup = (bg) => {
    setForm((prev) => {
      const next = { ...prev, bloodGroup: prev.bloodGroup === bg ? "" : bg };
      persist(next);
      return next;
    });
  };

  const setExamResult = (examKey, status) => {
    setForm((prev) => {
      const current = prev.exams[examKey];
      const next = {
        ...prev,
        exams: { ...prev.exams, [examKey]: current === status ? "" : status },
      };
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
      const filename = await downloadDrivingMedicalA4Pdf(prepared);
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
      await downloadBlankDrivingMedicalA4Pdf();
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
        const filename = await downloadPrintDrivingMedicalPdf(prepared);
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
    <div className="nid-offline-wrap" id="dl-medical-form">
      <div className="nid-form-toolbar no-print">
        <div className="nid-form-toolbar-copy">
          <p className="nid-form-kicker">
            <FileText size={16} aria-hidden="true" />
            <span>
              {isEn
                ? "DoTM A4 Medical & Vision Fitness Certificate Form"
                : "यातायात व्यवस्था कार्यालय A4 — स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम"}
            </span>
          </p>
          <p className="nid-form-sub">
            {isEn
              ? "Fill applicant details, vehicle category, and blood group in Romanized Nepali, print on A4 paper, and have the registered doctor sign and stamp at the clinic or transport office."
              : "आवेदकको विवरण, सवारी वर्ग र रक्त समूह रोमन नेपालीमा भरेर A4 पेपरमा प्रिन्ट गर्नुहोस् र चिकित्सकबाट परीक्षण प्रमाणित गराउनुहोस्।"}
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
                    ? `Embedded previews block direct browser print dialogs, so your print-ready PDF (${printNoteFile}) has been downloaded automatically — open it to print, or open this form in a full tab:`
                    : `प्रिभ्यू विन्डोभित्र Print डायलग ब्लक हुने भएकाले तपाईंको Print-Ready PDF (${printNoteFile}) डाउनलोड गरिएको छ — त्यो खोलेर प्रिन्ट गर्नुहोस्, वा नयाँ ट्याबमा खोल्नुहोस्:`}
                </p>
                <a
                  href={lp(lang, `${formBasePath}?autoprint=1#dl-medical-form`)}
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
          className="a4-sheet rej-sheet dl-sheet"
          aria-label="सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम"
        >
          <div className="a4-page-tag no-print">Page 1 / 1 · A4</div>

          <header className="dl-header">
            <p className="dl-rule-kicker">सवारी तथा यातायात व्यवस्था नियमावली अनुसार</p>
            <h2>सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम</h2>
            <p className="rej-en-title">
              (Driving Licence Medical, Vision &amp; Blood Group Fitness Form)
            </p>
          </header>

          <div className="dl-top-split">
            <div className="dl-top-fields">
              <p className="dl-salutation">श्री यातायात व्यवस्था कार्यालय,</p>
              <div className="rej-line-row">
                <label htmlFor="officeName">कार्यालय स्थान:</label>
                <input
                  id="officeName"
                  type="text"
                  className="rej-line-input"
                  placeholder="जस्तै: एकान्तकुना, ललितपुर"
                  value={form.officeName}
                  onChange={update("officeName")}
                />
              </div>
              <div className="dl-two-col">
                <div className="rej-line-row">
                  <label htmlFor="date">परीक्षण मिति:</label>
                  <input
                    id="date"
                    type="text"
                    className="rej-line-input"
                    placeholder="२०८३/०८/२७"
                    value={form.date}
                    onChange={update("date")}
                  />
                </div>
                <div className="rej-line-row">
                  <label htmlFor="edlvrsNo">दर्ता/टोकन नं.:</label>
                  <input
                    id="edlvrsNo"
                    type="text"
                    className="rej-line-input"
                    value={form.edlvrsNo}
                    onChange={update("edlvrsNo")}
                  />
                </div>
              </div>
            </div>

            <div className="dl-photo-box" aria-hidden="true">
              <span>हालसालै खिचेको</span>
              <span>पासपोर्ट फोटो</span>
            </div>
          </div>

          <p className="dl-sec-title">१. निवेदक (आवेदक) को विवरण</p>

          <div className="dl-field-stack">
            <div className="dl-two-col dl-two-col-wide">
              <div className="rej-line-row">
                <label htmlFor="applicantName">पूरा नाम/थर:</label>
                <input
                  id="applicantName"
                  type="text"
                  className="rej-line-input"
                  value={form.applicantName}
                  onChange={update("applicantName")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="ageSex">उमेर/लिङ्ग:</label>
                <input
                  id="ageSex"
                  type="text"
                  className="rej-line-input"
                  placeholder="२५ / पुरुष"
                  value={form.ageSex}
                  onChange={update("ageSex")}
                />
              </div>
            </div>

            <div className="dl-two-col">
              <div className="rej-line-row">
                <label htmlFor="citizenshipNo">नागरिकता नं.:</label>
                <input
                  id="citizenshipNo"
                  type="text"
                  className="rej-line-input"
                  value={form.citizenshipNo}
                  onChange={update("citizenshipNo")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="phone">सम्पर्क मोबाइल:</label>
                <input
                  id="phone"
                  type="text"
                  className="rej-line-input"
                  value={form.phone}
                  onChange={update("phone")}
                />
              </div>
            </div>

            <div className="rej-line-row">
              <label htmlFor="address">स्थायी/हालको ठेगाना:</label>
              <input
                id="address"
                type="text"
                className="rej-line-input"
                value={form.address}
                onChange={update("address")}
              />
            </div>

            <div className="dl-check-strip">
              <span className="dl-strip-label">आवेदन सवारी वर्ग (Category):</span>
              <div className="dl-check-options">
                {VEHICLE_CATS.map((cat) => {
                  const checked = form.categories.includes(cat.key);
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      className="dl-check-btn"
                      aria-pressed={checked}
                      onClick={() => toggleCategory(cat.key)}
                    >
                      <span className={`rej-check-box ${checked ? "is-checked" : ""}`}>
                        {checked ? "✓" : ""}
                      </span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="dl-group-box">
              <span className="dl-strip-label">रक्त समूह (Blood Group):</span>
              <div className="dl-bg-options">
                {BLOOD_GROUPS.map((bg) => {
                  const active = form.bloodGroup === bg;
                  return (
                    <button
                      key={bg}
                      type="button"
                      className="dl-check-btn"
                      aria-pressed={active}
                      onClick={() => setBloodGroup(bg)}
                    >
                      <span className={`rej-check-box ${active ? "is-checked" : ""}`}>
                        {active ? "✓" : ""}
                      </span>
                      <span>{bg}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="dl-sec-title">
            २. चिकित्सकद्वारा गरिने स्वास्थ्य तथा दृष्टि परीक्षण विवरण (Medical Check-up)
          </p>

          <table className="dl-exam-table">
            <thead>
              <tr>
                <th>परीक्षणको विषय</th>
                <th>सामान्य / योग्य</th>
                <th>चस्मा सहित योग्य</th>
                <th>अयोग्य</th>
              </tr>
            </thead>
            <tbody>
              {EXAM_ROWS.map((row) => {
                const val = form.exams[row.key];
                return (
                  <tr key={row.key}>
                    <td>
                      <div className="dl-exam-lbl">{row.label}</div>
                      <div className="dl-exam-sub">{row.sub}</div>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="dl-cell-btn"
                        aria-label={`${row.label} - सामान्य / योग्य`}
                        aria-pressed={val === "fit"}
                        onClick={() => setExamResult(row.key, "fit")}
                      >
                        <span className={`rej-check-box ${val === "fit" ? "is-checked" : ""}`}>
                          {val === "fit" ? "✓" : ""}
                        </span>
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="dl-cell-btn"
                        aria-label={`${row.label} - चस्मा सहित योग्य`}
                        aria-pressed={val === "glasses"}
                        onClick={() => setExamResult(row.key, "glasses")}
                      >
                        <span className={`rej-check-box ${val === "glasses" ? "is-checked" : ""}`}>
                          {val === "glasses" ? "✓" : ""}
                        </span>
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="dl-cell-btn"
                        aria-label={`${row.label} - अयोग्य`}
                        aria-pressed={val === "unfit"}
                        onClick={() => setExamResult(row.key, "unfit")}
                      >
                        <span className={`rej-check-box ${val === "unfit" ? "is-checked" : ""}`}>
                          {val === "unfit" ? "✓" : ""}
                        </span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="rej-line-row dl-remarks-row">
            <label htmlFor="remarks">चिकित्सकको सिफारिस / कैफियत:</label>
            <input
              id="remarks"
              type="text"
              className="rej-line-input"
              value={form.remarks}
              onChange={update("remarks")}
            />
          </div>

          <p className="dl-decl-text">
            स्व-घोषणा: माथि उल्लिखित मेरो व्यक्तिगत विवरण तथा स्वास्थ्य अवस्था सत्य छन्, कुनै रोग लुकाएको छैन ।
          </p>

          <div className="dl-sign-grid">
            <div className="dl-sign-box">
              <p className="rej-box-title">
                <u>निवेदकको दस्तखत र औंठाछाप</u>
              </p>
              <div className="rej-box-row">
                <span className="rej-box-lbl">दस्तखत</span>
                <span>:</span>
                <span className="rej-static-line" />
              </div>
              <div className="dl-thumb-row">
                <div className="dl-thumb-cell">
                  <span className="dl-thumb-box" />
                  <span>दायाँ</span>
                </div>
                <div className="dl-thumb-cell">
                  <span className="dl-thumb-box" />
                  <span>बायाँ</span>
                </div>
              </div>
            </div>

            <div className="dl-sign-box">
              <p className="rej-box-title">
                <u>जाँच गर्ने चिकित्सकको प्रमाणीकरण</u>
              </p>
              <div className="rej-box-row">
                <label className="dl-doc-lbl" htmlFor="doctorName">
                  चिकित्सकको नाम:
                </label>
                <input
                  id="doctorName"
                  type="text"
                  className="rej-line-input"
                  value={form.doctorName}
                  onChange={update("doctorName")}
                />
              </div>
              <div className="rej-box-row">
                <label className="dl-doc-lbl" htmlFor="nmcNo">
                  NMC दर्ता नं.:
                </label>
                <input
                  id="nmcNo"
                  type="text"
                  className="rej-line-input"
                  value={form.nmcNo}
                  onChange={update("nmcNo")}
                />
              </div>
              <div className="rej-box-row">
                <span className="dl-doc-lbl">दस्तखत र मिति:</span>
                <span className="rej-static-line" />
              </div>
              <div className="rej-box-row">
                <span className="dl-doc-lbl">अस्पताल/क्लिनिक छाप:</span>
                <span className="rej-static-line" />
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
