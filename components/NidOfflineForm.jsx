"use client";
import { useEffect, useRef, useState } from "react";
import {
  Download,
  Printer,
  RotateCcw,
  CopyCheck,
  FileText,
  CheckCircle2,
  Languages,
  ExternalLink,
} from "lucide-react";
import { NID_BLANK_PDF_URL } from "@/data/nidNayaDarta";
import {
  downloadBlankNidPdf,
  downloadNidA4Pdf,
  downloadPrintNidPdf,
} from "@/lib/nidPdfGenerator";
import { hasAsciiLetters, romanToNepali } from "@/lib/romanToNepali";
import { lp } from "@/lib/site";

const STORAGE_KEY = "nagarikportal_nid_offline_form_v1";

const CITIZENSHIP_TYPES = [
  "जन्मसिद्ध",
  "जन्मको आधारमा",
  "वंशज",
  "सम्मानार्थ",
  "अंगीकृत",
  "वैवाहिक अंगीकृत",
];

const MARITAL_STATUSES = ["विवाहित", "अविवाहित", "अन्य"];

const OFFICIAL_PDF_DOCS = [
  "(क) नेपाली नागरिकताको प्रमाणपत्रको सक्कल ।",
  "(ख) बाबु/आमाको नागरिकताको प्रतिलिपि उपलब्ध भएसम्म ।",
  "(ग) नागरिकताको प्रमाणपत्रमा जन्ममिति नखुलेको हकमा सो खुल्ने प्रमाण पत्र वा गाउँपालिका/नगरपालिकाको सिफारिस ।",
  "(घ) राहदानी लिएको भए सोको सक्कल वा प्रतिलिपि ।",
  "(ङ) बसाइँ-सराइ गरेकाहरूको हकमा बसाइसराई प्रमाणपत्र ।",
  "(च) विवाहितको हकमा नागरिकतामा पति/पत्नीको नाम उल्लेख नभएमा विवाह दर्ता प्रमाणपत्र (र पति/पत्नीको मृत्यु भएको भए मृत्यु दर्ता प्रमाणपत्र) अनिवार्य ।",
];

const DATE_LABELS = ["Y", "Y", "Y", "Y", "M", "M", "D", "D"];

const initialForm = {
  nin: "",
  npFirstName: "",
  npMiddleName: "",
  npLastName: "",
  enFirstName: "",
  enMiddleName: "",
  enLastName: "",
  dobBs: "",
  dobAd: "",
  citNo: "",
  citIssueDate: "",
  citIssueDistrict: "",
  citType: "",
  birthPlace: "",
  prevCitRenounceDate: "",
  prevNationality: "",
  permProvince: "",
  permDistrict: "",
  permMunicipality: "",
  permWard: "",
  permTole: "",
  permPhone: "",
  tempProvince: "",
  tempDistrict: "",
  tempMunicipality: "",
  tempWard: "",
  tempTole: "",
  tempMobile: "",
  caste: "",
  gender: "",
  religion: "",
  education: "",
  occupation: "",
  maritalStatus: "",
  guardianName: "",
  fatherCitNo: "",
  fatherCitIssueDate: "",
  fatherCitDistrict: "",
  fatherNin: "",
  fatherNpFirst: "",
  fatherNpMiddle: "",
  fatherNpLast: "",
  fatherEnFirst: "",
  fatherEnMiddle: "",
  fatherEnLast: "",
  fatherProvince: "",
  fatherDistrict: "",
  fatherMunicipality: "",
  fatherWard: "",
  fatherTole: "",
  fatherForeignCountry: "",
  motherCitNo: "",
  motherCitIssueDate: "",
  motherCitDistrict: "",
  motherNin: "",
  motherNpFirst: "",
  motherNpMiddle: "",
  motherNpLast: "",
  motherEnFirst: "",
  motherEnMiddle: "",
  motherEnLast: "",
  motherProvince: "",
  motherDistrict: "",
  motherMunicipality: "",
  motherWard: "",
  motherTole: "",
  motherForeignCountry: "",
  gfNpFirst: "",
  gfNpMiddle: "",
  gfNpLast: "",
  gfEnFirst: "",
  gfEnMiddle: "",
  gfEnLast: "",
  gmNpFirst: "",
  gmNpMiddle: "",
  gmNpLast: "",
  gmEnFirst: "",
  gmEnMiddle: "",
  gmEnLast: "",
  spouseNpFirst: "",
  spouseNpMiddle: "",
  spouseNpLast: "",
  spouseEnFirst: "",
  spouseEnMiddle: "",
  spouseEnLast: "",
  spouseProvince: "",
  spouseDistrict: "",
  spouseMunicipality: "",
  spouseWard: "",
  spouseTole: "",
  signDate: "",
};

const EN_TO_NP_NAME_MAP = {
  enFirstName: "npFirstName",
  enMiddleName: "npMiddleName",
  enLastName: "npLastName",
  fatherEnFirst: "fatherNpFirst",
  fatherEnMiddle: "fatherNpMiddle",
  fatherEnLast: "fatherNpLast",
  motherEnFirst: "motherNpFirst",
  motherEnMiddle: "motherNpMiddle",
  motherEnLast: "motherNpLast",
  gfEnFirst: "gfNpFirst",
  gfEnMiddle: "gfNpMiddle",
  gfEnLast: "gfNpLast",
  gmEnFirst: "gmNpFirst",
  gmEnMiddle: "gmNpMiddle",
  gmEnLast: "gmNpLast",
  spouseEnFirst: "spouseNpFirst",
  spouseEnMiddle: "spouseNpMiddle",
  spouseEnLast: "spouseNpLast",
};

const ROMAN_TO_NP_FIELDS = new Set([
  "npFirstName",
  "npMiddleName",
  "npLastName",
  "fatherNpFirst",
  "fatherNpMiddle",
  "fatherNpLast",
  "motherNpFirst",
  "motherNpMiddle",
  "motherNpLast",
  "gfNpFirst",
  "gfNpMiddle",
  "gfNpLast",
  "gmNpFirst",
  "gmNpMiddle",
  "gmNpLast",
  "spouseNpFirst",
  "spouseNpMiddle",
  "spouseNpLast",
  "permProvince",
  "permDistrict",
  "permMunicipality",
  "permTole",
  "tempProvince",
  "tempDistrict",
  "tempMunicipality",
  "tempTole",
  "fatherProvince",
  "fatherDistrict",
  "fatherMunicipality",
  "fatherTole",
  "motherProvince",
  "motherDistrict",
  "motherMunicipality",
  "motherTole",
  "spouseProvince",
  "spouseDistrict",
  "spouseMunicipality",
  "spouseTole",
]);

const NEPALI_TO_ASCII = {
  "०": "0",
  "१": "1",
  "२": "2",
  "३": "3",
  "४": "4",
  "५": "5",
  "६": "6",
  "७": "7",
  "८": "8",
  "९": "9",
};

function toAsciiDigit(ch) {
  if (!ch) return "";
  return NEPALI_TO_ASCII[ch] ?? ch;
}

function clampTwoDigits(d1, d2, maxVal) {
  const n1 = Number(toAsciiDigit(d1));
  const n2 = Number(toAsciiDigit(d2));
  const num = n1 * 10 + n2;
  if (num === 0) return ["0", "1"];
  if (num > maxVal) {
    const s = String(maxVal).padStart(2, "0");
    return [s[0], s[1]];
  }
  return [d1, d2];
}

function DateBoxes({ value = "", onChange, ariaLabel }) {
  const refs = useRef([]);
  const clean = value.replace(/[^0-9०-९]/g, "").slice(0, 8);
  const chars = Array.from({ length: 8 }, (_, i) => clean[i] || "");

  const handleCellChange = (idx, raw) => {
    const cleanedInput = raw.replace(/[^0-9०-९]/g, "");
    if (!cleanedInput) {
      const next = [...chars];
      next[idx] = "";
      onChange(next.join(""));
      return;
    }

    if (cleanedInput.length > 1) {
      const merged = [...chars];
      for (let k = 0; k < cleanedInput.length && idx + k < 8; k += 1) {
        merged[idx + k] = cleanedInput[k];
      }
      if (merged[4] && merged[5]) {
        const [m1, m2] = clampTwoDigits(merged[4], merged[5], 12);
        merged[4] = m1;
        merged[5] = m2;
      } else if (merged[4] && Number(toAsciiDigit(merged[4])) > 1) {
        merged[4] = "0";
      }
      if (merged[6] && merged[7]) {
        const [d1, d2] = clampTwoDigits(merged[6], merged[7], 32);
        merged[6] = d1;
        merged[7] = d2;
      } else if (merged[6] && Number(toAsciiDigit(merged[6])) > 3) {
        merged[6] = "0";
      }
      onChange(merged.join(""));
      const nextFocus = Math.min(7, idx + cleanedInput.length);
      refs.current[nextFocus]?.focus();
      return;
    }

    const ch = cleanedInput;
    const digit = Number(toAsciiDigit(ch));
    const zeroChar = /[०-९]/.test(ch) ? "०" : "0";
    const next = [...chars];

    // Enforce Month <= 12 (indices 4 & 5)
    if (idx === 4) {
      if (digit <= 1) {
        next[4] = ch;
        if (digit === 1 && next[5] && Number(toAsciiDigit(next[5])) > 2) {
          next[5] = "";
        }
        if (digit === 0 && next[5] && Number(toAsciiDigit(next[5])) === 0) {
          next[5] = "";
        }
        onChange(next.join(""));
        refs.current[5]?.focus();
      } else {
        // Typing 2..9 in first month box auto-pads as 02..09
        next[4] = zeroChar;
        next[5] = ch;
        onChange(next.join(""));
        refs.current[6]?.focus();
      }
      return;
    }

    if (idx === 5) {
      const m1 = next[4] ? Number(toAsciiDigit(next[4])) : null;
      if (m1 === 1 && digit > 2) return;
      if (m1 === 0 && digit === 0) return;
      next[5] = ch;
      onChange(next.join(""));
      refs.current[6]?.focus();
      return;
    }

    // Enforce Day <= 32 (indices 6 & 7)
    if (idx === 6) {
      if (digit <= 3) {
        next[6] = ch;
        if (digit === 3 && next[7] && Number(toAsciiDigit(next[7])) > 2) {
          next[7] = "";
        }
        if (digit === 0 && next[7] && Number(toAsciiDigit(next[7])) === 0) {
          next[7] = "";
        }
        onChange(next.join(""));
        refs.current[7]?.focus();
      } else {
        // Typing 4..9 in first day box auto-pads as 04..09
        next[6] = zeroChar;
        next[7] = ch;
        onChange(next.join(""));
      }
      return;
    }

    if (idx === 7) {
      const d1 = next[6] ? Number(toAsciiDigit(next[6])) : null;
      if (d1 === 3 && digit > 2) return;
      if (d1 === 0 && digit === 0) return;
      next[7] = ch;
      onChange(next.join(""));
      return;
    }

    // Year digits (indices 0..3)
    next[idx] = ch;
    onChange(next.join(""));
    if (idx < 7) {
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
    } else if (e.key === "ArrowRight" && idx < 7) {
      refs.current[idx + 1]?.focus();
    }
  };

  return (
    <span className="a4-date-boxes" role="group" aria-label={ariaLabel}>
      {DATE_LABELS.map((ph, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={8}
          className="a4-date-cell"
          placeholder={ph}
          value={chars[idx]}
          onChange={(e) => handleCellChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          aria-label={`${ariaLabel} ${ph}${idx + 1}`}
        />
      ))}
    </span>
  );
}

export default function NidOfflineForm({ lang, formBasePath = "/services/national-id/naya-darta" }) {
  const [form, setForm] = useState(initialForm);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [romanEnabled, setRomanEnabled] = useState(true);
  const [activeRoman, setActiveRoman] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [printing, setPrinting] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState("");
  const [downloadError, setDownloadError] = useState(false);
  const [printNoteFile, setPrintNoteFile] = useState("");
  const autoSyncedRef = useRef({});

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
        const cleanUrl = formBasePath.startsWith("/forms/")
          ? window.location.pathname
          : `${window.location.pathname}?tab=offline`;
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

    // 1. Typing in English Name field -> keeps English (spaces allowed) and syncs Nepali equivalent
    if (EN_TO_NP_NAME_MAP[field]) {
      const npField = EN_TO_NP_NAME_MAP[field];
      setForm((prev) => {
        const next = { ...prev, [field]: val };
        if (romanEnabled) {
          const prevAuto = autoSyncedRef.current[npField];
          const canAutoSync = !prev[npField] || prev[npField] === prevAuto;
          if (canAutoSync) {
            const npVal = romanToNepali(val);
            next[npField] = npVal;
            autoSyncedRef.current[npField] = npVal;
          }
        }
        persist(next);
        return next;
      });
      return;
    }

    // 2. Typing inside Nepali Name or Address field with Romanized auto-translation
    if (romanEnabled && ROMAN_TO_NP_FIELDS.has(field)) {
      delete autoSyncedRef.current[field];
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

    // 3. All other fields accept any language freely
    setForm((prev) => {
      const next = { ...prev, [field]: val };
      persist(next);
      return next;
    });
  };

  const convertRomanField = (field) => {
    if (!romanEnabled || !ROMAN_TO_NP_FIELDS.has(field)) return;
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
    if (field && ROMAN_TO_NP_FIELDS.has(field)) {
      convertRomanField(field);
    } else {
      setActiveRoman(null);
    }
  };

  const handleFormKeyDownCapture = (e) => {
    if (e.key === "Enter" && e.target?.tagName === "INPUT") {
      const field = e.target.id;
      if (field && ROMAN_TO_NP_FIELDS.has(field)) {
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

  const copyPermanentToTemp = () => {
    setForm((prev) => {
      const conv = (v) => (romanEnabled && hasAsciiLetters(v) ? romanToNepali(v) : v);
      const next = {
        ...prev,
        permProvince: conv(prev.permProvince),
        permDistrict: conv(prev.permDistrict),
        permMunicipality: conv(prev.permMunicipality),
        permTole: conv(prev.permTole),
        tempProvince: conv(prev.permProvince),
        tempDistrict: conv(prev.permDistrict),
        tempMunicipality: conv(prev.permMunicipality),
        tempWard: prev.permWard,
        tempTole: conv(prev.permTole),
      };
      persist(next);
      return next;
    });
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 1800);
  };

  const flushRomanFields = (sourceForm) => {
    const prepared = { ...sourceForm };
    if (romanEnabled) {
      let changed = false;
      for (const f of ROMAN_TO_NP_FIELDS) {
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
    autoSyncedRef.current = {};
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
      const filename = await downloadNidA4Pdf(prepared);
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
      await downloadBlankNidPdf(NID_BLANK_PDF_URL);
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
        const { filename } = await downloadPrintNidPdf(prepared);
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
      {/* Toolbar (hidden when printing) */}
      <div className="nid-form-toolbar no-print">
        <div className="nid-form-toolbar-copy">
          <p className="nid-form-kicker">
            <FileText size={16} aria-hidden="true" />
            <span>
              {isEn
                ? "Official A4 Format — Interactive Digital NID Application Form (2 Pages)"
                : "आधिकारिक A4 ढाँचा — डिजिटल राष्ट्रिय परिचयपत्र निवेदन फाराम (२ पेज)"}
            </span>
          </p>
          <p className="nid-form-sub">
            {isEn
              ? "Matches the official 2-page PDF layout A-to-Z. Fill in the boxes below and click 'Download A4 PDF' to save your completed 2-page PDF directly, or download the blank official PDF."
              : "यो फाराम आधिकारिक २-पेज PDF ढाँचाअनुसार हुबहु (A to Z) तयार पारिएको छ। बक्सहरूमा विवरण भरेर 'A4 PDF डाउनलोड' बाट सिधै २-पेज PDF फाइल सेभ गर्नुहोस्, वा खाली आधिकारिक PDF डाउनलोड गर्नुहोस्।"}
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
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleDownloadBlank}
          >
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
                  ? `Your 2-page A4 PDF (${downloadedFile}) has been saved.`
                  : `तपाईंको २-पेजको A4 PDF (${downloadedFile}) सफलतापूर्वक डाउनलोड भयो।`}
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
                    ? `Embedded previews block direct browser print dialogs, so your print-ready PDF (${printNoteFile}) has been downloaded automatically — open it to print, or open this filled form in a full tab to print directly:`
                    : `प्रिभ्यू विन्डोभित्र ब्राउजरको Print डायलग ब्लक हुने भएकाले तपाईंको Print-Ready PDF (${printNoteFile}) डाउनलोड गरिएको छ — त्यो खोलेर प्रिन्ट गर्नुहोस्, वा नयाँ ट्याबमा खोली सिधै Print गर्नुहोस्:`}
                </p>
                <a
                  href={lp(
                    lang,
                    formBasePath.startsWith("/forms/")
                      ? `${formBasePath}?autoprint=1`
                      : `${formBasePath}?tab=offline&autoprint=1`
                  )}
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

      {/* Scroll wrapper for mobile viewports so A4 proportions stay exact */}
      <form
        className="a4-viewport"
        onBlurCapture={handleFormBlurCapture}
        onKeyDownCapture={handleFormKeyDownCapture}
        onSubmit={(e) => {
          e.preventDefault();
          handleDownloadFilled();
        }}
      >
        {/* ==================== PAGE 1 (Exact A4 Official Layout) ==================== */}
        <section className="a4-sheet a4-page-1" aria-label="Page 1">
          <div className="a4-page-tag no-print">Page 1 / 2 · A4</div>

          <header className="a4-header">
            <h2>राष्ट्रिय परिचयपत्रको लागि निवेदन फाराम</h2>
            <p className="a4-subtitle">(नेपाली नागरिकता प्राप्त व्यक्तिको लागि मात्र)</p>
          </header>

          <div className="a4-salutation">
            <p>श्रीमान् महानिर्देशकज्यू,</p>
            <p>राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग,</p>
            <p>सिंहदरबार, काठमाडौँ ।</p>
            <p className="a4-subject">विषयः- नेपाली राष्ट्रिय परिचयपत्र पाऊँ ।</p>
            <p>महोदय,</p>
            <p className="a4-indent">
              म नेपाली नागरिक भएकोले देहायको विवरण खोली राष्ट्रिय परिचयपत्र पाउनको लागि यो निवेदन पेश गरेको छु । मैले यसअघि राष्ट्रिय परिचयपत्र लिएको छैन ।
            </p>
          </div>

          {/* १. राष्ट्रिय परिचय नं. */}
          <div className="a4-sec-line">
            <span className="a4-sec-title">१.राष्ट्रिय परिचय नं./National Identity Number(NIN)</span>
            <input
              type="text"
              className="a4-box a4-box-nin"
              value={form.nin}
              onChange={update("nin")}
              aria-label="National Identity Number"
            />
          </div>

          {/* २. आवेदकको व्यक्तिगत विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">२.आवेदकको व्यक्तिगत विवरण</p>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="npFirstName">पहिलो नाम</label>
                <span className="a4-colon">:</span>
                <input id="npFirstName" type="text" className="a4-box" value={form.npFirstName} onChange={update("npFirstName")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="enFirstName">First Name</label>
                <span className="a4-colon">:</span>
                <input id="enFirstName" type="text" className="a4-box" value={form.enFirstName} onChange={update("enFirstName")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="npMiddleName">बीचको नाम</label>
                <span className="a4-colon">:</span>
                <input id="npMiddleName" type="text" className="a4-box" value={form.npMiddleName} onChange={update("npMiddleName")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="enMiddleName">Middle Name</label>
                <span className="a4-colon">:</span>
                <input id="enMiddleName" type="text" className="a4-box" value={form.enMiddleName} onChange={update("enMiddleName")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="npLastName">थर</label>
                <span className="a4-colon">:</span>
                <input id="npLastName" type="text" className="a4-box" value={form.npLastName} onChange={update("npLastName")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="enLastName">Last Name</label>
                <span className="a4-colon">:</span>
                <input id="enLastName" type="text" className="a4-box" value={form.enLastName} onChange={update("enLastName")} />
              </div>

              <div className="a4-inline-row">
                <span className="a4-lbl">जन्म मिति (वि.सं.)</span>
                <span className="a4-colon">:</span>
                <DateBoxes
                  value={form.dobBs}
                  onChange={(v) => setField("dobBs", v)}
                  ariaLabel="DOB BS"
                />
              </div>
              <div className="a4-inline-row">
                <span className="a4-lbl-en">Date of Birth (AD)</span>
                <span className="a4-colon">:</span>
                <DateBoxes
                  value={form.dobAd}
                  onChange={(v) => setField("dobAd", v)}
                  ariaLabel="DOB AD"
                />
              </div>
            </div>

            <div className="a4-cit-row">
              <div className="a4-inline-row a4-grow">
                <label className="a4-lbl-auto" htmlFor="citNo">नागरिकता प्रमाणपत्र नं.</label>
                <input id="citNo" type="text" className="a4-box" value={form.citNo} onChange={update("citNo")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-lbl-auto">नागरिकता जारी मिति :</span>
                <DateBoxes
                  value={form.citIssueDate}
                  onChange={(v) => setField("citIssueDate", v)}
                  ariaLabel="Citizenship Issue Date"
                />
              </div>
              <div className="a4-inline-row a4-grow-sm">
                <label className="a4-lbl-auto" htmlFor="citIssueDistrict">जारी जिल्ला:</label>
                <input id="citIssueDistrict" type="text" className="a4-box" value={form.citIssueDistrict} onChange={update("citIssueDistrict")} />
              </div>
            </div>

            <div className="a4-check-row">
              <span className="a4-lbl-auto">नागरिकताको किसिम:</span>
              <div className="a4-check-group">
                {CITIZENSHIP_TYPES.map((type) => {
                  const checked = form.citType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      className="a4-check-btn"
                      aria-pressed={checked}
                      onClick={() => toggleChoice("citType", type)}
                    >
                      <span className={`a4-checkbox ${checked ? "is-checked" : ""}`}>
                        {checked ? "✓" : ""}
                      </span>
                      <span>{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="a4-inline-row">
              <label className="a4-lbl-auto" htmlFor="birthPlace">जन्म स्थानः</label>
              <input id="birthPlace" type="text" className="a4-box a4-box-wide" value={form.birthPlace} onChange={update("birthPlace")} />
            </div>

            <div className="a4-prev-row">
              <div className="a4-inline-row">
                <span className="a4-lbl-auto">(पहिले अन्य देशको नागरिक भएमा) अघिल्लो नागरिकता त्याग मितिः</span>
                <DateBoxes
                  value={form.prevCitRenounceDate}
                  onChange={(v) => setField("prevCitRenounceDate", v)}
                  ariaLabel="Previous Citizenship Renounce Date"
                />
              </div>
              <div className="a4-inline-row a4-grow">
                <label className="a4-lbl-auto" htmlFor="prevNationality">अघिल्लो राष्ट्रियता (देशको नाम):</label>
                <input id="prevNationality" type="text" className="a4-box" value={form.prevNationality} onChange={update("prevNationality")} />
              </div>
            </div>
          </div>

          {/* ३. ठेगाना */}
          <div className="a4-sec">
            <div className="a4-addr-head">
              <span className="a4-sec-title">३.ठेगाना</span>
              <span className="a4-addr-col-title">स्थायी</span>
              <div className="a4-addr-temp-title">
                <span>अस्थायी (स्थायी ठेगाना भन्दा फरक भएमा मात्र भर्नुहोस् ।)</span>
                <button
                  type="button"
                  className="a4-copy-mini no-print"
                  onClick={copyPermanentToTemp}
                >
                  <CopyCheck size={12} aria-hidden="true" />
                  <span>{copiedAddr ? "सारियो" : "स्थायी सार्नुहोस्"}</span>
                </button>
              </div>
            </div>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="permProvince">प्रदेश</label>
                <span className="a4-colon">:</span>
                <input id="permProvince" type="text" className="a4-box" value={form.permProvince} onChange={update("permProvince")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-colon-only">:</span>
                <input id="tempProvince" type="text" className="a4-box" value={form.tempProvince} onChange={update("tempProvince")} aria-label="Temporary Province" />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="permDistrict">जिल्ला</label>
                <span className="a4-colon">:</span>
                <input id="permDistrict" type="text" className="a4-box" value={form.permDistrict} onChange={update("permDistrict")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-colon-only">:</span>
                <input id="tempDistrict" type="text" className="a4-box" value={form.tempDistrict} onChange={update("tempDistrict")} aria-label="Temporary District" />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="permMunicipality">गा.पा./न.पा.</label>
                <span className="a4-colon">:</span>
                <input id="permMunicipality" type="text" className="a4-box" value={form.permMunicipality} onChange={update("permMunicipality")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-colon-only">:</span>
                <input id="tempMunicipality" type="text" className="a4-box" value={form.tempMunicipality} onChange={update("tempMunicipality")} aria-label="Temporary Municipality" />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="permWard">वडा नं.</label>
                <span className="a4-colon">:</span>
                <input id="permWard" type="text" className="a4-box" value={form.permWard} onChange={update("permWard")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-colon-only">:</span>
                <input id="tempWard" type="text" className="a4-box" value={form.tempWard} onChange={update("tempWard")} aria-label="Temporary Ward" />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="permTole">गाउँ टोल</label>
                <span className="a4-colon">:</span>
                <input id="permTole" type="text" className="a4-box" value={form.permTole} onChange={update("permTole")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-colon-only">:</span>
                <input id="tempTole" type="text" className="a4-box" value={form.tempTole} onChange={update("tempTole")} aria-label="Temporary Tole" />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="permPhone">फोन नं.</label>
                <span className="a4-colon">:</span>
                <input id="permPhone" type="text" className="a4-box" value={form.permPhone} onChange={update("permPhone")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="tempMobile">मोवाइल नं.:</label>
                <input id="tempMobile" type="text" className="a4-box" value={form.tempMobile} onChange={update("tempMobile")} />
              </div>
            </div>
          </div>

          {/* ४. अन्य विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">४.अन्य विवरण</p>

            <div className="a4-tri-row">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="caste">जात</label>
                <span className="a4-colon">:</span>
                <input id="caste" type="text" className="a4-box" value={form.caste} onChange={update("caste")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-auto" htmlFor="gender">लिङ्ग :</label>
                <input id="gender" type="text" className="a4-box" value={form.gender} onChange={update("gender")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-auto" htmlFor="religion">धर्म :</label>
                <input id="religion" type="text" className="a4-box" value={form.religion} onChange={update("religion")} />
              </div>
            </div>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="education">शैक्षिक योग्यता</label>
                <span className="a4-colon">:</span>
                <input id="education" type="text" className="a4-box" value={form.education} onChange={update("education")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="occupation">पेशा :</label>
                <input id="occupation" type="text" className="a4-box" value={form.occupation} onChange={update("occupation")} />
              </div>
            </div>

            <div className="a4-check-row">
              <span className="a4-lbl">वैवाहिक स्थिति</span>
              <span className="a4-colon">:</span>
              <div className="a4-check-group">
                {MARITAL_STATUSES.map((m) => {
                  const checked = form.maritalStatus === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      className="a4-check-btn"
                      aria-pressed={checked}
                      onClick={() => toggleChoice("maritalStatus", m)}
                    >
                      <span className={`a4-checkbox ${checked ? "is-checked" : ""}`}>
                        {checked ? "✓" : ""}
                      </span>
                      <span>{m}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="a4-inline-row">
              <label className="a4-lbl-auto" htmlFor="guardianName">पितृत्वको ठेगान नभएको हकमा संरक्षकको नामः</label>
              <input id="guardianName" type="text" className="a4-box a4-box-wide" value={form.guardianName} onChange={update("guardianName")} />
            </div>
          </div>

          {/* ५. बाबु/पिताको विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">५.बाबु/पिताको विवरण</p>

            <div className="a4-cit-row">
              <div className="a4-inline-row a4-grow">
                <label className="a4-lbl-auto" htmlFor="fatherCitNo">नागरिकता प्रमाणपत्र नं.:</label>
                <input id="fatherCitNo" type="text" className="a4-box" value={form.fatherCitNo} onChange={update("fatherCitNo")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-lbl-auto">जारी मितिः</span>
                <DateBoxes
                  value={form.fatherCitIssueDate}
                  onChange={(v) => setField("fatherCitIssueDate", v)}
                  ariaLabel="Father Citizenship Issue Date"
                />
              </div>
              <div className="a4-inline-row a4-grow-sm">
                <label className="a4-lbl-auto" htmlFor="fatherCitDistrict">जारी जिल्लाः</label>
                <input id="fatherCitDistrict" type="text" className="a4-box" value={form.fatherCitDistrict} onChange={update("fatherCitDistrict")} />
              </div>
            </div>

            <div className="a4-inline-row a4-half-line">
              <label className="a4-lbl-auto" htmlFor="fatherNin">राष्ट्रिय परिचय नं./NIN:</label>
              <input id="fatherNin" type="text" className="a4-box" value={form.fatherNin} onChange={update("fatherNin")} />
            </div>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="fatherNpFirst">पहिलो नाम</label>
                <span className="a4-colon">:</span>
                <input id="fatherNpFirst" type="text" className="a4-box" value={form.fatherNpFirst} onChange={update("fatherNpFirst")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="fatherEnFirst">First Name</label>
                <span className="a4-colon">:</span>
                <input id="fatherEnFirst" type="text" className="a4-box" value={form.fatherEnFirst} onChange={update("fatherEnFirst")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="fatherNpMiddle">बीचको नाम</label>
                <span className="a4-colon">:</span>
                <input id="fatherNpMiddle" type="text" className="a4-box" value={form.fatherNpMiddle} onChange={update("fatherNpMiddle")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="fatherEnMiddle">Middle Name</label>
                <span className="a4-colon">:</span>
                <input id="fatherEnMiddle" type="text" className="a4-box" value={form.fatherEnMiddle} onChange={update("fatherEnMiddle")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="fatherNpLast">थर</label>
                <span className="a4-colon">:</span>
                <input id="fatherNpLast" type="text" className="a4-box" value={form.fatherNpLast} onChange={update("fatherNpLast")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="fatherEnLast">Last Name</label>
                <span className="a4-colon">:</span>
                <input id="fatherEnLast" type="text" className="a4-box" value={form.fatherEnLast} onChange={update("fatherEnLast")} />
              </div>
            </div>

            <p className="a4-addr-note">
              <strong>ठेगाना</strong> <em>(आवेदकको ठेगाना भन्दा फरक ठेगाना भएमा मात्र भर्नुहोस् ।)</em>
            </p>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="fatherProvince">प्रदेश</label>
                <span className="a4-colon">:</span>
                <input id="fatherProvince" type="text" className="a4-box" value={form.fatherProvince} onChange={update("fatherProvince")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="fatherDistrict">जिल्ला</label>
                <span className="a4-colon">:</span>
                <input id="fatherDistrict" type="text" className="a4-box" value={form.fatherDistrict} onChange={update("fatherDistrict")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="fatherMunicipality">गा.पा./न.पा.</label>
                <span className="a4-colon">:</span>
                <input id="fatherMunicipality" type="text" className="a4-box" value={form.fatherMunicipality} onChange={update("fatherMunicipality")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="fatherWard">वडा नं.</label>
                <span className="a4-colon">:</span>
                <input id="fatherWard" type="text" className="a4-box" value={form.fatherWard} onChange={update("fatherWard")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="fatherTole">गाउँ टोल</label>
                <span className="a4-colon">:</span>
                <input id="fatherTole" type="text" className="a4-box" value={form.fatherTole} onChange={update("fatherTole")} />
              </div>
              <div />
            </div>

            <div className="a4-inline-row">
              <label className="a4-lbl-auto" htmlFor="fatherForeignCountry">बाबु विदेशी भए बाबु नागरिक रहेको मुलुकको नाम :</label>
              <input id="fatherForeignCountry" type="text" className="a4-box a4-box-wide" value={form.fatherForeignCountry} onChange={update("fatherForeignCountry")} />
            </div>
          </div>
        </section>

        {/* ==================== PAGE 2 (Exact A4 Official Layout) ==================== */}
        <section className="a4-sheet a4-page-2" aria-label="Page 2">
          <div className="a4-page-tag no-print">Page 2 / 2 · A4</div>

          {/* ६. आमाको विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">६.आमाको विवरण</p>

            <div className="a4-cit-row">
              <div className="a4-inline-row a4-grow">
                <label className="a4-lbl-auto" htmlFor="motherCitNo">नागरिकता प्रमाणपत्र नं.:</label>
                <input id="motherCitNo" type="text" className="a4-box" value={form.motherCitNo} onChange={update("motherCitNo")} />
              </div>
              <div className="a4-inline-row">
                <span className="a4-lbl-auto">जारी मितिः</span>
                <DateBoxes
                  value={form.motherCitIssueDate}
                  onChange={(v) => setField("motherCitIssueDate", v)}
                  ariaLabel="Mother Citizenship Issue Date"
                />
              </div>
              <div className="a4-inline-row a4-grow-sm">
                <label className="a4-lbl-auto" htmlFor="motherCitDistrict">जारी जिल्लाः</label>
                <input id="motherCitDistrict" type="text" className="a4-box" value={form.motherCitDistrict} onChange={update("motherCitDistrict")} />
              </div>
            </div>

            <div className="a4-inline-row a4-half-line">
              <label className="a4-lbl-auto" htmlFor="motherNin">राष्ट्रिय परिचय नं./NIN:</label>
              <input id="motherNin" type="text" className="a4-box" value={form.motherNin} onChange={update("motherNin")} />
            </div>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="motherNpFirst">पहिलो नाम</label>
                <span className="a4-colon">:</span>
                <input id="motherNpFirst" type="text" className="a4-box" value={form.motherNpFirst} onChange={update("motherNpFirst")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="motherEnFirst">First Name</label>
                <span className="a4-colon">:</span>
                <input id="motherEnFirst" type="text" className="a4-box" value={form.motherEnFirst} onChange={update("motherEnFirst")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="motherNpMiddle">बीचको नाम</label>
                <span className="a4-colon">:</span>
                <input id="motherNpMiddle" type="text" className="a4-box" value={form.motherNpMiddle} onChange={update("motherNpMiddle")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="motherEnMiddle">Middle Name</label>
                <span className="a4-colon">:</span>
                <input id="motherEnMiddle" type="text" className="a4-box" value={form.motherEnMiddle} onChange={update("motherEnMiddle")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="motherNpLast">थर</label>
                <span className="a4-colon">:</span>
                <input id="motherNpLast" type="text" className="a4-box" value={form.motherNpLast} onChange={update("motherNpLast")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="motherEnLast">Last Name</label>
                <span className="a4-colon">:</span>
                <input id="motherEnLast" type="text" className="a4-box" value={form.motherEnLast} onChange={update("motherEnLast")} />
              </div>
            </div>

            <p className="a4-addr-note">
              <strong>ठेगाना</strong> <em>(आवेदकको ठेगाना भन्दा फरक ठेगाना भएमा मात्र भर्नुहोस् ।)</em>
            </p>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="motherProvince">प्रदेश</label>
                <span className="a4-colon">:</span>
                <input id="motherProvince" type="text" className="a4-box" value={form.motherProvince} onChange={update("motherProvince")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="motherDistrict">जिल्ला</label>
                <span className="a4-colon">:</span>
                <input id="motherDistrict" type="text" className="a4-box" value={form.motherDistrict} onChange={update("motherDistrict")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="motherMunicipality">गा.पा./न.पा.</label>
                <span className="a4-colon">:</span>
                <input id="motherMunicipality" type="text" className="a4-box" value={form.motherMunicipality} onChange={update("motherMunicipality")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="motherWard">वडा नं.</label>
                <span className="a4-colon">:</span>
                <input id="motherWard" type="text" className="a4-box" value={form.motherWard} onChange={update("motherWard")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="motherTole">गाउँ टोल</label>
                <span className="a4-colon">:</span>
                <input id="motherTole" type="text" className="a4-box" value={form.motherTole} onChange={update("motherTole")} />
              </div>
              <div />
            </div>

            <div className="a4-inline-row">
              <label className="a4-lbl-auto" htmlFor="motherForeignCountry">आमा विदेशी भए आमा नागरिक रहेको मुलुकको नाम :</label>
              <input id="motherForeignCountry" type="text" className="a4-box a4-box-wide" value={form.motherForeignCountry} onChange={update("motherForeignCountry")} />
            </div>
          </div>

          {/* ७. हजुरबुबाको विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">७.हजुरबुबाको विवरण</p>
            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="gfNpFirst">पहिलो नाम</label>
                <span className="a4-colon">:</span>
                <input id="gfNpFirst" type="text" className="a4-box" value={form.gfNpFirst} onChange={update("gfNpFirst")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="gfEnFirst">First Name</label>
                <span className="a4-colon">:</span>
                <input id="gfEnFirst" type="text" className="a4-box" value={form.gfEnFirst} onChange={update("gfEnFirst")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="gfNpMiddle">बीचको नाम</label>
                <span className="a4-colon">:</span>
                <input id="gfNpMiddle" type="text" className="a4-box" value={form.gfNpMiddle} onChange={update("gfNpMiddle")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="gfEnMiddle">Middle Name</label>
                <span className="a4-colon">:</span>
                <input id="gfEnMiddle" type="text" className="a4-box" value={form.gfEnMiddle} onChange={update("gfEnMiddle")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="gfNpLast">थर</label>
                <span className="a4-colon">:</span>
                <input id="gfNpLast" type="text" className="a4-box" value={form.gfNpLast} onChange={update("gfNpLast")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="gfEnLast">Last Name</label>
                <span className="a4-colon">:</span>
                <input id="gfEnLast" type="text" className="a4-box" value={form.gfEnLast} onChange={update("gfEnLast")} />
              </div>
            </div>
          </div>

          {/* ८. हजुरआमाको विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">८.हजुरआमाको विवरण</p>
            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="gmNpFirst">पहिलो नाम</label>
                <span className="a4-colon">:</span>
                <input id="gmNpFirst" type="text" className="a4-box" value={form.gmNpFirst} onChange={update("gmNpFirst")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="gmEnFirst">First Name</label>
                <span className="a4-colon">:</span>
                <input id="gmEnFirst" type="text" className="a4-box" value={form.gmEnFirst} onChange={update("gmEnFirst")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="gmNpMiddle">बीचको नाम</label>
                <span className="a4-colon">:</span>
                <input id="gmNpMiddle" type="text" className="a4-box" value={form.gmNpMiddle} onChange={update("gmNpMiddle")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="gmEnMiddle">Middle Name</label>
                <span className="a4-colon">:</span>
                <input id="gmEnMiddle" type="text" className="a4-box" value={form.gmEnMiddle} onChange={update("gmEnMiddle")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="gmNpLast">थर</label>
                <span className="a4-colon">:</span>
                <input id="gmNpLast" type="text" className="a4-box" value={form.gmNpLast} onChange={update("gmNpLast")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="gmEnLast">Last Name</label>
                <span className="a4-colon">:</span>
                <input id="gmEnLast" type="text" className="a4-box" value={form.gmEnLast} onChange={update("gmEnLast")} />
              </div>
            </div>
          </div>

          {/* ९. पति/पत्नीको विवरण */}
          <div className="a4-sec">
            <p className="a4-sec-title">९.पति/पत्नीको विवरण</p>
            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="spouseNpFirst">पहिलो नाम</label>
                <span className="a4-colon">:</span>
                <input id="spouseNpFirst" type="text" className="a4-box" value={form.spouseNpFirst} onChange={update("spouseNpFirst")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="spouseEnFirst">First Name</label>
                <span className="a4-colon">:</span>
                <input id="spouseEnFirst" type="text" className="a4-box" value={form.spouseEnFirst} onChange={update("spouseEnFirst")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="spouseNpMiddle">बीचको नाम</label>
                <span className="a4-colon">:</span>
                <input id="spouseNpMiddle" type="text" className="a4-box" value={form.spouseNpMiddle} onChange={update("spouseNpMiddle")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="spouseEnMiddle">Middle Name</label>
                <span className="a4-colon">:</span>
                <input id="spouseEnMiddle" type="text" className="a4-box" value={form.spouseEnMiddle} onChange={update("spouseEnMiddle")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="spouseNpLast">थर</label>
                <span className="a4-colon">:</span>
                <input id="spouseNpLast" type="text" className="a4-box" value={form.spouseNpLast} onChange={update("spouseNpLast")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-en" htmlFor="spouseEnLast">Last Name</label>
                <span className="a4-colon">:</span>
                <input id="spouseEnLast" type="text" className="a4-box" value={form.spouseEnLast} onChange={update("spouseEnLast")} />
              </div>
            </div>

            <p className="a4-addr-note">
              <strong>ठेगाना</strong> <em>(आवेदकको ठेगाना भन्दा फरक ठेगाना भएमा मात्र भर्नुहोस् ।)</em>
            </p>

            <div className="a4-pair-grid">
              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="spouseProvince">प्रदेश</label>
                <span className="a4-colon">:</span>
                <input id="spouseProvince" type="text" className="a4-box" value={form.spouseProvince} onChange={update("spouseProvince")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="spouseDistrict">जिल्ला</label>
                <span className="a4-colon">:</span>
                <input id="spouseDistrict" type="text" className="a4-box" value={form.spouseDistrict} onChange={update("spouseDistrict")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="spouseMunicipality">गा.पा./न.पा.</label>
                <span className="a4-colon">:</span>
                <input id="spouseMunicipality" type="text" className="a4-box" value={form.spouseMunicipality} onChange={update("spouseMunicipality")} />
              </div>
              <div className="a4-inline-row">
                <label className="a4-lbl-sm" htmlFor="spouseWard">वडा नं.</label>
                <span className="a4-colon">:</span>
                <input id="spouseWard" type="text" className="a4-box" value={form.spouseWard} onChange={update("spouseWard")} />
              </div>

              <div className="a4-inline-row">
                <label className="a4-lbl" htmlFor="spouseTole">गाउँ टोल</label>
                <span className="a4-colon">:</span>
                <input id="spouseTole" type="text" className="a4-box" value={form.spouseTole} onChange={update("spouseTole")} />
              </div>
              <div />
            </div>
          </div>

          {/* कबुलियतनामा */}
          <p className="a4-declaration">
            मैले माथि उल्लेख गरेको व्यहोरा साँचो हो । झुट्टा ठहरे कानून बमोजिम सहुँला बुझाउँला ।
          </p>

          {/* औँठाको छाप, भवदीय र रुजु गर्ने अधिकारी */}
          <div className="a4-sign-row">
            <div className="a4-thumb-wrap">
              <p className="a4-thumb-heading">औँठाको छाप</p>
              <table className="a4-thumb-table">
                <thead>
                  <tr>
                    <th>दायाँ</th>
                    <th>बायाँ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td />
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="a4-applicant-sign">
              <p>भवदीय,</p>
              <p className="a4-dotted-line">निवेदकको दस्तखतः- ..............................</p>
              <div className="a4-sign-date-row">
                <label htmlFor="signDate">मितिः</label>
                <input
                  id="signDate"
                  type="text"
                  className="a4-dotted-input"
                  value={form.signDate}
                  onChange={update("signDate")}
                  placeholder="........................................"
                />
              </div>
            </div>

            <div className="a4-officer-box">
              <p>रुजु गर्ने अधिकारीः</p>
              <p>पदः................................................</p>
              <p>दस्तखतः.........................................</p>
              <p>मितिः..............................................</p>
            </div>
          </div>

          {/* आवश्यक कागजातहरू (आधिकारिक PDF अनुसार क–च) */}
          <div className="a4-official-docs">
            <p>आवश्यक कागजातहरूः</p>
            <ol>
              {OFFICIAL_PDF_DOCS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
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
                  : "भरिएको २-पेज A4 PDF डाउनलोड"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
