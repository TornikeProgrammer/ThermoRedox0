export type Language = 'ka' | 'en';

export type TopicId = 'exothermic' | 'endothermic' | 'everyday_redox' | 'fuel_cell';

export type ThermalType = 'exothermic' | 'endothermic';

export type EverydaySubMode = 'rusting' | 'combustion';

export interface BilingualText {
  ka: string;
  en: string;
}

export interface FormulaToken {
  type: 'text' | 'species';
  text?: string;
  coeff?: string;
  parts?: Array<{
    symbol: string;
    sub?: string;
    ox?: string;
  }>;
  state?: string;
}

export interface ElectronBalanceRow {
  halfReaction: string;
  elementChange: string;
  electronsLabel: BilingualText;
  multiplier: string;
  processName: BilingualText;
  roleName: BilingualText;
}

export interface CompanionRedoxBlock {
  intro: BilingualText;
  equationTitle: BilingualText;
  equationTokens: FormulaToken[];
  rows: ElectronBalanceRow[];
  summary: BilingualText;
}

export interface PresentationStep {
  phase: BilingualText;
  duration: BilingualText;
  script: BilingualText;
  demoTip: BilingualText;
}

export interface EnergyProfileSpec {
  reactantsLevel: number; // 0..100 scale (higher = higher stored chemical energy)
  activationPeak: number; // 0..100 scale
  catalyzedPeak: number;  // 0..100 scale
  productsLevel: number;  // 0..100 scale
  reactantsLabel: BilingualText;
  productsLabel: BilingualText;
  thermalEffectLabel: BilingualText;
}

export interface TopicData {
  id: TopicId;
  number: string;
  shortTitle: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  thermalType: ThermalType;
  thermalBadge: BilingualText;
  reactionName: BilingualText;
  equationTokens: FormulaToken[];
  plainEquation: string;
  processExplanation: BilingualText;
  whyEnergyChanges: BilingualText;
  thermalExplanation: BilingualText;
  electronBalanceIntro: BilingualText;
  electronBalanceRows: ElectronBalanceRow[];
  electronLcmNote: BilingualText;
  redoxSummary: {
    oxidized: BilingualText;
    reduced: BilingualText;
    oxidant: BilingualText;
    reductant: BilingualText;
  };
  companionRedox?: CompanionRedoxBlock;
  energyProfile: EnergyProfileSpec;
  presentationGuide: {
    hookQuestion: BilingualText;
    keyTakeaway: BilingualText;
    steps: PresentationStep[];
    judgeQuestion: BilingualText;
    judgeAnswer: BilingualText;
  };
}

export interface LabParameters {
  topicId: TopicId;
  reagentAmount: number; // 1 to 5 (moles / scale factor)
  catalystOrBoost: boolean; // catalyst or high concentration / O2 boost
  everydaySubMode: EverydaySubMode;
}

export interface LabSnapshot {
  progress: number; // 0..100
  temperatureC: number;
  startTemperatureC: number;
  deltaTempC: number;
  productYieldPercent: number;
  voltageV: number; // > 0 only for fuel_cell
  heatDirection: 'released' | 'absorbed';
  intensity: number; // 0..1 visual intensity
}

export interface LabLogEntry {
  threshold: number;
  timeLabel: string;
  message: BilingualText;
}

export interface QuizQuestion {
  id: string;
  topicId: TopicId;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface QuizResult {
  correctCount: number;
  totalCount: number;
  percentage: number;
  tier: 'excellent' | 'good' | 'review';
}
