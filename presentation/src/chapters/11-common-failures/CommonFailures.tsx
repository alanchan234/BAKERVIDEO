import type { ChapterStepProps } from "../../registry/types";
import "./CommonFailures.css";

const FAILURES = [
  {
    short: "Automating a bad process",
    happens: "You make the same mistakes — faster.",
    avoid: "Standardise and simplify the process first, then automate.",
  },
  {
    short: "Poor data quality",
    happens: "Reports are wrong; AI gives misleading answers.",
    avoid: "Fix master data, mapping, validation, and access control first.",
  },
  {
    short: "No clear business owner",
    happens: "IT builds it. Finance never adopts it.",
    avoid: "Assign a finance process owner from day one — an owner, not a sponsor.",
  },
  {
    short: "Too much ambition",
    happens: "Scope grows, delivery slips, nothing ships.",
    avoid: "Start with one painful use case. Prove value fast.",
  },
  {
    short: "Weak user adoption",
    happens: "People return to Excel and manual workarounds.",
    avoid: "Involve users early, train them, show time saved. Role upgrade, not headcount cut.",
  },
  {
    short: "AI without governance",
    happens: "Users trust incorrect or incomplete AI output.",
    avoid: "Define review checkpoints, audit logs, and access controls.",
  },
  {
    short: "No ROI tracking",
    happens: "Management can't justify further investment.",
    avoid: "Measure hours saved, error rate, and cycle time from the start.",
  },
  {
    short: "Tool-first thinking",
    happens: "Technology is bought before the problem is defined.",
    avoid: "Process design is the strategy. Technology only enables it.",
  },
  {
    short: "No maintenance plan",
    happens: "Automation breaks when process or data changes.",
    avoid: "Assign support ownership. Review rules regularly.",
  },
] as const;

const REASONS = ["Process", "Data", "Ownership", "Adoption", "Governance"] as const;

/* persistent failure ledger (left column, steps 1–9) */
function Ledger({ active }: { active: number }) {
  return (
    <div className="cf-ledger">
      <p className="kicker cf-ledger-kicker">9 ways projects fail</p>
      <div className="cf-ledger-list">
        {FAILURES.map((f, i) => {
          const n = i + 1;
          const isActive = n === active;
          const isDone = n < active;
          return (
            <div
              key={f.short}
              className={[
                "cf-ledger-item",
                isActive ? "cf-ledger-item--active" : "",
                isDone ? "cf-ledger-item--done" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="cf-ledger-num">{String(n).padStart(2, "0")}</span>
              <span className="cf-ledger-short">{f.short}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CommonFailures({ step }: ChapterStepProps) {

  /* ── step 0: framing ── */
  if (step === 0) {
    return (
      <div className="cf-scene">
        <div className="cf-intro">
          <p className="kicker cf-kicker">Common Failures · What to Avoid</p>
          <p className="cf-intro-head">
            Projects rarely fail because<br />the <em>technology</em> is bad.
          </p>
          <div className="cf-intro-reasons">
            {REASONS.map((r, i) => (
              <div key={r} className="cf-reason" style={{ animationDelay: `${i * 110}ms` }}>
                <span className="cf-reason-text">{r}</span>
              </div>
            ))}
          </div>
          <p className="cf-intro-sub">They fail on process, data, ownership, adoption, or governance.</p>
        </div>
      </div>
    );
  }

  /* ── steps 1–9: failure ledger + detail ── */
  if (step >= 1 && step <= 9) {
    const f = FAILURES[step - 1];
    const isMaintenance = step === 9;
    return (
      <div className="cf-scene">
        <div className="cf-detail-wrap">
          <Ledger active={step} />
          <div key={`detail-${step}`} className="cf-detail">
            <span className="cf-detail-num">{String(step).padStart(2, "0")}</span>
            <p className="cf-detail-short">{f.short}</p>
            <div className="cf-detail-happens">
              <span className="cf-happens-tag">What happens</span>
              <span className="cf-happens-text">{f.happens}</span>
            </div>
            <div className="cf-detail-avoid">
              <span className="cf-avoid-tag">How to avoid</span>
              <span className="cf-avoid-text">{f.avoid}</span>
            </div>
            {isMaintenance && (
              <p className="cf-detail-cite">
                McKinsey: transformation efforts often fail because organisations
                underestimate execution, capability building, and behavioural change.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 10: closing message ── */
  return (
    <div className="cf-scene">
      <div className="cf-closing">
        <p className="kicker cf-kicker">The message is simple</p>
        <p className="cf-closing-head">
          Don't automate <em>chaos.</em>
        </p>
        <div className="cf-closing-points">
          <div className="cf-closing-point">
            <span className="cf-closing-num">01</span>
            <span className="cf-closing-text">Clean the process first.</span>
          </div>
          <div className="cf-closing-point">
            <span className="cf-closing-num">02</span>
            <span className="cf-closing-text">
              Don't add AI before you know what data it uses — and which
              decisions humans must still own.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
