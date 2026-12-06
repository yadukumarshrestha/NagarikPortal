export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? "logo-light" : ""}`}>
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="13" fill={light ? "#173b63" : "#0b1f3a"} />
        <path d="M10 22 24 11l14 11" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 29 24 21l10 8" fill="none" stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m18 37 4.5 4.5L31 33" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="10" r="3.2" fill="#c8283c" />
      </svg>
      <span className="logo-name">Sajilo Sathi</span>
    </span>
  );
}
