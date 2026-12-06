export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? "logo-light" : ""}`}>
      <svg className="logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect width="48" height="48" rx="12" fill={light ? "#16355e" : "#0b1f3a"} />
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="10.5"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <path
          d="M12 34V21a12 12 0 0 1 24 0v13"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 31V21l11 10V21"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 38.5h26"
          fill="none"
          stroke="#c8283c"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="logo-name">
        Nagarik<span className="logo-accent">Portal</span>
      </span>
    </span>
  );
}
