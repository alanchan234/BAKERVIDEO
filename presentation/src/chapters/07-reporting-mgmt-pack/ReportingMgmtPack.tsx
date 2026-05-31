import type { ChapterStepProps } from "../../registry/types";
import "./ReportingMgmtPack.css";

const PAINS = [
  "Manual copy-paste from Excel",
  "Commentary out of date",
  "Hours formatting, not analysing",
] as const;

const AI_OUTPUTS = [
  "Refresh data from ERP & planning",
  "Update charts & tables",
  "Draft executive summary",
  "Generate variance commentary",
  "Highlight risks & opportunities",
  "Prepare CFO talking points",
] as const;

const BENEFITS = [
  "Faster management pack preparation",
  "Better consistency: numbers & narrative",
  "Reduced manual slide production",
  "Stronger focus on insight",
] as const;

export default function ReportingMgmtPack({ step }: ChapterStepProps) {

  /* ── step 0: the rebuild-from-scratch problem ── */
  if (step === 0) {
    return (
      <div className="mp-scene">
        <div className="mp-intro">
          <p className="kicker mp-kicker">Reporting Example 1 · AI-Generated Management Pack</p>
          <p className="mp-intro-head">
            Rebuilt almost from<br /><em>scratch</em>, every month.
          </p>
          <div className="mp-pains">
            {PAINS.map((p, i) => (
              <div key={p} className="mp-pain" style={{ animationDelay: `${i * 130}ms` }}>
                <span className="mp-pain-x">✕</span>
                <span className="mp-pain-text">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: what the AI pack generates ── */
  if (step === 1) {
    return (
      <div className="mp-scene">
        <div className="mp-outputs-wrap">
          <p className="kicker mp-kicker">An AI-generated management pack can</p>
          <div className="mp-outputs-grid">
            {AI_OUTPUTS.map((o, i) => (
              <div
                key={o}
                className="card mp-output-card"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="mp-output-check">✓</span>
                <span className="mp-output-text">{o}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: example executive summary ── */
  if (step === 2) {
    return (
      <div className="mp-scene">
        <div className="mp-summary-wrap">
          <p className="kicker mp-kicker">Example AI-generated executive summary</p>
          <div className="card mp-summary-card">
            <div className="mp-summary-bar">
              <span className="mp-summary-title">Executive Summary</span>
              <span className="mp-summary-meta">Auto-generated · Month-end</span>
            </div>
            <div className="mp-summary-headline">
              <span className="mp-headline-label">Revenue</span>
              <span className="mp-headline-delta">4.5%</span>
              <span className="mp-headline-vs">below forecast</span>
            </div>
            <div className="mp-summary-body">
              <p className="mp-summary-line">
                Mainly due to <strong>delayed customer orders in Hong Kong.</strong>
              </p>
              <p className="mp-summary-line mp-summary-line--mute">
                Operating expenses within budget — but travel and contractor
                costs showed early signs of pressure.
              </p>
            </div>
            <div className="mp-summary-action">
              <span className="mp-action-label">Recommended action</span>
              <span className="mp-action-text">
                Review Q3 pipeline conversion &amp; discretionary spending controls
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: the shift from formatting to analysis ── */
  if (step === 3) {
    return (
      <div className="mp-scene">
        <div className="mp-shift-wrap">
          <p className="kicker mp-kicker">The shift</p>
          <div className="mp-shift">
            <div className="mp-shift-from">
              <span className="mp-shift-tag">From</span>
              <span className="mp-shift-word">Formatting</span>
              <span className="mp-shift-sub">Rebuilding slides every cycle</span>
            </div>
            <div className="mp-shift-arrow">→</div>
            <div className="mp-shift-to">
              <span className="mp-shift-tag mp-shift-tag--accent">To</span>
              <span className="mp-shift-word mp-shift-word--accent">Analysis</span>
              <span className="mp-shift-sub">Review &amp; refine the AI narrative</span>
            </div>
          </div>
          <p className="mp-shift-foot">
            More time on the questions that matter to management.
          </p>
        </div>
      </div>
    );
  }

  /* ── step 4: benefits ── */
  return (
    <div className="mp-scene">
      <div className="mp-benefits-wrap">
        <p className="kicker mp-kicker">Practical benefits</p>
        <div className="mp-benefits">
          {BENEFITS.map((b, i) => (
            <div key={b} className="mp-benefit" style={{ animationDelay: `${i * 110}ms` }}>
              <div className="mp-benefit-bar" style={{ animationDelay: `${i * 110 + 150}ms` }} />
              <span className="mp-benefit-text">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
