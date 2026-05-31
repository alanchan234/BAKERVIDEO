import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  "Traditional compliance checks rely on fixed rules. Those rules are useful — but they only catch what you've already defined. AI anomaly detection can catch what you haven't defined yet.",
  "The types of risk that fixed rules often miss: duplicate invoices, unusual journal entries, weekend or late-night postings, round-dollar payments, split purchases just below approval thresholds, sudden payment spikes, vendor bank account changes, manual postings by unexpected users, and large movements in high-risk cost centres.",
  "Some of these patterns are hard to define in advance — they only look suspicious in context. A round-dollar payment of HKD 50,000 might be fine. If it's posted by someone with no history of that cost centre, at 11pm on the last day of the month, the combination is worth looking at. AI can spot that combination. Fixed rules usually can't.",
  "AI anomaly detection compares each transaction against historical patterns and flags items that appear unusual — even if no written rule has been broken.",
  "Example: 'A journal entry of HKD 980,000 was posted manually at month-end to a cost centre that normally has monthly expense below HKD 100,000. The amount is also close to the approval threshold of HKD 1,000,000. Review is recommended.' The system flags it. Finance and internal audit investigate and conclude.",
  "Benefits: earlier identification of unusual transactions, more targeted compliance review, reduced manual sampling effort, better detection of fraud and error patterns, and stronger audit readiness.",
];
