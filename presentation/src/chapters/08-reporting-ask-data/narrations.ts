import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "Here's a scenario every finance person recognises. Someone asks a question at the end of a meeting. You need the answer now — not after checking three reports and two Excel files.",
  "A natural language finance assistant lets users ask questions in plain English and get evidence-based answers directly.",
  "'Why did Hong Kong margin drop in April?' — direct question, direct answer.",
  "'Which cost centres exceeded budget by more than HKD 100,000?' — immediate.",
  "'Show me the top five drivers of the revenue shortfall.' — no report navigation needed.",
  "'Which business units submitted their forecast late this month?' — answered immediately from the system.",
  "'Which journals are pending review before close?' — no manual checklist required.",
  "A good AI answer should include the direct answer with supporting numbers. It should name the source dataset, the date period, and the assumptions used. It should suggest a logical next question. And it should flag any confidence limitations or data gaps.",
  "Example: 'Hong Kong margin dropped mainly because low-margin hardware revenue increased from 28% to 41% of total revenue, while service revenue declined by HKD 1.2 million. Largest impact from Customer Group A and B. Based on April actuals and forecast data refreshed on 5 May.'",
  "Critical control point: the assistant must only answer from approved, controlled datasets. It should not invent figures or pull from uncontrolled files. That boundary is not optional.",
];
