export interface QuestionnaireData {
  skills: string[];
  interest: string;
  monthlyIncomeGoal: number;
  investmentCapital: string;
  hoursPerWeek: number;
  sellingComfort: string;
  contentComfort: string;
  technicalLevel: string;
  businessModelPreference: string;
}

export interface LeadData {
  firstName: string;
  email: string;
  createdAt: string;
}

export interface ToolStackItem {
  tool: string;
  role: string;
  cost: string;
}

export interface RoadmapMilestone {
  milestone: string;
  targetDays: string;
  action: string;
}

export interface DayMission {
  day: number;
  title: string;
  objective: string;
  tasks: string[];
}

export interface BlueprintData {
  builderType: string;
  builderArchetypeTag: string;
  matchScore: number;
  recommendedBusinessModel: string;
  revenueOpportunity: string;
  targetCustomer: string; // WHO buys it
  painfulProblem: string; // WHAT problem it solves
  whyTheyPay: string; // WHY they would pay
  howToReachThem: string; // HOW the user can reach them
  coreOffer: string;
  starterPricing: {
    entryPrice: string;
    recurringOrRetainer: string;
    growthTier: string;
  };
  revenueModel: string;
  aiSoftwareStack: ToolStackItem[];
  customerAcquisitionStrategy: {
    primaryChannel: string;
    keyTactics: string[];
    quickColdPitchSnippet: string;
  };
  first1000Roadmap: RoadmapMilestone[];
  sevenDayMission: DayMission[];
  biggestRisk: {
    risk: string;
    mitigation: string;
  };
  recommendedNextSkill: {
    skill: string;
    why: string;
    howToLearn: string;
  };
  summaryHeadline: string;
}

export type AnalyticsEventType =
  | 'landing_view'
  | 'quiz_started'
  | 'question_completed'
  | 'quiz_completed'
  | 'lead_submitted'
  | 'blueprint_generated'
  | 'primary_cta_clicked';

export interface AnalyticsEvent {
  event: AnalyticsEventType;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface AppConfig {
  primaryCtaText: string;
  primaryCtaUrl: string;
  secondaryCtaText: string;
  secondaryCtaUrl: string;
  creatorHandle: string;
}
