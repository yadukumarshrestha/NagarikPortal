"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Globe,
  FileText,
  AlertTriangle,
  Camera,
  Fingerprint,
  Eye,
  PenTool,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
} from "lucide-react";
import InteractiveChecklist from "@/components/InteractiveChecklist";
import NidOfflineForm from "@/components/NidOfflineForm";
import { PRE_ENROLLMENT_URL } from "@/data/nidNayaDarta";
import { lp } from "@/lib/site";

const bioIcons = [Camera, Fingerprint, Eye, PenTool];

export default function NidRegistrationTabs({ lang, data }) {
  const [mode, setMode] = useState("online");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tab") === "offline") {
        setMode("offline");
      }
    } catch {
      /* ignore URL parse errors */
    }
  }, []);

  const s = data.sections;
  const docs = data.requiredDocs;

  const tocItems = [
    s.login,
    s.personal,
    s.citizenship,
    s.address,
    s.family,
    s.appointment,
    s.preview,
    s.submit,
    s.biometrics,
  ];

  return (
    <div className="nid-reg-body">
      {/* Link Banner to Dedicated Required Documents Page */}
      {docs && (
        <Link
          href={lp(lang, "/services/national-id/naya-darta/required-documents")}
          className="nid-docs-link-card no-print"
        >
          <div className="nid-docs-head-main">
            <span className="nid-docs-badge" aria-hidden="true">
              <FileCheck2 size={22} />
            </span>
            <div>
              <h2>{docs.title}</h2>
              <p>{docs.subtitle}</p>
            </div>
          </div>
          <span className="btn btn-ghost nid-docs-dedicated-link">
            <span>{data.requiredDocsPage.dedicatedLinkLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>
      )}

      {/* Mode Switcher */}
      <div className="nid-mode-bar no-print" role="tablist" aria-label="Registration Method">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "online"}
          className={`nid-mode-btn ${mode === "online" ? "is-active" : ""}`}
          onClick={() => setMode("online")}
        >
          <Globe size={18} aria-hidden="true" />
          <span>{data.tabs.online}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "offline"}
          className={`nid-mode-btn ${mode === "offline" ? "is-active" : ""}`}
          onClick={() => setMode("offline")}
        >
          <FileText size={18} aria-hidden="true" />
          <span>{data.tabs.offline}</span>
        </button>
      </div>

      {mode === "online" ? (
        <div className="nid-online-layout">
          {/* Sticky Quick Navigation Rail */}
          <aside className="nid-toc no-print" aria-label={data.tocTitle}>
            <div className="nid-toc-card">
              <p className="nid-toc-title">{data.tocTitle}</p>
              <nav className="nid-toc-list">
                {tocItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="nid-toc-link">
                    <span className="nid-toc-num tabular-nums">{item.num}</span>
                    <span>{item.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main 9-Section Online Pre-Enrollment Guide */}
          <div className="nid-guide-stream">
            {/* Portal Launch Card */}
            <div className="nid-portal-card">
              <div className="nid-portal-copy">
                <p className="nid-portal-kicker">{data.portalCard.kicker}</p>
                <h2>{data.portalCard.title}</h2>
                <p>{data.portalCard.desc}</p>
              </div>
              <div className="nid-portal-actions">
                <a
                  href={PRE_ENROLLMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  <span>{data.portalCard.cta}</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setMode("offline")}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{data.portalCard.secondaryCta}</span>
                </button>
              </div>
            </div>

            {/* 1. Login */}
            <section className="guide-sec" id={s.login.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.login.num}</span>
                <div>
                  <h2>{s.login.title}</h2>
                  <p>{s.login.subtitle}</p>
                </div>
              </div>
              <h3 className="guide-subhead">{s.login.stepsTitle}</h3>
              <ol className="guide-steps">
                {s.login.steps.map((step, i) => (
                  <li key={step}>
                    <span className="guide-step-idx tabular-nums">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.login.note}</span>
              </p>
            </section>

            {/* 2. Personal Details */}
            <section className="guide-sec" id={s.personal.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.personal.num}</span>
                <div>
                  <h2>{s.personal.title}</h2>
                  <p>{s.personal.subtitle}</p>
                </div>
              </div>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {s.personal.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.personal.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-field">{row[0]}</td>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="guide-example">
                <h3>{s.personal.exampleTitle}</h3>
                <p>{s.personal.exampleIntro}</p>
                <ul>
                  {s.personal.exampleItems.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.personal.note}</span>
              </p>
            </section>

            {/* 3. Citizenship Details */}
            <section className="guide-sec" id={s.citizenship.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.citizenship.num}</span>
                <div>
                  <h2>{s.citizenship.title}</h2>
                  <p>{s.citizenship.subtitle}</p>
                </div>
              </div>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {s.citizenship.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.citizenship.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-field">{row[0]}</td>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="guide-tips">
                <h3>{s.citizenship.tipsTitle}</h3>
                <ul>
                  {s.citizenship.tips.map((tip) => (
                    <li key={tip}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 4. Contact & Address Details */}
            <section className="guide-sec" id={s.address.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.address.num}</span>
                <div>
                  <h2>{s.address.title}</h2>
                  <p>{s.address.subtitle}</p>
                </div>
              </div>
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {s.address.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.address.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-field">{row[0]}</td>
                        <td>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="guide-two-cards">
                {s.address.cards.map((c) => (
                  <div key={c.title} className="guide-mini-card">
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.address.note}</span>
              </p>
            </section>

            {/* 5. Family Details */}
            <section className="guide-sec" id={s.family.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.family.num}</span>
                <div>
                  <h2>{s.family.title}</h2>
                  <p>{s.family.subtitle}</p>
                </div>
              </div>

              <div className="guide-family-grid">
                {s.family.groups.map((grp) => (
                  <div key={grp.title} className="guide-mini-card">
                    <h3>{grp.title}</h3>
                    <ul className="guide-bullet-list">
                      {grp.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.family.note}</span>
              </p>
            </section>

            {/* 6. Appointment Details */}
            <section className="guide-sec" id={s.appointment.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.appointment.num}</span>
                <div>
                  <h2>{s.appointment.title}</h2>
                  <p>{s.appointment.subtitle}</p>
                </div>
              </div>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {s.appointment.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.appointment.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="col-field">{row[0]}</td>
                        <td>{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="guide-subhead">{s.appointment.stepsTitle}</h3>
              <ol className="guide-steps">
                {s.appointment.steps.map((step, i) => (
                  <li key={step}>
                    <span className="guide-step-idx tabular-nums">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.appointment.note}</span>
              </p>
            </section>

            {/* 7. Preview Checklist */}
            <section className="guide-sec" id={s.preview.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.preview.num}</span>
                <div>
                  <h2>{s.preview.title}</h2>
                  <p>{s.preview.subtitle}</p>
                </div>
              </div>

              <h3 className="guide-subhead">{s.preview.checklistTitle}</h3>
              <InteractiveChecklist
                items={s.preview.items}
                hint={s.preview.checklistHint}
                readyLabel={s.preview.readyLabel}
                resetLabel={s.preview.resetLabel}
              />

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.preview.note}</span>
              </p>
            </section>

            {/* 8. Submit */}
            <section className="guide-sec" id={s.submit.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.submit.num}</span>
                <div>
                  <h2>{s.submit.title}</h2>
                  <p>{s.submit.subtitle}</p>
                </div>
              </div>

              <h3 className="guide-subhead">{s.submit.listTitle}</h3>
              <ol className="guide-steps">
                {s.submit.items.map((item, i) => (
                  <li key={item}>
                    <span className="guide-step-idx tabular-nums">{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              <p className="guide-callout">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>{s.submit.note}</span>
              </p>
            </section>

            {/* 9. Biometrics */}
            <section className="guide-sec" id={s.biometrics.id}>
              <div className="guide-sec-head">
                <span className="guide-num tabular-nums">{s.biometrics.num}</span>
                <div>
                  <h2>{s.biometrics.title}</h2>
                  <p>{s.biometrics.subtitle}</p>
                </div>
              </div>

              <h3 className="guide-subhead">{s.biometrics.listTitle}</h3>
              <div className="guide-bio-grid">
                {s.biometrics.items.map((bio, i) => {
                  const Icon = bioIcons[i] || Camera;
                  return (
                    <div key={bio.title} className="guide-bio-card">
                      <span className="guide-bio-icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <h4>{bio.title}</h4>
                      <p>{bio.text}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      ) : (
        <NidOfflineForm lang={lang} docs={docs} />
      )}
    </div>
  );
}
