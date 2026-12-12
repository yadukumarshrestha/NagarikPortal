"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { dict } from "@/lib/i18n";
import { lp } from "@/lib/site";

export default function Header({ lang }) {
  const t = dict[lang] ?? dict.en;
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  const switchHref =
    lang === "np" ? pathname.replace(/^\/np/, "") || "/" : pathname === "/" ? "/np" : `/np${pathname}`;

  const cleanPath = lang === "np" ? pathname.replace(/^\/np/, "") || "/" : pathname;
  const close = () => setOpen(false);
  const links = [
    { href: lp(lang, "/"), label: t.nav.home, active: cleanPath === "/" },
    { href: lp(lang, "/", "services"), label: t.nav.services, active: cleanPath.startsWith("/services") },
    { href: lp(lang, "/forms"), label: t.nav.forms, active: cleanPath.startsWith("/forms") },
    { href: lp(lang, "/", "faq"), label: t.nav.faq, active: false },
    { href: lp(lang, "/contact"), label: t.nav.contact, active: cleanPath === "/contact" },
  ];

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href={lp(lang, "/")} aria-label="NagarikPortal" className="header-brand" onClick={close}>
          <Logo />
        </Link>

        <nav className={`nav ${open ? "nav-open" : ""}`} aria-label={lang === "np" ? "मुख्य मेनु" : "Main menu"}>
          <div className="nav-links">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className={`nav-link ${l.active ? "is-active" : ""}`}
                aria-current={l.active ? "page" : undefined}
                onClick={close}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <Link
              href={switchHref}
              className="lang-switch"
              hrefLang={lang === "np" ? "en" : "ne"}
              aria-label={t.switchAria}
              onClick={close}
            >
              {t.switchLabel}
            </Link>
            <Link href={lp(lang, "/", "search")} className="btn btn-primary nav-cta" onClick={close}>
              {t.cta}
            </Link>
          </div>
        </nav>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
