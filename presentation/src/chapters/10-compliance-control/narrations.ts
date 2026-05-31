import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "Compliance gaps often happen not because people have bad intent — but because they don't know the policy, attach incomplete documents, or use the wrong approver.",
  "Common compliance issues in practice: missing supporting documents, wrong approval level for the transaction amount, incomplete audit trail, delegation of authority rules not checked, and documents submitted through inconsistent channels. During audit season, finance teams then spend hours manually collecting evidence that should have been captured from day one.",
  "An AI control assistant can review a transaction before it's approved — cross-referencing the approval matrix, delegation of authority policy, supporting documents, user role, threshold rules, and workflow approval history.",
  "Example output: 'This payment request appears to require Finance Director approval because the amount exceeds HKD 500,000. Current approval evidence only includes department manager approval. Please obtain the additional approval before submission.'",
  "AI can also help build the audit evidence pack automatically — collecting the original request, approval history, supporting documents, timestamps, approver names, policy references, system logs, and final status. That's the kind of manual work that typically absorbs hours before an audit.",
  "Important boundary: the AI assistant recommends and checks. It does not override finance policy. It does not approve transactions by itself. Control authority stays with people.",
];
