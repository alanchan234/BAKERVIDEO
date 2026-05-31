import type { ChapterStepProps } from "../../registry/types";
import "./FpaVariance.css";

const CHALLENGES = [
  "Repetitive writing",
  "Inconsistent explanation quality",
  "Too many immaterial variances",
  "Month-end time pressure",
] as const;

const AI_CAPS = [
  { label: "Calculate", detail: "Actual vs budget, forecast & prior year" },
  { label: "Rank by materiality", detail: "Focus on what actually matters" },
  { label: "Identify drivers", detail: "Surface the likely causes" },
  { label: "Compare trends", detail: "Against historical patterns" },
  { label: "Draft commentary", detail: "First-level explanation ready" },
  { label: "Suggest questions", detail: "Follow-ups for business owners" },
] as const;

const BENEFITS = [
  "Faster month-end commentary",
  "More consistent explanation structure",
  "Better focus on material movements",
  "Less repetitive writing",
  "Improved communication with management",
] as const;

export default function FpaVariance({ step }: ChapterStepProps) {

  /* ── step 0: the problem ── */
  if (step === 0) {
    return (
      <div className="fv-scene">
        <div className="fv-intro">
          <p className="kicker fv-kicker">FP&amp;A Example 2 · Variance Explanation AI</p>
          <p className="fv-intro-head">
            From <em>calculating</em> variances<br />to <em>explaining</em> them.
          </p>
          <div className="fv-intro-split">
            <div className="fv-intro-have">
              <span className="fv-intro-tag fv-intro-tag--done">The numbers</span>
              <span className="fv-intro-state">Already there</span>
            </div>
            <div className="fv-intro-divider" />
            <div className="fv-intro-need">
              <span className="fv-intro-tag fv-intro-tag--cost">The explanation</span>
              <span className="fv-intro-state fv-intro-state--cost">Takes the time</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: common challenges ── */
  if (step === 1) {
    return (
      <div className="fv-scene">
        <div className="fv-challenges-wrap">
          <p className="kicker fv-kicker">Common challenges</p>
          <div className="fv-challenges">
            {CHALLENGES.map((c, i) => (
              <div
                key={c}
                className="fv-challenge"
                style={{ animationDelay: `${i * 110}ms` }}
              >
                <span className="fv-challenge-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="fv-challenge-label">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: AI capabilities ── */
  if (step === 2) {
    return (
      <div className="fv-scene">
        <div className="fv-caps-wrap">
          <p className="kicker fv-kicker">What a variance explanation AI can do</p>
          <div className="fv-caps-grid">
            {AI_CAPS.map(({ label, detail }, i) => (
              <div
                key={label}
                className="card fv-cap-card"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="fv-cap-label">{label}</span>
                <span className="fv-cap-detail">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: example AI output ── */
  if (step === 3) {
    return (
      <div className="fv-scene">
        <div className="fv-output-wrap">
          <p className="kicker fv-kicker">Example AI-generated commentary</p>
          <div className="card fv-output-card">
            <div className="fv-output-metric">
              <span className="fv-output-name">HK Gross Margin</span>
              <div className="fv-output-delta">
                <span className="fv-output-arrow">▼</span>
                <span className="fv-output-num">3.2</span>
                <span className="fv-output-unit">pp</span>
              </div>
              <span className="fv-output-vs">vs forecast</span>
            </div>
            <div className="rule fv-output-rule" />
            <div className="fv-output-drivers">
              <span className="fv-drivers-label">Main drivers</span>
              <div className="fv-driver-list">
                <div className="fv-driver">Lower service revenue mix</div>
                <div className="fv-driver">Higher discounting</div>
                <div className="fv-driver">Increased logistics cost</div>
              </div>
            </div>
            <div className="fv-output-largest">
              <span className="fv-largest-label">Largest impact</span>
              <span className="fv-largest-val">Enterprise customer segment</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: first draft → human validation ── */
  if (step === 4) {
    return (
      <div className="fv-scene">
        <div className="fv-split-wrap">
          <p className="kicker fv-kicker">A first draft — not the final word</p>
          <div className="fv-split">
            <div className="fv-split-col fv-split-col--ai">
              <span className="fv-split-role">AI</span>
              <div className="rule fv-split-rule" />
              <p className="fv-split-task">Handles the structural work</p>
              <span className="fv-split-sub">Calculation, ranking, first-draft commentary</span>
            </div>
            <div className="fv-split-arrow">→</div>
            <div className="fv-split-col fv-split-col--human">
              <span className="fv-split-role fv-split-role--human">Analyst</span>
              <div className="rule-accent fv-split-rule" />
              <p className="fv-split-task">Handles the judgment call</p>
              <span className="fv-split-sub">Validates against source data &amp; business context</span>
            </div>
          </div>
          <p className="fv-split-foot">
            Before it goes into management reporting.
          </p>
        </div>
      </div>
    );
  }

  /* ── step 5: benefits ── */
  return (
    <div className="fv-scene">
      <div className="fv-benefits-wrap">
        <p className="kicker fv-kicker">Practical benefits</p>
        <div className="fv-benefits">
          {BENEFITS.map((b, i) => (
            <div
              key={b}
              className="fv-benefit-row"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="fv-benefit-mark" style={{ animationDelay: `${i * 100 + 150}ms` }}>+</div>
              <span className="fv-benefit-text">{b}</span>
            </div>
          ))}
        </div>
        <p className="fv-benefits-foot">
          Recovered time goes to <em>analysis</em> — not formatting commentary.
        </p>
      </div>
    </div>
  );
}
