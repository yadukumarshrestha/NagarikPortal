import { pages } from "@/lib/i18n";
import { site } from "@/lib/site";
import ContactForm from "@/components/ContactForm";
import AdSlot from "@/components/AdSlot";

export default function StaticView({ lang, slug }) {
  const p = pages[lang][slug];

  if (slug === "contact") {
    return (
      <div className="detail">
        <div className="container">
          <h1 className="page-title">{p.title}</h1>
          <p className="detail-lead">{p.lead}</p>
          <div className="contact-grid">
            <div className="panel">
              <dl className="contact-list">
                <dt>{p.email}</dt>
                <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                <dt>{p.whatsapp}</dt>
                <dd><a href={site.whatsappLink} target="_blank" rel="noopener noreferrer">{site.whatsapp}</a></dd>
                <dt>{p.location}</dt>
                <dd>{site.location[lang]}</dd>
                <dt>{p.online}</dt>
                <dd className="contact-social">
                  {site.social.map((s) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer me">{s.label}</a>
                  ))}
                </dd>
              </dl>
            </div>
            <ContactForm c={p} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="detail">
      <div className="container prose">
        <h1 className="page-title">{p.title}</h1>
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((x) => (<p key={x}>{x}</p>))}
          </section>
        ))}
      </div>
      <AdSlot lang={lang} />
    </div>
  );
}
