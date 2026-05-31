import type { ChapterStepProps } from "../../registry/types";
import "./FpaForecasting.css";

const PAINS = [
  { label: "Late submissions", sub: "Departments miss deadlines" },
  { label: "Inconsistent assumptions", sub: "No standard across teams" },
  { label: "Version control chaos", sub: "Multiple conflicting files" },
  { label: "No time to challenge", sub: "Build consumed all the time" },
] as const;

const SOURCES = [
  "Actuals from ERP",
  "Budget & prior forecast",
  "Sales pipeline data",
  "Headcount plans",
  "Cost centre trends",
  "FX assumptions",
  "BU commentary",
  "Historical seasonality",
] as const;

const BENEFITS = [
  "Faster forecast preparation",
  "Earlier detection of cost pressure",
  "Stronger ability to challenge assumptions",
  "More time for scenario planning",
  "Less dependency on manual Excel",
] as const;

export default function FpaForecasting({ step }: ChapterStepProps) {

  /* ── step 0: the FP&A forecasting problem ── */
  if (step === 0) {
    return (
      <div className="ff-scene">
        <div className="ff-pain-wrap">
          <p className="kicker ff-kicker">FP&amp;A Example 1 · AI-Assisted Forecasting</p>
          <p className="ff-pain-head">
            One of finance's most<br />manual-intensive processes.
          </p>
          <div className="ff-pain-grid">
            {PAINS.map(({ label, sub }, i) => (
              <div
                key={label}
                className="card ff-pain-card"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="ff-pain-dot" />
                <span className="ff-pain-label">{label}</span>
                <span className="ff-pain-sub">{sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: AI input sources ── */
  if (step === 1) {
    return (
      <div className="ff-scene">
        <div className="ff-inputs-wrap">
          <p className="kicker ff-kicker">AI pulls from every relevant source</p>
          <div className="ff-inputs-layout">
            <div className="ff-sources">
              {SOURCES.map((src, i) => (
                <div
                  key={src}
                  className="ff-source-row"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <div className="ff-source-dot" />
                  <span className="ff-source-label">{src}</span>
                  <div className="ff-source-line" />
                </div>
              ))}
            </div>
            <div className="ff-funnel">
              <div className="ff-funnel-node">
                <span className="ff-funnel-label">AI</span>
              </div>
              <div className="ff-funnel-arrow">→</div>
              <div className="ff-funnel-output">
                <span className="ff-output-label">Surfaces where the forecast looks off</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: AI example output ── */
  if (step === 2) {
    return (
      <div className="ff-scene">
        <div className="ff-signal-wrap">
          <p className="kicker ff-kicker">Example AI forecast signal</p>
          <div className="ff-signal-layout">
            <div className="card ff-signal-card">
              <div className="ff-signal-header">
                <span className="ff-signal-tag">AI Forecast Signal</span>
                <span className="ff-signal-period">Q2 · Last 3 months actual</span>
              </div>
              <div className="ff-signal-metric">
                <span className="ff-signal-item">Labour Cost</span>
                <span className="ff-signal-delta">+8%</span>
                <span className="ff-signal-vs">vs budget</span>
              </div>
              <div className="rule ff-signal-rule" />
              <div className="ff-signal-drivers">
                <span className="ff-drivers-label">Main drivers</span>
                <div className="ff-driver-chips">
                  <span className="ff-driver-chip">Overtime</span>
                  <span className="ff-driver-chip">New headcount</span>
                  <span className="ff-driver-chip">Contractor cost ↑</span>
                </div>
              </div>
            </div>
            <p className="ff-signal-note">
              That's a signal the AI surfaces —<br />
              <em>not a decision it makes.</em>
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: human review flow ── */
  if (step === 3) {
    return (
      <div className="ff-scene">
        <div className="ff-flow-wrap">
          <p className="kicker ff-kicker">The judgment call stays with people</p>
          <div className="ff-flow">
            {[
              { num: "01", title: "AI surfaces signal", sub: "Flags where forecast looks off vs trends" },
              { num: "02", title: "Finance partner reviews", sub: "Challenges assumptions with business owners" },
              { num: "03", title: "Decision made", sub: "Validated forecast with full business context" },
            ].map(({ num, title, sub }, i) => (
              <div key={num} className="ff-flow-step" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="ff-flow-num">{num}</div>
                <div className="ff-flow-body">
                  <span className="ff-flow-title">{title}</span>
                  <span className="ff-flow-sub">{sub}</span>
                </div>
                {i < 2 && <div className="ff-flow-arrow">→</div>}
              </div>
            ))}
          </div>
          <div className="ff-flow-footer">
            <div className="rule-accent ff-footer-accent" />
            <p className="ff-footer-text">
              AI gets you to the question faster. The judgment call stays with people.
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: practical benefits ── */
  return (
    <div className="ff-scene">
      <div className="ff-benefits-wrap">
        <p className="kicker ff-kicker">Practical benefits</p>
        <div className="ff-benefits">
          {BENEFITS.map((b, i) => (
            <div
              key={b}
              className="ff-benefit-row"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="ff-benefit-bar" style={{ animationDelay: `${i * 100 + 200}ms` }} />
              <span className="ff-benefit-text">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
