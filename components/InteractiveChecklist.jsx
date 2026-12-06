"use client";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";

export default function InteractiveChecklist({ items, readyLabel, resetLabel, hint }) {
  const [checked, setChecked] = useState(() => new Set());

  const toggle = (idx) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const reset = () => setChecked(new Set());
  const count = checked.size;
  const total = items.length;

  return (
    <div className="checklist-wrap">
      <div className="checklist-meta">
        <p className="checklist-hint">{hint}</p>
        <div className="checklist-status">
          <span className="tabular-nums">
            {count}/{total} {readyLabel}
          </span>
          {count > 0 && (
            <button type="button" className="checklist-reset" onClick={reset}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>{resetLabel}</span>
            </button>
          )}
        </div>
      </div>

      <ul className="checklist">
        {items.map((doc, idx) => {
          const isDone = checked.has(idx);
          return (
            <li key={doc} className={isDone ? "is-done" : ""}>
              <button
                type="button"
                className="checklist-btn"
                aria-pressed={isDone}
                onClick={() => toggle(idx)}
              >
                <span className="checklist-box" aria-hidden="true">
                  {isDone && <Check size={14} strokeWidth={3} />}
                </span>
                <span className="checklist-text">{doc}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
