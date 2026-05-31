import type { ChapterStepProps } from "../../registry/types";
import "./Closing.css";

const TAKEAWAYS = [
  {
    num: "01",
    head: "Start with the finance problem",
    body: "Ask which process creates the most manual work, delay, error, or control risk — not what you can do with AI.",
  },
  {
    num: "02",
    head: "Automate before you add AI",
    body: "A poor process with poor data does not improve because AI is added on top.",
  },
  {
    num: "03",
    head: "Use AI for judgment support",
    body: "Explanation, detection, prediction, and summary — with finance judgment kept in the loop. People stay accountable for interpretation, control, and final decisions.",
  },
] as const;

const USE_CASES = [
  "Explaining variance",
  "Detecting exceptions",
  "Predicting forecast movement",
  "Summarising management insight",
  "Preparing audit evidence",
] as const;

export default function Closing({ step }: ChapterStepProps) {

  /* ── steps 0–2: the three core takeaways ── */
  if (step >= 0 && step <= 2) {
    const t = TAKEAWAYS[step];
    return (
      <div className="cl-scene">
        <div className="cl-takeaway-wrap">
          <div className="cl-takeaway-rail">
            {TAKEAWAYS.map((tk, i) => (
              <div
                key={tk.num}
                className={`cl-rail-dot ${i === step ? "cl-rail-dot--active" : ""} ${i < step ? "cl-rail-dot--done" : ""}`}
              >
                {tk.num}
              </div>
            ))}
          </div>
          <div key={`tk-${step}`} className="cl-takeaway">
            <p className="kicker cl-kicker">Key takeaway {t.num}</p>
            <p className="cl-takeaway-head">{t.head}</p>
            <p className="cl-takeaway-body">{t.body}</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: journey + strongest use cases ── */
  if (step === 3) {
    return (
      <div className="cl-scene">
        <div className="cl-journey-wrap">
          <div className="cl-journey-head">
            <p className="kicker cl-kicker">Transformation is a journey</p>
            <div className="cl-journey-stages">
              {["Start small", "Prove value", "Build trust", "Improve governance", "Scale"].map((s, i) => (
                <div key={s} className="cl-stage" style={{ animationDelay: `${i * 90}ms` }}>
                  <span className="cl-stage-text">{s}</span>
                  {i < 4 && <span className="cl-stage-arrow">→</span>}
                </div>
              ))}
            </div>
          </div>
          <div className="cl-usecases">
            <span className="cl-usecases-label">Strongest finance AI use cases</span>
            <div className="cl-usecase-chips">
              {USE_CASES.map((u, i) => (
                <span key={u} className="cl-usecase-chip" style={{ animationDelay: `${i * 80 + 400}ms` }}>
                  {u}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: closing statement ── */
  return (
    <div className="cl-scene">
      <div className="cl-final">
        <div className="rule-accent cl-final-rule" />
        <p className="cl-final-lead">The future finance professional is not only</p>
        <p className="cl-final-strike">the person who prepares the report.</p>
        <p className="cl-final-head">
          It's the person who designs the system, asks better questions, and
          turns finance data into <em>business decisions.</em>
        </p>
      </div>
    </div>
  );
}
