import { useEffect, useState } from "react";
import type { ChapterStepProps } from "../../registry/types";
import "./Intro.css";

function useCount(target: number, durationMs: number, active: boolean): number {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    let start: number | null = null;
    let raf: number;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / durationMs, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, durationMs]);
  return val;
}

function fmtStat(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return Math.round(n / 1_000) + "K";
  return n.toLocaleString();
}

export default function Intro({ step }: ChapterStepProps) {
  const txCount = useCount(3_000_000, 1800, step === 2);
  const hrsCount = useCount(188_000, 1800, step === 2);

  /* ── step 0: hook statement ── */
  if (step === 0) {
    return (
      <div className="it-scene">
        <div className="it-hook">
          <p className="it-hook-muted">
            Most finance teams
            <br />
            are not short of talent.
          </p>
          <p className="it-hook-punch">
            They are short of <em>time.</em>
          </p>
          <div className="it-hook-bar" />
        </div>
      </div>
    );
  }

  /* ── step 1: speaker profile ── */
  if (step === 1) {
    const domains = [
      "Finance & Audit",
      "Automation & Analytics",
      "AI Transformation",
    ] as const;
    return (
      <div className="it-scene">
        <div className="it-speaker">
          <div className="it-speaker-id">
            <p className="kicker">Speaker</p>
            <h2 className="it-name">Alan Chan</h2>
            <p className="it-title">Finance Automation · Analytics · AI</p>
            <div className="it-badges it-badges--speaker">
              <span className="it-badge">CPA</span>
              <span className="it-badge">MSc AI &amp; Data Science</span>
              <span className="it-badge">Co-Chair of IIAHK Membership Committee</span>
            </div>
          </div>
          <div className="it-domains">
            {domains.map((label, i) => (
              <div
                key={label}
                className="it-domain"
                style={{ animationDelay: `${i * 160}ms` }}
              >
                <span className="it-domain-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: impact stats ── */
  if (step === 2) {
    return (
      <div className="it-scene">
        <div className="it-stats">
          <p className="kicker it-stats-kicker">
            Emerson · Intelligent Automation Portfolio
          </p>
          <div className="it-stat-row">
            <div className="card it-stat-card">
              <div className="it-stat-num">{fmtStat(txCount)}+</div>
              <p className="it-stat-label">
                automated transactions
                <br />
                in one year
              </p>
              <div className="it-stat-bar" />
            </div>
            <div
              className="card it-stat-card"
              style={{ animationDelay: "180ms" }}
            >
              <div className="it-stat-num">{fmtStat(hrsCount)}+</div>
              <p className="it-stat-label">
                hours of productivity
                <br />
                savings delivered
              </p>
              <div className="it-stat-bar" style={{ animationDelay: "400ms" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: credentials + today's promise ── */
  return (
    <div className="it-scene">
      <div className="it-creds">
        <div className="it-promise">
          <p className="kicker it-promise-kicker">Today's session</p>
          <p className="it-promise-text">
            Practical examples.
            <br />
            Not technology theory.
          </p>
        </div>
      </div>
    </div>
  );
}
