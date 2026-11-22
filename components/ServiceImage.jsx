"use client";
import { useState } from "react";

export default function ServiceImage({ src, alt, emoji }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div className="img-fallback" role="img" aria-label={alt}>
        <span>{emoji}</span>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
