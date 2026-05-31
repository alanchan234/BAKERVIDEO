import type { ChapterDef } from "./types";

import IntroChapter from "../chapters/01-intro/Intro";
import { narrations as introNarrations } from "../chapters/01-intro/narrations";

import OpeningChapter from "../chapters/02-opening/Opening";
import { narrations as openingNarrations } from "../chapters/02-opening/narrations";

import AutomationVsAiChapter from "../chapters/03-automation-vs-ai/AutomationVsAi";
import { narrations as automationVsAiNarrations } from "../chapters/03-automation-vs-ai/narrations";

import MaturityModelChapter from "../chapters/04-maturity-model/MaturityModel";
import { narrations as maturityModelNarrations } from "../chapters/04-maturity-model/narrations";

import FpaForecastingChapter from "../chapters/05-fpa-forecasting/FpaForecasting";
import { narrations as fpaForecastingNarrations } from "../chapters/05-fpa-forecasting/narrations";

import FpaVarianceChapter from "../chapters/06-fpa-variance/FpaVariance";
import { narrations as fpaVarianceNarrations } from "../chapters/06-fpa-variance/narrations";

import ReportingMgmtPackChapter from "../chapters/07-reporting-mgmt-pack/ReportingMgmtPack";
import { narrations as reportingMgmtPackNarrations } from "../chapters/07-reporting-mgmt-pack/narrations";

import ReportingAskDataChapter from "../chapters/08-reporting-ask-data/ReportingAskData";
import { narrations as reportingAskDataNarrations } from "../chapters/08-reporting-ask-data/narrations";

import ComplianceAnomalyChapter from "../chapters/09-compliance-anomaly/ComplianceAnomaly";
import { narrations as complianceAnomalyNarrations } from "../chapters/09-compliance-anomaly/narrations";

import ComplianceControlChapter from "../chapters/10-compliance-control/ComplianceControl";
import { narrations as complianceControlNarrations } from "../chapters/10-compliance-control/narrations";

import CommonFailuresChapter from "../chapters/11-common-failures/CommonFailures";
import { narrations as commonFailuresNarrations } from "../chapters/11-common-failures/narrations";

import HowToStartChapter from "../chapters/12-how-to-start/HowToStart";
import { narrations as howToStartNarrations } from "../chapters/12-how-to-start/narrations";

import ClosingChapter from "../chapters/13-closing/Closing";
import { narrations as closingNarrations } from "../chapters/13-closing/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "intro",
    title: "Speaker Introduction",
    narrations: introNarrations,
    Component: IntroChapter,
  },
  {
    id: "opening",
    title: "Why Finance Automation Matters Now",
    narrations: openingNarrations,
    Component: OpeningChapter,
  },
  {
    id: "automation-vs-ai",
    title: "From Automation to AI-Augmented Finance",
    narrations: automationVsAiNarrations,
    Component: AutomationVsAiChapter,
  },
  {
    id: "maturity-model",
    title: "Automation and AI Maturity Model",
    narrations: maturityModelNarrations,
    Component: MaturityModelChapter,
  },
  {
    id: "fpa-forecasting",
    title: "FP&A Example 1: AI-Assisted Forecasting",
    narrations: fpaForecastingNarrations,
    Component: FpaForecastingChapter,
  },
  {
    id: "fpa-variance",
    title: "FP&A Example 2: Variance Explanation AI",
    narrations: fpaVarianceNarrations,
    Component: FpaVarianceChapter,
  },
  {
    id: "reporting-mgmt-pack",
    title: "Reporting Example 1: AI-Generated Management Pack",
    narrations: reportingMgmtPackNarrations,
    Component: ReportingMgmtPackChapter,
  },
  {
    id: "reporting-ask-data",
    title: "Reporting Example 2: Ask-Your-Data Assistant",
    narrations: reportingAskDataNarrations,
    Component: ReportingAskDataChapter,
  },
  {
    id: "compliance-anomaly",
    title: "Compliance Example 1: AI Anomaly Detection",
    narrations: complianceAnomalyNarrations,
    Component: ComplianceAnomalyChapter,
  },
  {
    id: "compliance-control",
    title: "Compliance Example 2: AI Control Assistant",
    narrations: complianceControlNarrations,
    Component: ComplianceControlChapter,
  },
  {
    id: "common-failures",
    title: "Common Failures: What to Avoid",
    narrations: commonFailuresNarrations,
    Component: CommonFailuresChapter,
  },
  {
    id: "how-to-start",
    title: "How to Start the Journey",
    narrations: howToStartNarrations,
    Component: HowToStartChapter,
  },
  {
    id: "closing",
    title: "Key Takeaways and Closing",
    narrations: closingNarrations,
    Component: ClosingChapter,
  },
];
