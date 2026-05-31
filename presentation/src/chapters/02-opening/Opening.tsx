import type { ChapterStepProps } from "../../registry/types";
import "./Opening.css";

const TASKS = [
  "Download data",
  "Clean files",
  "Check formulas",
  "Chase submissions",
  "Reconcile balances",
  "Prepare reports",
  "Explain variances",
  "Answer audit queries",
] as const;

const PRESSURES = [
  "Faster close",
  "Real-time reporting",
  "Stronger compliance",
  "Better insight",
] as const;

export default function Opening({ step }: ChapterStepProps) {

  /* ── step 0: hook ── */
  if (step === 0) {
    return (
      <div className="op-scene">
        <div className="op-hook">
          <svg className="op-cycle" viewBox="0 0 160 160" fill="none" aria-hidden="true">
            <circle className="op-cycle-track" cx="80" cy="80" r="66" />
            <circle className="op-cycle-draw" cx="80" cy="80" r="66" />
            <path className="op-cycle-arrow" d="M80 14 L88 26 L72 26 Z" />
          </svg>
          <p className="op-hook-line1">Every month-end,</p>
          <p className="op-hook-line2">the same pattern repeats.</p>
        </div>
      </div>
    );
  }

  /* ── step 1: task loop ── */
  if (step === 1) {
    const row1 = TASKS.slice(0, 4);
    const row2 = [...TASKS.slice(4)].reverse();
    return (
      <div className="op-scene">
        <div className="op-tasks-wrap">
          <p className="kicker op-tasks-kicker">The monthly finance loop</p>
          <div className="op-loop">
            <div className="op-loop-row op-loop-row--fwd">
              {row1.map((t, i) => (
                <div key={t} className="op-task" style={{ animationDelay: `${i * 90}ms` }}>
                  {t}
                </div>
              ))}
              <span className="op-corner op-corner--right">↓</span>
            </div>
            <div className="op-loop-row op-loop-row--bwd">
              <span className="op-corner op-corner--left">↑</span>
              {row2.map((t, i) => (
                <div key={t} className="op-task" style={{ animationDelay: `${(i + 4) * 90}ms` }}>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <p className="op-loop-caption">Repeat next month.</p>
        </div>
      </div>
    );
  }

  /* ── step 2: reframe ── */
  if (step === 2) {
    return (
      <div className="op-scene">
        <div className="op-reframe">
          <div className="op-reframe-left">
            <p className="op-reframe-q">
              The real question is not whether finance teams work hard.
            </p>
            <p className="op-reframe-a">
              It's whether they spend enough time on the <em>right</em> things.
            </p>
          </div>
          <div className="op-reframe-right">
            <p className="kicker op-bar-label">Where the time goes</p>
            <div className="op-bars">
              <div className="op-bar-row">
                <span className="op-bar-name">Manual preparation</span>
                <div className="op-bar-track">
                  <div className="op-bar-fill op-bar-fill--warn" style={{ "--pct": "72%" } as React.CSSProperties} />
                </div>
                <span className="op-bar-pct">72%</span>
              </div>
              <div className="op-bar-row">
                <span className="op-bar-name">Analysis &amp; insight</span>
                <div className="op-bar-track">
                  <div className="op-bar-fill op-bar-fill--pos" style={{ "--pct": "28%" } as React.CSSProperties} />
                </div>
                <span className="op-bar-pct">28%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: pressure + solution ── */
  return (
    <div className="op-scene">
      <div className="op-pressure">
        <p className="kicker op-pressure-kicker">Finance teams under pressure</p>
        <div className="op-pressure-grid">
          {PRESSURES.map((p, i) => (
            <div key={p} className="card op-pressure-card" style={{ animationDelay: `${i * 100}ms` }}>
              <span className="op-pressure-label">{p}</span>
            </div>
          ))}
        </div>
        <p className="op-hk-note">
          For Hong Kong teams: regional reporting, group consolidation,
          multi-entity management, and audit requirements — across multiple entities.
        </p>
        <div className="op-solution">
          <div className="rule-accent op-solution-rule" />
          <p className="op-solution-text">Automation and AI can help.</p>
        </div>
      </div>
    </div>
  );
}
