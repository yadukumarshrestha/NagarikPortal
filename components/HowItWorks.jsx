const steps = [
  { t: "सेवा खोज्नुहोस्", d: "आफूलाई चाहिएको सरकारी सेवा खोजेर वा कार्डबाट छान्नुहोस्।" },
  { t: "कागजात तयार गर्नुहोस्", d: "कुन-कुन कागजात चाहिन्छ भन्ने सूची हेरेर पहिल्यै तयार गर्नुहोस्।" },
  { t: "अनलाइन फारम भर्नुहोस्", d: "सम्बन्धित कार्यालयको आधिकारिक पोर्टलमा सिधै पुग्नुहोस्।" },
];

export default function HowItWorks() {
  return (
    <section className="section how" id="how">
      <div className="container">
        <h2 className="section-title">तीन सजिलो चरणमा काम सुरु</h2>
        <p className="section-sub">कार्यालय धाउनुअघि नै के चाहिन्छ भन्ने थाहा पाउनुहोस्।</p>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.t} className="step">
              <span className="step-no">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
