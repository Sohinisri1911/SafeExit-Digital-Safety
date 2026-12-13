export type SafetyDomain = 'accounts' | 'location' | 'devices' | 'cloud' | 'home' | 'money';

export type ReviewStatus = 'not_checked' | 'needs_review' | 'reviewed';

export type AnswerValue = 'yes' | 'no' | 'not_sure';

export interface Question {
  id: string;
  domain: SafetyDomain;
  questionText: string;
  subText: string;
  audioText: string;
  iconName: string;
  categoryTitle: string;
}

export interface AssistantStep {
  stepNumber: number;
  title: string;
  instruction: string;
  audioText: string;
  icon: string;
  visualGraphic: string; // Type of visual demonstration
  warningNote?: string;
  safeAlternative?: string;
  plainExplanation?: string;
  tip?: string;
}

export interface DomainGuide {
  domain: SafetyDomain;
  title: string;
  shortDesc: string;
  overviewAudio: string;
  riskNotice: string;
  steps: AssistantStep[];
}

export interface RiskNode {
  id: string;
  source: string;
  target: string;
  connectionLabel: string;
  category: SafetyDomain;
  title: string;
  summary: string;
  accessPossible: string;
  signsToWatch: string[];
  saferOptions: string[];
  alertNotice?: string;
}

export interface PlanItem {
  id: string;
  domain: SafetyDomain;
  title: string;
  actionText: string;
  whyItMatters: string;
  difficulty: 'Easy' | 'Moderate' | 'Careful';
  consequenceWarning: string;
  reviewed: boolean;
  alternativeSafeOption: string;
}

export interface EmergencyResource {
  id: string;
  country: string;
  organization: string;
  service: string;
  contact: string;
  contactType: 'phone' | 'text' | 'web';
  availability: string;
  description: string;
  verifiedUrl: string;
}

export interface AccessibilitySettings {
  textScale: 'sm' | 'md' | 'lg' | 'xl';
  highContrast: boolean;
  autoNarration: boolean;
  language: 'en' | 'es' | 'hi' | 'fr';
  quickExitAction?: 'disguise' | 'google' | 'weather' | 'blank';
}

export type PulseStatus = 'reviewed' | 'needs_attention' | 'not_checked';

export interface PulseQuestion {
  id: string;
  category: SafetyDomain;
  categoryTitle: string;
  questionText: string;
  subText: string;
  audioText: string;
  iconName: string;
  preventionTip: string;
}

export interface PulseFootprintCheck {
  id: string;
  category: SafetyDomain;
  title: string;
  appName: string;
  whatItReveals: string;
  audioText: string;
  stepsToVerify: string[];
  graphicType: string;
  safetyCaution: string;
  plainMeaning: string;
}

export interface PulseActionItem {
  id: string;
  category: SafetyDomain;
  title: string;
  actionText: string;
  whyItMatters: string;
  difficulty: 'Easy' | 'Moderate' | 'Careful';
  consequenceWarning: string;
  isCompleted: boolean;
}

