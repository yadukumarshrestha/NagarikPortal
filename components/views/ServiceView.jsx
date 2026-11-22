import Link from "next/link";
import ServiceImage from "@/components/ServiceImage";
import AdSlot from "@/components/AdSlot";
import JsonLd from "@/components/JsonLd";
import { dict } from "@/lib/i18n";
import { site, lp } from "@/lib/site";

export default function ServiceView({ lang, s }) {
  const t = dict[lang];
  const url = site.url + lp(lang, `/services/${s.slug}`);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.nav.home, item: site.url + lp(lang, "/") },
          { "@type": "ListItem", position: 2, name: s.name, item: url },
        ],
      },
      {
        "@type": "HowTo",
        name: `${s.name} — ${t.detail.steps}`,
        description: s.short,
        inLanguage: t.htmlLang,
        supply: s.documents.map((d) => ({ "@type": "HowToSupply", name: d })),
        step: s.steps.map((st, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: st.title,
          text: st.text,
          url: `${url}#step-${i + 1}`,
        })),
      },
    ],
  };

  return (
    <div className="detail">
      <JsonLd data={schema} />
      <div className="container">
        <Link href={lp(lang, "/", "services")} className="back">{t.detail.back}</Link>

        <div className="detail-head">
          <div className="detail-media">
            <ServiceImage src={s.image} alt={`${s.name} — ${s.altName}`} emoji={s.emoji} />
          </div>
          <div>
            <h1>{s.name}</h1>
            <p className="card-en">{t.detail.issuedBy}: {s.office}</p>
            <p className="detail-lead">{s.short}</p>
            <div className="detail-actions">
              <a href={s.formUrl} target="_blank" rel="noopener noreferrer" className="btn btn-accent">{t.detail.form}</a>
              <a href={s.site} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{t.detail.official}</a>
            </div>
          </div>
        </div>

        <div className="detail-cols">
          <section className="panel">
            <h2>{t.detail.docs}</h2>
            <ul className="checklist">
              {s.documents.map((d) => (<li key={d}>{d}</li>))}
            </ul>
          </section>

          <section className="panel">
            <h2>{t.detail.steps}</h2>
            <ol className="timeline">
              {s.steps.map((st, i) => (
                <li key={st.title} id={`step-${i + 1}`}>
                  <span className="step-no">{i + 1}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <AdSlot lang={lang} />

      <div className="container">
        <p className="notice">{t.detail.notice}</p>
      </div>
    </div>
  );
}
