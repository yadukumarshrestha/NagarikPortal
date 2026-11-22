"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { dict } from "@/lib/i18n";
import { lp } from "@/lib/site";

export default function Header({ lang }) {
  const t = dict[lang] ?? dict.en;
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  // उही पृष्ठको अर्को भाषाको link
  const switchHref =
    lang === "np" ? pathname.replace(/^\/np/, "") || "/" : pathname === "/" ? "/np" : `/np${pathname}`;

  const close = () => setOpen(false);
  const links = [
    { href: lp(lang, "/"), label: t.nav.home },
    { href: lp(lang, "/", "services"), label: t.nav.services },
    { href: lp(lang, "/", "how"), label: t.nav.how },
    { href: lp(lang, "/", "faq"), label: t.nav.faq },
    { href: lp(lang, "/contact"), label: t.nav.contact },
  ];

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href={lp(lang, "/")} aria-label="Sajilo Sathi" onClick={close}>
          <Logo />
        </Link>
        <nav className={`nav ${open ? "nav-open" : ""}`} aria-label={lang === "np" ? "मुख्य मेनु" : "Main menu"}>
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="nav-link" onClick={close}>
              {l.label}
            </Link>
          ))}
          <Link href={switchHref} className="lang-switch" hrefLang={lang === "np" ? "en" : "ne"} aria-label={t.switchAria} onClick={close}>
            {t.switchLabel}
          </Link>
          <Link href={lp(lang, "/", "search")} className="btn btn-primary nav-cta" onClick={close}>
            {t.cta}
          </Link>
        </nav>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
