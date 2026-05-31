import type { ChapterStepProps } from "../../registry/types";
import "./ReportingAskData.css";

const QUESTIONS = [
  "Why did Hong Kong margin drop in April?",
  "Which cost centres exceeded budget by more than HKD 100,000?",
  "Show me the top five drivers of the revenue shortfall.",
  "Which business units submitted their forecast late this month?",
  "Which journals are pending review before close?",
] as const;

const ANSWER_PARTS = [
  { label: "Direct answer", detail: "With supporting numbers" },
  { label: "Source dataset", detail: "Which data it drew from" },
  { label: "Date period", detail: "Exactly which period" },
  { label: "Assumptions used", detail: "Stated, not hidden" },
  { label: "Suggested next question", detail: "Where to look further" },
  { label: "Confidence / limitation", detail: "Flags data gaps" },
] as const;

export default function ReportingAskData({ step }: ChapterStepProps) {

  /* ── step 0: scenario ── */
  if (step === 0) {
    return (
      <div className="ad-scene">
        <div className="ad-intro">
          <p className="kicker ad-kicker">Reporting Example 2 · Ask-Your-Data Assistant</p>
          <p className="ad-intro-head">
            Someone asks a question<br />at the end of a meeting.
          </p>
          <div className="ad-intro-contrast">
            <span className="ad-intro-need">You need the answer now —</span>
            <span className="ad-intro-not">not after three reports and two Excel files.</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: plain English assistant ── */
  if (step === 1) {
    return (
      <div className="ad-scene">
        <div className="ad-concept">
          <div className="ad-concept-chat">
            <div className="ad-chat-prompt">
              <span className="ad-chat-cursor" />
              <span className="ad-chat-placeholder">Ask anything, in plain English…</span>
            </div>
          </div>
          <p className="ad-concept-text">
            A natural language finance assistant —<br />
            <em>plain-English questions, evidence-based answers.</em>
          </p>
        </div>
      </div>
    );
  }

  /* ── steps 2–6: example questions in a chat ── */
  if (step >= 2 && step <= 6) {
    const shown = QUESTIONS.slice(0, step - 1);
    const current = step - 2;
    return (
      <div className="ad-scene">
        <div className="ad-qs-wrap">
          <p className="kicker ad-kicker">Ask in plain English</p>
          <div className="ad-chat-window">
            {shown.map((q, i) => (
              <div
                key={q}
                className={`ad-bubble ${i === current ? "ad-bubble--active" : "ad-bubble--past"}`}
              >
                <span className="ad-bubble-q">{q}</span>
                {i === current && <span className="ad-bubble-tag">answered instantly</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 7: anatomy of a good answer ── */
  if (step === 7) {
    return (
      <div className="ad-scene">
        <div className="ad-anatomy-wrap">
          <p className="kicker ad-kicker">What a good AI answer includes</p>
          <div className="ad-anatomy-grid">
            {ANSWER_PARTS.map(({ label, detail }, i) => (
              <div
                key={label}
                className="card ad-anatomy-card"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <span className="ad-anatomy-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="ad-anatomy-label">{label}</span>
                <span className="ad-anatomy-detail">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 8: full example answer ── */
  if (step === 8) {
    return (
      <div className="ad-scene">
        <div className="ad-answer-wrap">
          <div className="ad-answer-q">
            <span className="ad-answer-q-mark">Q</span>
            <span className="ad-answer-q-text">Why did Hong Kong margin drop in April?</span>
          </div>
          <div className="card ad-answer-card">
            <div className="ad-answer-head">
              <span className="ad-answer-mark">AI</span>
              <span className="ad-answer-source">April actuals · refreshed 5 May</span>
            </div>
            <p className="ad-answer-body">
              Hong Kong margin dropped mainly because low-margin hardware revenue
              increased from <strong>28% to 41%</strong> of total revenue, while
              service revenue declined by <strong>HKD 1.2 million.</strong>
            </p>
            <div className="ad-answer-impact">
              <span className="ad-impact-label">Largest impact</span>
              <div className="ad-impact-chips">
                <span className="ad-impact-chip">Customer Group A</span>
                <span className="ad-impact-chip">Customer Group B</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 9: control point ── */
  return (
    <div className="ad-scene">
      <div className="ad-control">
        <div className="ad-control-tag">Critical control point</div>
        <p className="ad-control-head">
          Approved datasets <em>only.</em>
        </p>
        <div className="ad-control-rules">
          <div className="ad-control-rule">
            <span className="ad-control-x">✕</span>
            <span className="ad-control-text">No invented figures</span>
          </div>
          <div className="ad-control-rule">
            <span className="ad-control-x">✕</span>
            <span className="ad-control-text">No uncontrolled files</span>
          </div>
        </div>
        <p className="ad-control-foot">That boundary is not optional.</p>
      </div>
    </div>
  );
}
