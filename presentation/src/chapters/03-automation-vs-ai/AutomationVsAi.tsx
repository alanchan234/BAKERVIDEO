import type { ChapterStepProps } from "../../registry/types";
import "./AutomationVsAi.css";

const AUTO_TASKS = [
  { verb: "Refresh", noun: "reports automatically" },
  { verb: "Send", noun: "reminders & alerts" },
  { verb: "Route", noun: "approvals & workflows" },
  { verb: "Update", noun: "dashboards & outputs" },
] as const;

const AI_CAPS = [
  { verb: "Detect", detail: "patterns in data" },
  { verb: "Predict", detail: "trends & outcomes" },
  { verb: "Explain", detail: "results & variances" },
  { verb: "Recommend", detail: "actions & next steps" },
] as const;

const ROLES = [
  { side: "With Automation", items: ["Design the rules", "Review the output"] },
  { side: "With AI", items: ["Validate judgment", "Make decisions"] },
] as const;

export default function AutomationVsAi({ step }: ChapterStepProps) {

  /* ── step 0: spectrum framing ── */
  if (step === 0) {
    return (
      <div className="av-scene">
        <div className="av-spectrum">
          <div className="av-spec-half av-spec-half--auto">
            <span className="kicker av-spec-kicker">Automation</span>
            <p className="av-spec-label">Rules &amp; Repetition</p>
          </div>
          <div className="av-spec-divider">
            <div className="av-spec-line" />
            <span className="av-spec-vs">vs</span>
            <div className="av-spec-line" />
          </div>
          <div className="av-spec-half av-spec-half--ai">
            <span className="kicker av-spec-kicker">AI</span>
            <p className="av-spec-label">Pattern &amp; Judgment</p>
          </div>
        </div>
        <p className="av-spectrum-sub">
          Where automation ends and AI begins — these are not the same thing.
        </p>
      </div>
    );
  }

  /* ── step 1: traditional automation ── */
  if (step === 1) {
    return (
      <div className="av-scene">
        <div className="av-auto-wrap">
          <div className="av-auto-header">
            <span className="kicker">Traditional Automation</span>
            <div className="av-rule-badge">Rules-based execution</div>
          </div>
          <div className="av-auto-grid">
            {AUTO_TASKS.map(({ verb, noun }, i) => (
              <div
                key={verb}
                className="card av-auto-card"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="av-auto-verb">{verb}</span>
                <span className="av-auto-noun">{noun}</span>
              </div>
            ))}
          </div>
          <p className="av-auto-note">
            Powerful when the process is predictable. Silent when it isn't.
          </p>
        </div>
      </div>
    );
  }

  /* ── step 2: advanced AI capabilities ── */
  if (step === 2) {
    return (
      <div className="av-scene">
        <div className="av-ai-wrap">
          <span className="kicker av-ai-kicker">Advanced AI</span>
          <div className="av-ai-grid">
            {AI_CAPS.map(({ verb, detail }, i) => (
              <div
                key={verb}
                className="av-ai-cap"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <span className="av-ai-verb">{verb}</span>
                <span className="av-ai-detail">{detail}</span>
              </div>
            ))}
          </div>
          <div className="av-data-types">
            <div className="av-data-pill av-data-pill--struct">Structured data</div>
            <span className="av-data-plus">+</span>
            <div className="av-data-pill av-data-pill--unstruct">
              Unstructured — documents, emails, commentary, policies
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: the two questions ── */
  if (step === 3) {
    return (
      <div className="av-scene av-scene--split">
        <div className="av-q-half av-q-half--auto">
          <span className="kicker av-q-kicker">Automation asks</span>
          <p className="av-q-text">
            Can we do this task <em>faster?</em>
          </p>
        </div>
        <div className="av-q-divider" />
        <div className="av-q-half av-q-half--ai">
          <span className="kicker av-q-kicker">AI asks</span>
          <p className="av-q-text">
            What does this data <em>mean</em> — and what should we do about it?
          </p>
        </div>
      </div>
    );
  }

  /* ── step 4: output shift ── */
  if (step === 4) {
    return (
      <div className="av-scene">
        <div className="av-output-wrap">
          <p className="kicker av-output-kicker">The output shifts</p>
          <div className="av-output-rows">
            <div className="av-output-row av-output-row--auto">
              <span className="av-output-src">Automation</span>
              <div className="av-output-arrow">→</div>
              <div className="av-output-results">
                <span className="av-output-chip">Completed task</span>
                <span className="av-output-chip">Refreshed report</span>
              </div>
            </div>
            <div className="av-output-row av-output-row--ai">
              <span className="av-output-src">AI</span>
              <div className="av-output-arrow av-output-arrow--ai">→</div>
              <div className="av-output-results">
                <span className="av-output-chip av-output-chip--ai">Insight</span>
                <span className="av-output-chip av-output-chip--ai">Risk flag</span>
                <span className="av-output-chip av-output-chip--ai">Recommendation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 5: human role shift ── */
  if (step === 5) {
    return (
      <div className="av-scene">
        <div className="av-roles-wrap">
          <p className="kicker av-roles-kicker">The human role also changes</p>
          <div className="av-roles-cols">
            {ROLES.map(({ side, items }, ci) => (
              <div key={side} className="av-role-col" style={{ animationDelay: `${ci * 180}ms` }}>
                <p className="av-role-side">{side}</p>
                <div className="rule av-role-rule" />
                {items.map((item) => (
                  <p key={item} className="av-role-item">{item}</p>
                ))}
              </div>
            ))}
          </div>
          <div className="av-roles-footer">
            <div className="rule-accent av-footer-rule" />
            <p className="av-footer-note">
              AI does not replace finance judgment — it <em>supports</em> it.
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 6: Gartner 59% stat ── */
  return (
    <div className="av-scene">
      <div className="av-stat-wrap">
        <div className="av-stat-main">
          <div className="av-stat-num">59%</div>
          <div className="av-stat-body">
            <p className="av-stat-claim">
              of finance leaders are already using AI in the finance function
            </p>
            <p className="av-stat-source">Gartner, 2025</p>
          </div>
        </div>
        <div className="rule av-stat-divider" />
        <p className="av-stat-pwc">
          PwC: AI agents are being adopted broadly — though accounting and finance
          adoption is still earlier than some other functions.
          <br />
          <strong>The direction of travel is clear. Finance AI is no longer theoretical.</strong>
        </p>
      </div>
    </div>
  );
}
