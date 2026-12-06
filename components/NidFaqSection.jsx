export default function NidFaqSection({ title, items = [], className = "" }) {
  if (!items || items.length === 0) return null;

  return (
    <section className={`nid-faq-sec ${className}`.trim()} aria-label={title}>
      <h2 className="nid-faq-sec-title">{title}</h2>
      <div className="faq">
        {items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
