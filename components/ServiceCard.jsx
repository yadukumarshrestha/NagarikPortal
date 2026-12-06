import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceImage from "./ServiceImage";
import { dict } from "@/lib/i18n";
import { lp } from "@/lib/site";

export default function ServiceCard({ service, lang }) {
  const t = dict[lang] ?? dict.en;
  const detailHref = lp(lang, `/services/${service.slug}`);

  return (
    <Link href={detailHref} className="card" aria-label={service.name}>
      <div className={`card-media ${service.imageFit === "contain" ? "card-media-emblem" : ""}`}>
        <ServiceImage
          src={service.image}
          alt={`${service.name} — ${service.altName}`}
          emoji={service.emoji}
          fit={service.imageFit}
        />
      </div>

      <div className="card-body">
        <p className="card-office">{service.office}</p>
        <h3 className="card-title">{service.name}</h3>
        <p className="card-desc">{service.short}</p>
      </div>

      <div className="card-footer">
        <div className="card-meta tabular-nums">
          {service.slug === "national-id" ? (
            <>
              <span>{lang === "np" ? "७ गाइड" : "7 guides"}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === "np" ? "४ A4 फाराम" : "4 A4 forms"}</span>
            </>
          ) : (
            <>
              <span>{service.documents.length} {t.services.docsLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{service.steps.length} {t.services.stepsLabel}</span>
            </>
          )}
        </div>
        <span className="card-more">
          <span>{t.services.cardCta}</span>
          <span className="card-arrow" aria-hidden="true">
            <ArrowRight size={15} />
          </span>
        </span>
      </div>
    </Link>
  );
}
