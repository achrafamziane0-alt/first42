export type PatientType = 'mother' | 'newborn';

export type LanguageCode = 'en' | 'fr' | 'ar';

export type UrgencyLevel = 'EMERGENCY' | 'URGENT' | 'ROUTINE';

export type AssessmentSource = 'preset' | 'live';

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
}

export interface DangerSignDef {
  id: string;
  patient: PatientType;
  label: LocalizedText;
  shortClinicalName: string;
  whoCode: string;
  immediateAdvice: LocalizedText;
}

export interface RiskPhaseDef {
  id: 'phase1' | 'phase2' | 'phase3';
  startDay: number;
  endDay: number;
  title: LocalizedText;
  shortRange: LocalizedText;
  focus: LocalizedText;
  motherContext: LocalizedText;
  newbornContext: LocalizedText;
}

export interface SbarSummary {
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
  /** Key translated summary points shown when language is French or Arabic */
  translatedKeyPoints?: string[];
}

export interface MythRealityItem {
  hasMyth: boolean;
  mythTitle: string;
  realityExplanation: string;
}

export interface EvidenceCitation {
  source: string;
  section: string;
  relevance: string;
}

export interface TriageResult {
  urgency: UrgencyLevel;
  lockedByRedFlag: boolean;
  triggeredSignIds: string[];
  originalAiUrgency?: UrgencyLevel;
  headline: string;
  plainExplanation: string;
  immediateNextSteps: string[];
  timingClinicalNote: string;
  mythVsReality: MythRealityItem;
  sbar: SbarSummary;
  evidenceCitations: EvidenceCitation[];
  patient: PatientType;
  daySinceBirth: number;
  language: LanguageCode;
  source: AssessmentSource;
  modelUsed?: string;
  presetId?: string;
  generatedAtIso: string;
}

export interface TriageRequest {
  patient: PatientType;
  daySinceBirth: number;
  language: LanguageCode;
  checkedDangerSignIds: string[];
  symptomText: string;
}

export interface PresetCase {
  id: string;
  patient: PatientType;
  daySinceBirth: number;
  checkedDangerSignIds: string[];
  label: LocalizedText;
  subtitle: LocalizedText;
  urgency: UrgencyLevel;
  symptomText: LocalizedText;
  result: Record<LanguageCode, Omit<TriageResult, 'patient' | 'daySinceBirth' | 'language' | 'source' | 'presetId' | 'generatedAtIso' | 'lockedByRedFlag' | 'triggeredSignIds'>>;
}
