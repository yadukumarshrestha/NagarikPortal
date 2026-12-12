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
  downloadBlankDrivingApplicationA4Pdf,
  downloadDrivingApplicationA4Pdf,
  downloadPrintDrivingApplicationPdf,
} from "@/lib/drivingApplicationPdfGenerator";
import { hasAsciiLetters, romanToNepali } from "@/lib/romanToNepali";
import { lp } from "@/lib/site";

const STORAGE_KEY = "nagarikportal_dl_application_form_v1";

const initialForm = {
  officeName: "",
  officeDistrict: "",
  date: "",
  appType: "renewal",
  licenceNo: "",
  edlvrsRefNo: "",
  issueDate: "",
  expiryDate: "",
  existingCategories: "",
  requestedCategory: "",
  applicantName: "",
  citizenshipNo: "",
  fatherName: "",
  phone: "",
  address: "",
  reasonNote: "",
  attachedDocs: {
    citizenship: true,
    oldLicence: true,
    medical: true,
    receipt: false,
  },
};

const ROMAN_FIELDS = new Set([
  "officeName",
  "officeDistrict",
  "applicantName",
  "fatherName",
  "address",
  "reasonNote",
]);

const APP_TYPES = [
  { key: "renewal", label: "नवीकरण (Renewal)" },
  { key: "category-add", label: "सवारी वर्ग थप (Category Add)" },
  { key: "replacement", label: "हराएको / बिग्रिएको प्रतिलिपि" },
];

const ATTACHED_DOC_ITEMS = [
  { key: "citizenship", label: "सक्कल नेपाली नागरिकता प्रमाणपत्र र प्रतिलिपि" },
  { key: "oldLicence", label: "पुरानो लाइसेन्स / हराएकोमा ट्राफिक प्रहरी सिफारिस" },
  { key: "medical", label: "स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र" },
  { key: "receipt", label: "EDLVRS अनलाइन स्लिप र राजस्व शुल्क रसिद" },
];

export default function DrivingLicenceApplicationForm({
  lang,
  formBasePath = "/forms/driving-licence-application-form",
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
          attachedDocs: { ...prev.attachedDocs, ...(parsed.attachedDocs || {}) },
        }));
      }
    } catch {
      /* ignore */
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

  const setAppType = (key) => {
    setForm((prev) => {
      const next = { ...prev, appType: key };
      persist(next);
      return next;
    });
  };

  const toggleAttachedDoc = (docKey) => {
    setForm((prev) => {
      const next = {
        ...prev,
        attachedDocs: { ...prev.attachedDocs, [docKey]: !prev.attachedDocs[docKey] },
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
      const filename = await downloadDrivingApplicationA4Pdf(prepared);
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
      await downloadBlankDrivingApplicationA4Pdf();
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
        const filename = await downloadPrintDrivingApplicationPdf(prepared);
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
    <div className="nid-offline-wrap" id="dl-application-form">
      <div className="nid-form-toolbar no-print">
        <div className="nid-form-toolbar-copy">
          <p className="nid-form-kicker">
            <FileText size={16} aria-hidden="true" />
            <span>
              {isEn
                ? "DoTM A4 Driving Licence Renewal, Category Add & Replacement Form"
                : "यातायात व्यवस्था कार्यालय A4 — लाइसेन्स नवीकरण / वर्ग थप / प्रतिलिपि दरखास्त फाराम"}
            </span>
          </p>
          <p className="nid-form-sub">
            {isEn
              ? "Complete application format addressed to the Transport Management Office Chief. Type in Roman English to convert into Nepali automatically, download A4 PDF, and attach your medical report and EDLVRS slip."
              : "यातायात व्यवस्था कार्यालय प्रमुखलाई सम्बोधन गरिएको पूरा निवेदन ढाँचा। रोमन नेपालीमा विवरण भरेर A4 PDF डाउनलोड गर्नुहोस् र मेडिकल तथा रसिदसँगै पेश गर्नुहोस्।"}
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
                  href={lp(lang, `${formBasePath}?autoprint=1#dl-application-form`)}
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
          aria-label="सवारी चालक अनुमतिपत्र नवीकरण, वर्ग थप तथा प्रतिलिपि निवेदन फाराम"
        >
          <div className="a4-page-tag no-print">Page 1 / 1 · A4</div>

          <header className="dl-header">
            <p className="dl-rule-kicker">सवारी तथा यातायात व्यवस्था ऐन, २०४९ र नियमावली, २०५४ बमोजिम</p>
            <h2>सवारी चालक अनुमतिपत्र नवीकरण / वर्ग थप / प्रतिलिपि दरखास्त फाराम</h2>
            <p className="rej-en-title">
              (Driving Licence Renewal, Category Add &amp; Replacement Application)
            </p>
          </header>

          <div className="dl-top-split">
            <div className="dl-top-fields">
              <p className="dl-salutation">श्री कार्यालय प्रमुख ज्यू,</p>
              <div className="rej-line-row">
                <label htmlFor="officeName">यातायात व्यवस्था कार्यालय,</label>
                <input
                  id="officeName"
                  type="text"
                  className="rej-line-input"
                  placeholder="जस्तै: एकान्तकुना / चाबहिल"
                  value={form.officeName}
                  onChange={update("officeName")}
                />
              </div>
              <div className="dl-two-col">
                <div className="rej-line-row">
                  <label htmlFor="officeDistrict">जिल्ला/स्थान:</label>
                  <input
                    id="officeDistrict"
                    type="text"
                    className="rej-line-input"
                    value={form.officeDistrict}
                    onChange={update("officeDistrict")}
                  />
                </div>
                <div className="rej-line-row">
                  <label htmlFor="date">मिति:</label>
                  <input
                    id="date"
                    type="text"
                    className="rej-line-input"
                    placeholder="२०८३/०८/२७"
                    value={form.date}
                    onChange={update("date")}
                  />
                </div>
              </div>
            </div>

            <div className="dl-photo-box" aria-hidden="true">
              <span>फोटो</span>
            </div>
          </div>

          <p className="dl-subject">
            विषयः <u>सवारी चालक अनुमतिपत्र नवीकरण / सवारी वर्ग थप / प्रतिलिपि पाउँ ।</u>
          </p>

          <div className="dl-group-box">
            <span className="dl-strip-label">निवेदनको प्रकार:</span>
            <div className="dl-check-options">
              {APP_TYPES.map((item) => {
                const active = form.appType === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className="dl-check-btn"
                    aria-pressed={active}
                    onClick={() => setAppType(item.key)}
                  >
                    <span className={`rej-check-box ${active ? "is-checked" : ""}`}>
                      {active ? "✓" : ""}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="dl-body-copy">
            <p>महोदय,</p>
            <p>
              मेरो नाममा जारी भएको देहायको सवारी चालक अनुमतिपत्र नियमानुसार नवीकरण / सवारी वर्ग थप /
              प्रतिलिपि उपलब्ध गराइदिनु हुन आवश्यक कागजात तथा राजस्व शुल्क रसिद सहित यो निवेदन पेश
              गरेको छु ।
            </p>
          </div>

          <p className="dl-sec-title">१. हालको सवारी चालक अनुमतिपत्र र आवेदन विवरण</p>

          <div className="dl-field-stack">
            <div className="dl-two-col">
              <div className="rej-line-row">
                <label htmlFor="licenceNo">लाइसेन्स नं.:</label>
                <input
                  id="licenceNo"
                  type="text"
                  className="rej-line-input"
                  placeholder="01-06-00xxxxxx"
                  value={form.licenceNo}
                  onChange={update("licenceNo")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="edlvrsRefNo">EDLVRS दर्ता/टोकन नं.:</label>
                <input
                  id="edlvrsRefNo"
                  type="text"
                  className="rej-line-input"
                  value={form.edlvrsRefNo}
                  onChange={update("edlvrsRefNo")}
                />
              </div>
            </div>

            <div className="dl-two-col">
              <div className="rej-line-row">
                <label htmlFor="issueDate">जारी मिति:</label>
                <input
                  id="issueDate"
                  type="text"
                  className="rej-line-input"
                  value={form.issueDate}
                  onChange={update("issueDate")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="expiryDate">म्याद सकिने मिति:</label>
                <input
                  id="expiryDate"
                  type="text"
                  className="rej-line-input"
                  value={form.expiryDate}
                  onChange={update("expiryDate")}
                />
              </div>
            </div>

            <div className="dl-two-col">
              <div className="rej-line-row">
                <label htmlFor="existingCategories">भएको सवारी वर्ग:</label>
                <input
                  id="existingCategories"
                  type="text"
                  className="rej-line-input"
                  placeholder="जस्तै: A, K"
                  value={form.existingCategories}
                  onChange={update("existingCategories")}
                />
              </div>
              <div className="rej-line-row">
                <label htmlFor="requestedCategory">चाहेको / थप वर्ग:</label>
                <input
                  id="requestedCategory"
                  type="text"
                  className="rej-line-input"
                  placeholder="जस्तै: B (Car)"
                  value={form.requestedCategory}
                  onChange={update("requestedCategory")}
                />
              </div>
            </div>
          </div>

          <p className="dl-sec-title">२. निवेदकको व्यक्तिगत विवरण</p>

          <div className="dl-field-stack">
            <div className="dl-two-col">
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
                <label htmlFor="citizenshipNo">नागरिकता नं.:</label>
                <input
                  id="citizenshipNo"
                  type="text"
                  className="rej-line-input"
                  value={form.citizenshipNo}
                  onChange={update("citizenshipNo")}
                />
              </div>
            </div>

            <div className="dl-two-col">
              <div className="rej-line-row">
                <label htmlFor="fatherName">बुबा/पतिको नाम:</label>
                <input
                  id="fatherName"
                  type="text"
                  className="rej-line-input"
                  value={form.fatherName}
                  onChange={update("fatherName")}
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

            <div className="rej-line-row">
              <label htmlFor="reasonNote">प्रतिलिपि/आवेदन कारण:</label>
              <input
                id="reasonNote"
                type="text"
                className="rej-line-input"
                placeholder="जस्तै: म्याद सकिएको नवीकरण / हराएको प्रतिलिपि"
                value={form.reasonNote}
                onChange={update("reasonNote")}
              />
            </div>
          </div>

          <p className="dl-sec-title">३. संलग्न कागजातहरू (संलग्न गरिएकामा ✓ लगाउनुहोस्)</p>

          <div className="dl-doc-checks">
            {ATTACHED_DOC_ITEMS.map((item) => {
              const checked = Boolean(form.attachedDocs[item.key]);
              return (
                <button
                  key={item.key}
                  type="button"
                  className="dl-check-btn"
                  aria-pressed={checked}
                  onClick={() => toggleAttachedDoc(item.key)}
                >
                  <span className={`rej-check-box ${checked ? "is-checked" : ""}`}>
                    {checked ? "✓" : ""}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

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
                <u>कार्यालय प्रयोजनको लागि</u>
              </p>
              <div className="rej-box-row">
                <span className="dl-doc-lbl">रसिद नं. / शुल्क:</span>
                <span className="rej-static-line" />
              </div>
              <div className="rej-box-row">
                <span className="dl-doc-lbl">रुजु गर्ने कर्मचारी:</span>
                <span className="rej-static-line" />
              </div>
              <div className="rej-box-row">
                <span className="dl-doc-lbl">स्वीकृत गर्ने अधिकारी:</span>
                <span className="rej-static-line" />
              </div>
              <div className="rej-box-row">
                <span className="dl-doc-lbl">मिति र कार्यालय छाप:</span>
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
