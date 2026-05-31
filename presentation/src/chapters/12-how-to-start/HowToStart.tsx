import type { ChapterStepProps } from "../../registry/types";
import "./HowToStart.css";

const STEPS = [
  {
    title: "Pick one painful process",
    note: "Repetitive · manual · measurable · important",
    items: ["Monthly management pack", "Budget vs actual report", "Forecast collection", "Journal entry review", "Duplicate invoice checking", "Approval evidence collection"],
    kind: "list",
  },
  {
    title: "Standardise before you automate",
    note: "If you can't define these clearly, you're not ready",
    items: ["The trigger", "The process owner", "Required data", "Mandatory fields", "Approval rules", "Exception cases"],
    kind: "list",
  },
  {
    title: "Clean & structure the data",
    note: "Not glamorous — but it is the foundation",
    items: ["Master data ownership", "Cost centre / entity / account mapping", "Data validation rules", "Refresh frequency", "Access control"],
    kind: "list",
  },
  {
    title: "Automate the workflow first",
    note: "Handle repeatable steps before adding intelligence",
    items: ["Data extraction", "Transformation", "Report refresh", "Reminder notifications", "Approval routing", "Status tracking", "Exception reports"],
    kind: "list",
  },
  {
    title: "Add AI where judgment is needed",
    note: "Layer intelligence on a reliable foundation",
    items: ["Variance commentary", "Forecast challenge", "Anomaly detection", "Policy checking", "Management summaries", "Natural language query"],
    kind: "list",
  },
  {
    title: "Keep human review in the loop",
    note: "AI assists — people decide",
    pairs: [
      ["AI drafts commentary", "FP&A approves it"],
      ["AI flags unusual journals", "Finance investigates"],
      ["AI checks policy", "Compliance confirms"],
      ["AI suggests forecast changes", "Business & FP&A validate"],
    ],
    kind: "pairs",
  },
  {
    title: "Measure the impact",
    note: "Prove value in numbers management trusts",
    items: ["Hours saved", "Report cycle time", "Manual files eliminated", "Error rate", "Audit findings", "Late submissions", "User adoption rate"],
    kind: "list",
  },
] as const;

const ROADMAP = ["Pick", "Standardise", "Clean data", "Automate", "Add AI", "Human review", "Measure"] as const;

function Roadmap({ active }: { active: number }) {
  return (
    <div className="hs-roadmap">
      {ROADMAP.map((label, i) => {
        const n = i + 1;
        const isActive = n === active;
        const isDone = n < active;
        return (
          <div key={label} className="hs-road-node-wrap">
            <div
              className={[
                "hs-road-node",
                isActive ? "hs-road-node--active" : "",
                isDone ? "hs-road-node--done" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="hs-road-num">{n}</span>
            </div>
            <span className={`hs-road-label ${isActive ? "hs-road-label--active" : ""}`}>{label}</span>
            {i < ROADMAP.length - 1 && <div className={`hs-road-line ${isDone ? "hs-road-line--done" : ""}`} />}
          </div>
        );
      })}
    </div>
  );
}

export default function HowToStart({ step }: ChapterStepProps) {

  /* ── step 0: intro roadmap ── */
  if (step === 0) {
    return (
      <div className="hs-scene">
        <div className="hs-intro">
          <p className="kicker hs-kicker">How to Start the Journey</p>
          <p className="hs-intro-head">
            So how do you<br /><em>actually start?</em>
          </p>
          <Roadmap active={0} />
          <p className="hs-intro-sub">A practical, seven-step path.</p>
        </div>
      </div>
    );
  }

  /* ── steps 1–7: roadmap + step detail ── */
  if (step >= 1 && step <= 7) {
    const s = STEPS[step - 1];
    return (
      <div className="hs-scene">
        <div className="hs-detail-wrap">
          <Roadmap active={step} />
          <div key={`detail-${step}`} className="hs-detail">
            <div className="hs-detail-head">
              <span className="hs-detail-num">{String(step).padStart(2, "0")}</span>
              <div className="hs-detail-titles">
                <p className="hs-detail-title">{s.title}</p>
                <span className="hs-detail-note">{s.note}</span>
              </div>
            </div>
            {s.kind === "list" && (
              <div className="hs-detail-items">
                {s.items.map((item, i) => (
                  <div key={item} className="hs-item" style={{ animationDelay: `${i * 70}ms` }}>
                    <span className="hs-item-dot" />
                    <span className="hs-item-text">{item}</span>
                  </div>
                ))}
              </div>
            )}
            {s.kind === "pairs" && (
              <div className="hs-pairs">
                {s.pairs.map(([ai, human], i) => (
                  <div key={ai} className="hs-pair" style={{ animationDelay: `${i * 90}ms` }}>
                    <span className="hs-pair-ai">{ai}</span>
                    <span className="hs-pair-arrow">→</span>
                    <span className="hs-pair-human">{human}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 8: best first project ── */
  return (
    <div className="hs-scene">
      <div className="hs-best">
        <p className="kicker hs-kicker">The best first project</p>
        <p className="hs-best-sub">Not a fully autonomous agent — something practical:</p>
        <div className="card hs-best-card">
          <div className="hs-best-stack">
            <span className="hs-best-line">Automated monthly reporting</span>
            <span className="hs-best-plus">+</span>
            <span className="hs-best-line">AI-generated variance commentary</span>
            <span className="hs-best-plus">+</span>
            <span className="hs-best-line">Exception highlighting</span>
          </div>
        </div>
        <div className="hs-best-tags">
          {["Practical", "Visible", "Measurable", "Relevant to management"].map((t, i) => (
            <span key={t} className="hs-best-tag" style={{ animationDelay: `${i * 100 + 300}ms` }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
