import type { ChapterStepProps } from "../../registry/types";
import "./MaturityModel.css";

const LEVELS = [
  {
    num: 1,
    stage: "Manual work",
    tools: "Excel, email, ERP exports",
    example: "Manual report preparation",
    zone: "manual",
  },
  {
    num: 2,
    stage: "Spreadsheet automation",
    tools: "Power Query, macros",
    example: "Automated data cleaning",
    zone: "manual",
  },
  {
    num: 3,
    stage: "Workflow automation",
    tools: "Power Automate, SharePoint, Dataverse",
    example: "Forecast submission, approval routing",
    zone: "manual",
  },
  {
    num: 4,
    stage: "BI & dashboarding",
    tools: "Power BI, Tableau, Qlik",
    example: "Self-service management dashboard",
    zone: "data",
  },
  {
    num: 5,
    stage: "Predictive analytics",
    tools: "Machine learning, forecasting models",
    example: "Revenue or cash flow prediction",
    zone: "data",
  },
  {
    num: 6,
    stage: "Generative AI",
    tools: "LLMs, Copilot-style assistants",
    example: "Variance commentary, executive summaries",
    zone: "ai",
  },
  {
    num: 7,
    stage: "AI agents",
    tools: "Agentic workflows, tool integration",
    example: "Check data, verify policies, draft actions",
    zone: "ai",
  },
] as const;

/* ── compact staircase (persistent left column for steps 1–8) ── */
function CompactStairs({
  active,
  warn,
}: {
  active: number | null;
  warn: boolean;
}) {
  return (
    <div className="mm-persist-stairs">
      <p className="kicker mm-stairs-kicker mm-cs-heading">Seven stages of finance transformation</p>
      <p className="mm-stairs-note mm-cs-note">From Excel to autonomous AI agents.</p>
      <div className="mm-cs-group">
        <p className="kicker mm-cs-kicker">Maturity</p>
        <div className="mm-compact-stairs">
          {LEVELS.map((lv) => {
            const isDone = active !== null && lv.num < active;
            const isActive = lv.num === active;
            const isWarnBar = warn && lv.num === 7;
            return (
              <div
                key={lv.num}
                className={[
                  "mm-cs-bar",
                  `mm-cs-bar--${lv.zone}`,
                  isActive ? "mm-cs-bar--active" : "",
                  isDone ? "mm-cs-bar--done" : "",
                  isWarnBar ? "mm-cs-bar--warn" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ height: `${55 + lv.num * 43}px` }}
              >
                <span className="mm-cs-num">{lv.num}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function MaturityModel({ step }: ChapterStepProps) {

  /* ── steps 0–6: persistent staircase + level detail ── */
  if (step >= 0 && step <= 6) {
    const lv = LEVELS[step];
    return (
      <div className="mm-scene">
        <div className="mm-persist-wrap">
          <CompactStairs active={step + 1} warn={false} />
          <div key={`detail-${step}`} className="mm-persist-detail">
            <div className="mm-detail-num">{lv.num}</div>
            <p className="mm-detail-stage">{lv.stage}</p>
            <div className={`mm-zone-tag mm-zone-tag--${lv.zone} mm-zone-tag--detail`}>
              {lv.zone === "manual"
                ? "Foundation"
                : lv.zone === "data"
                ? "Data era"
                : "AI era"}
            </div>
            <div className="rule mm-detail-rule" />
            <p className="mm-detail-tools">{lv.tools}</p>
            <p className="mm-detail-example">{lv.example}</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 8: full-screen warning (standalone) ── */
  return (
    <div className="mm-scene">
      <div className="mm-warning">
        <div className="mm-warn-tag">The trap</div>
        <p className="mm-warn-head">Jumping straight to Level 7.</p>
        <div className="rule mm-warn-rule" />
        <p className="mm-warn-body">
          If your data is messy, your process is unclear, or your control
          rules are not well defined — AI will only make the problem{" "}
          <em>more visible.</em>
        </p>
        <div className="mm-warn-close">
          <div className="rule-accent mm-warn-accent" />
          <p className="mm-warn-close-text">The foundation matters.</p>
        </div>
      </div>
    </div>
  );
}
