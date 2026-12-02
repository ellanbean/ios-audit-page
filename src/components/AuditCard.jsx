import { useEffect, useState } from "react";
import { AUDIT_ROWS } from "../data/audit.js";
import AuditRow from "./AuditRow.jsx";

export default function AuditCard({ ctaRef, onContact }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setProgress(100));
    return () => cancelAnimationFrame(raf);
  }, []);

  const failedCount = AUDIT_ROWS.filter((row) => row.status === "bad").length;

  return (
    <section className="as-card" aria-labelledby="audit-title">
      <div className="as-card__head">
        <div>
          <h3 className="as-card__title" id="audit-title">
            iPhone Environment &amp; Threat Audit
          </h3>
          <p className="as-card__meta">
            Analyzing browser safety flags, background calendar subscriptions,
            and profile states
          </p>
        </div>
        <span className="as-badge">Critical Risk</span>
      </div>

      <div className="as-meter">
        <div className="as-meter__row">
          <span className="as-meter__label">
            Audit failed: {failedCount} threat vector
            {failedCount === 1 ? "" : "s"} require remediation
          </span>
          <span className="as-meter__pct">{progress}%</span>
        </div>
        <div
          className="as-meter__track"
          role="progressbar"
          aria-label="Audit completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <span className="as-meter__fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <ul className="as-grid">
        {AUDIT_ROWS.map((row) => (
          <AuditRow key={row.id} {...row} />
        ))}
      </ul>

      <div className="as-urgent">
        <div className="as-urgent__copy">
          <p className="as-urgent__title">
            <span className="as-dot as-dot--bad" aria-hidden="true" />
            Urgent: Prevent Unauthorized Profile Execution
          </p>
          <p className="as-urgent__sub">
            Talk to a support representative before your device gets locked
            permanently.
          </p>
        </div>
        <button ref={ctaRef} className="as-cta" type="button" onClick={onContact}>
          Contact Apple
          <svg viewBox="0 0 6 10" width="6" height="10" aria-hidden="true">
            <path
              d="M1 1l4 4-4 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}