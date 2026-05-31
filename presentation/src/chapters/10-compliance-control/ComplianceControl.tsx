import type { ChapterStepProps } from "../../registry/types";
import "./ComplianceControl.css";

const ISSUES = [
  "Missing supporting documents",
  "Wrong approval level",
  "Incomplete audit trail",
  "Delegation of authority not checked",
  "Inconsistent submission channels",
] as const;

const REVIEW_INPUTS = [
  "Approval matrix",
  "Delegation of authority policy",
  "Supporting documents",
  "User role",
  "Threshold rules",
  "Workflow approval history",
] as const;

const EVIDENCE = [
  "Original request",
  "Approval history",
  "Supporting documents",
  "Timestamps",
  "Approver names",
  "Policy references",
  "System logs",
  "Final status",
] as const;

export default function ComplianceControl({ step }: ChapterStepProps) {

  /* ── step 0: why gaps happen ── */
  if (step === 0) {
    return (
      <div className="cc-scene">
        <div className="cc-intro">
          <p className="kicker cc-kicker">Compliance Example 2 · AI Control Assistant</p>
          <p className="cc-intro-head">
            Not bad intent —<br /><em>missed steps.</em>
          </p>
          <div className="cc-intro-causes">
            {["Don't know the policy", "Incomplete documents", "Wrong approver"].map((c, i) => (
              <div key={c} className="cc-cause" style={{ animationDelay: `${i * 130}ms` }}>
                <span className="cc-cause-text">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: common issues + audit-season pain ── */
  if (step === 1) {
    return (
      <div className="cc-scene">
        <div className="cc-issues-wrap">
          <p className="kicker cc-kicker">Common compliance issues in practice</p>
          <div className="cc-issues">
            {ISSUES.map((issue, i) => (
              <div key={issue} className="cc-issue" style={{ animationDelay: `${i * 90}ms` }}>
                <span className="cc-issue-x">✕</span>
                <span className="cc-issue-text">{issue}</span>
              </div>
            ))}
          </div>
          <div className="cc-audit-note">
            <span className="cc-audit-tag">During audit season</span>
            <span className="cc-audit-text">
              Teams spend hours manually collecting evidence that should have
              been captured from day one.
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: AI reviews before approval ── */
  if (step === 2) {
    return (
      <div className="cc-scene">
        <div className="cc-review-wrap">
          <p className="kicker cc-kicker">AI reviews every transaction — before it's approved</p>
          <div className="cc-review-layout">
            <div className="cc-review-inputs">
              {REVIEW_INPUTS.map((inp, i) => (
                <div key={inp} className="cc-review-input" style={{ animationDelay: `${i * 80}ms` }}>
                  <span className="cc-input-dot" />
                  <span className="cc-input-text">{inp}</span>
                </div>
              ))}
            </div>
            <div className="cc-review-engine">
              <div className="cc-engine-node">
                <span className="cc-engine-label">Control<br />check</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: example flag output ── */
  if (step === 3) {
    return (
      <div className="cc-scene">
        <div className="cc-output-wrap">
          <p className="kicker cc-kicker">Example AI control check</p>
          <div className="card cc-output-card">
            <div className="cc-output-head">
              <span className="cc-output-badge">Approval gap detected</span>
              <span className="cc-output-meta">Payment request</span>
            </div>
            <p className="cc-output-finding">
              Appears to require <strong>Finance Director approval</strong> —
              amount exceeds <strong>HKD 500,000.</strong>
            </p>
            <div className="cc-output-evidence">
              <div className="cc-evidence-row cc-evidence-row--have">
                <span className="cc-evidence-state">Current evidence</span>
                <span className="cc-evidence-val">Department manager approval only</span>
              </div>
              <div className="cc-evidence-row cc-evidence-row--need">
                <span className="cc-evidence-state">Required action</span>
                <span className="cc-evidence-val">Obtain additional approval before submission</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: audit evidence pack generator ── */
  if (step === 4) {
    return (
      <div className="cc-scene">
        <div className="cc-pack-wrap">
          <p className="kicker cc-kicker">AI assembles the audit evidence pack — automatically</p>
          <div className="cc-pack-grid">
            {EVIDENCE.map((e, i) => (
              <div key={e} className="cc-pack-item" style={{ animationDelay: `${i * 70}ms` }}>
                <span className="cc-pack-check">✓</span>
                <span className="cc-pack-text">{e}</span>
              </div>
            ))}
          </div>
          <p className="cc-pack-foot">
            The manual work that typically <em>absorbs hours</em> before an audit.
          </p>
        </div>
      </div>
    );
  }

  /* ── step 5: boundary ── */
  return (
    <div className="cc-scene">
      <div className="cc-boundary">
        <div className="cc-boundary-tag">Important boundary</div>
        <p className="cc-boundary-head">
          AI recommends and checks.
        </p>
        <div className="cc-boundary-rules">
          <div className="cc-boundary-rule">
            <span className="cc-boundary-x">✕</span>
            <span className="cc-boundary-text">Does not override finance policy</span>
          </div>
          <div className="cc-boundary-rule">
            <span className="cc-boundary-x">✕</span>
            <span className="cc-boundary-text">Does not approve transactions itself</span>
          </div>
        </div>
        <div className="cc-boundary-close">
          <div className="rule-accent cc-boundary-accent" />
          <p className="cc-boundary-final">Control authority stays with people.</p>
        </div>
      </div>
    </div>
  );
}
