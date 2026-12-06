"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";

export default function ContactForm({ c }) {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`NagarikPortal — ${name || "message"}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name || ""} (${mail})`);
    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="panel form" onSubmit={submit}>
      <h2>{c.formTitle}</h2>
      <label>
        {c.name}
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
      </label>
      <label>
        {c.mail}
        <input type="email" required value={mail} onChange={(e) => setMail(e.target.value)} />
      </label>
      <label>
        {c.message}
        <textarea required rows={5} maxLength={5000} value={msg} onChange={(e) => setMsg(e.target.value)} />
      </label>
      <button type="submit" className="btn btn-accent">
        <Send size={16} aria-hidden="true" />
        <span>{c.send}</span>
      </button>
      <p className="form-note" role={sent ? "status" : undefined}>
        {sent ? c.sentNotice || c.note : c.note}
      </p>
    </form>
  );
}
