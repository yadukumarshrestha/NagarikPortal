export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? "logo-light" : ""}`}>
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="13" fill="#0E2A47" />
        <path d="M10 22 24 11l14 11" fill="none" stroke="#F4B63F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 29 24 21l10 8" fill="none" stroke="#F4B63F" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m18 37 4.5 4.5L31 33" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="10" r="3.2" fill="#C8283C" />
      </svg>
      <span className="logo-name">Sajilo Sathi</span>
    </span>
  );
}
