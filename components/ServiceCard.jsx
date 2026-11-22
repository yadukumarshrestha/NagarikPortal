import Link from "next/link";
import ServiceImage from "./ServiceImage";
import { lp } from "@/lib/site";

// पर्दा कार्ड क्लिक गर्न सकिन्छ; विवरणले सेवाको बारेमा जानकारी दिन्छ।
export default function ServiceCard({ service, lang }) {
  const detailHref = lp(lang, `/services/${service.slug}`);
  const moreLabel = lang === "np" ? "जानकारी लिनुहोस् →" : "Get info →";
  const accent = "var(--crimson)";

  return (
    <Link
      href={detailHref}
      className="card"
      aria-label={service.name}
      style={{ borderTop: `4px solid ${accent}` }}
    >
      <div className="card-media">
        <ServiceImage src={service.image} alt={`${service.name} — ${service.altName}`} emoji={service.emoji} />
      </div>
      <div className="card-body">
        <h3 className="card-title">{service.name}</h3>
        <p className="card-desc">{service.short}</p>
        <span className="card-more" style={{ color: accent }}>
          {moreLabel}
        </span>
      </div>
    </Link>
  );
}
