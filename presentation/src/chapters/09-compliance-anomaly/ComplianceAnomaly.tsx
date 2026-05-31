import type { ChapterStepProps } from "../../registry/types";
import "./ComplianceAnomaly.css";

const RISKS = [
  "Duplicate invoices",
  "Unusual journal entries",
  "Weekend / late-night postings",
  "Round-dollar payments",
  "Split purchases below threshold",
  "Sudden payment spikes",
  "Vendor bank account changes",
  "Postings by unexpected users",
  "High-risk cost centre moves",
] as const;

const BENEFITS = [
  "Earlier identification of unusual transactions",
  "More targeted compliance review",
  "Reduced manual sampling effort",
  "Better fraud & error detection",
  "Stronger audit readiness",
] as const;

export default function ComplianceAnomaly({ step }: ChapterStepProps) {

  /* ── step 0: fixed rules vs AI framing ── */
  if (step === 0) {
    return (
      <div className="an-scene">
        <div className="an-intro">
          <p className="kicker an-kicker">Compliance Example 1 · AI Anomaly Detection</p>
          <div className="an-intro-split">
            <div className="an-intro-rules">
              <span className="an-intro-tag">Fixed rules</span>
              <span className="an-intro-text">Catch what you've <em>already defined.</em></span>
            </div>
            <div className="an-intro-ai">
              <span className="an-intro-tag an-intro-tag--accent">AI anomaly detection</span>
              <span className="an-intro-text an-intro-text--accent">
                Catches what you <em>haven't defined yet.</em>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 9 risk types fixed rules miss ── */
  if (step === 1) {
    return (
      <div className="an-scene">
        <div className="an-risks-wrap">
          <p className="kicker an-kicker">Risks that fixed rules often miss</p>
          <div className="an-risks-grid">
            {RISKS.map((r, i) => (
              <div
                key={r}
                className="an-risk-chip"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="an-risk-dot" />
                <span className="an-risk-text">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: the combination problem ── */
  if (step === 2) {
    return (
      <div className="an-scene">
        <div className="an-combo-wrap">
          <p className="kicker an-kicker">It's the combination that matters</p>
          <div className="an-combo">
            <div className="an-combo-single">
              <span className="an-combo-amount">HKD 50,000</span>
              <span className="an-combo-verdict an-combo-verdict--ok">round-dollar · might be fine</span>
            </div>
            <div className="an-combo-plus">but add</div>
            <div className="an-combo-factors">
              <span className="an-combo-factor" style={{ animationDelay: "200ms" }}>No history of that cost centre</span>
              <span className="an-combo-factor" style={{ animationDelay: "350ms" }}>Posted at 11pm</span>
              <span className="an-combo-factor" style={{ animationDelay: "500ms" }}>Last day of the month</span>
            </div>
            <div className="an-combo-result">
              <span className="an-combo-arrow">→</span>
              <span className="an-combo-flag">Worth a look</span>
            </div>
          </div>
          <p className="an-combo-foot">
            AI can spot that combination. Fixed rules usually <em>can't.</em>
          </p>
        </div>
      </div>
    );
  }

  /* ── step 3: how AI detection works ── */
  if (step === 3) {
    return (
      <div className="an-scene">
        <div className="an-how-wrap">
          <div className="an-how-flow">
            <div className="an-how-node">
              <span className="an-how-label">Each transaction</span>
            </div>
            <div className="an-how-arrow">→</div>
            <div className="an-how-node an-how-node--accent">
              <span className="an-how-label an-how-label--accent">Compared against<br />historical patterns</span>
            </div>
            <div className="an-how-arrow">→</div>
            <div className="an-how-node an-how-node--flag">
              <span className="an-how-label an-how-label--flag">Flagged if<br />unusual</span>
            </div>
          </div>
          <p className="an-how-foot">
            Even if <em>no written rule</em> has been broken.
          </p>
        </div>
      </div>
    );
  }

  /* ── step 4: example flagged transaction ── */
  if (step === 4) {
    return (
      <div className="an-scene">
        <div className="an-example-wrap">
          <p className="kicker an-kicker">Example AI flag</p>
          <div className="card an-flag-card">
            <div className="an-flag-head">
              <span className="an-flag-badge">High Risk · Review recommended</span>
              <span className="an-flag-type">Manual journal · Month-end</span>
            </div>
            <div className="an-flag-amount">
              <span className="an-flag-num">HKD 980,000</span>
            </div>
            <div className="rule an-flag-rule" />
            <div className="an-flag-reasons">
              <div className="an-flag-reason">
                <span className="an-reason-label">Cost centre norm</span>
                <span className="an-reason-val">Usually below HKD 100,000 / month</span>
              </div>
              <div className="an-flag-reason">
                <span className="an-reason-label">Approval threshold</span>
                <span className="an-reason-val">Close to HKD 1,000,000 limit</span>
              </div>
            </div>
          </div>
          <p className="an-example-foot">
            The system flags it. <strong>Finance &amp; internal audit investigate and conclude.</strong>
          </p>
        </div>
      </div>
    );
  }

  /* ── step 5: benefits ── */
  return (
    <div className="an-scene">
      <div className="an-benefits-wrap">
        <p className="kicker an-kicker">Practical benefits</p>
        <div className="an-benefits">
          {BENEFITS.map((b, i) => (
            <div key={b} className="an-benefit" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="an-benefit-bar" style={{ animationDelay: `${i * 100 + 150}ms` }} />
              <span className="an-benefit-text">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
