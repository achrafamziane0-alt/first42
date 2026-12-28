import { RISK_PHASES, WHO_DANGER_SIGNS } from '../data/clinicalData';
import type {
  DangerSignDef,
  LanguageCode,
  PatientType,
  RiskPhaseDef,
  TriageRequest,
  TriageResult,
  UrgencyLevel,
} from '../types/triage';

export const MIN_POSTPARTUM_DAY = 1;
export const MAX_POSTPARTUM_DAY = 42;

/** Clamp any numeric day strictly inside the WHO postnatal Day 1–42 window */
export function clampPostpartumDay(value: number): number {
  if (!Number.isFinite(value)) return MIN_POSTPARTUM_DAY;
  return Math.max(MIN_POSTPARTUM_DAY, Math.min(MAX_POSTPARTUM_DAY, Math.round(value)));
}

/** Return the WHO risk phase corresponding to a given postpartum day (1–42) */
export function getRiskPhaseForDay(day: number): RiskPhaseDef {
  const safeDay = clampPostpartumDay(day);
  const matched = RISK_PHASES.find((phase) => safeDay >= phase.startDay && safeDay <= phase.endDay);
  return matched ?? RISK_PHASES[0];
}

/** Return all WHO danger signs tailored to the selected patient */
export function getDangerSignsForPatient(patient: PatientType): DangerSignDef[] {
  return WHO_DANGER_SIGNS.filter((sign) => sign.patient === patient);
}

/** Deterministic Layer 1 evaluation — runs instantaneously at 0ms without AI */
export function evaluateDangerSigns(
  patient: PatientType,
  checkedDangerSignIds: string[],
): {
  triggeredSigns: DangerSignDef[];
  triggeredSignIds: string[];
  isRedFlagOverride: boolean;
} {
  const validForPatient = new Set(getDangerSignsForPatient(patient).map((s) => s.id));
  const uniqueTriggeredIds = Array.from(new Set(checkedDangerSignIds.filter((id) => validForPatient.has(id))));
  const triggeredSigns = uniqueTriggeredIds
    .map((id) => WHO_DANGER_SIGNS.find((s) => s.id === id))
    .filter((s): s is DangerSignDef => Boolean(s));

  return {
    triggeredSigns,
    triggeredSignIds: uniqueTriggeredIds,
    isRedFlagOverride: triggeredSigns.length > 0,
  };
}

/**
 * HARD SAFETY INVARIANT:
 * If ANY official WHO danger sign for this patient is checked, final urgency MUST
 * remain locked to 'EMERGENCY' regardless of what the LLM returned.
 */
export function enforceSafetyOverride(
  result: Omit<TriageResult, 'lockedByRedFlag' | 'triggeredSignIds' | 'originalAiUrgency'>,
  patient: PatientType,
  checkedDangerSignIds: string[],
): TriageResult {
  const evaluation = evaluateDangerSigns(patient, checkedDangerSignIds);
  const aiUrgency: UrgencyLevel = result.urgency;

  if (evaluation.isRedFlagOverride) {
    return {
      ...result,
      urgency: 'EMERGENCY',
      lockedByRedFlag: true,
      triggeredSignIds: evaluation.triggeredSignIds,
      originalAiUrgency: aiUrgency,
    };
  }

  return {
    ...result,
    urgency: aiUrgency,
    lockedByRedFlag: false,
    triggeredSignIds: [],
  };
}

/** Validate user request before submitting to the server */
export function validateTriageRequest(req: Partial<TriageRequest>): {
  valid: boolean;
  error?: string;
} {
  if (req.patient !== 'mother' && req.patient !== 'newborn') {
    return { valid: false, error: 'Patient must be mother or newborn.' };
  }
  const day = Number(req.daySinceBirth);
  if (!Number.isFinite(day) || day < MIN_POSTPARTUM_DAY || day > MAX_POSTPARTUM_DAY) {
    return { valid: false, error: 'Days since birth must be between 1 and 42.' };
  }
  if (req.language !== 'en' && req.language !== 'fr' && req.language !== 'ar') {
    return { valid: false, error: 'Unsupported language.' };
  }

  const checkedIds = Array.isArray(req.checkedDangerSignIds) ? req.checkedDangerSignIds : [];
  const evalResult = evaluateDangerSigns(req.patient, checkedIds);
  const symptomText = typeof req.symptomText === 'string' ? req.symptomText.trim() : '';

  if (evalResult.triggeredSignIds.length === 0 && symptomText.length < 3) {
    return { valid: false, error: 'EMPTY_INPUT' };
  }

  if (symptomText.length > 2000) {
    return { valid: false, error: 'Symptom description must be under 2,000 characters.' };
  }

  return { valid: true };
}

/** Format SBAR card cleanly into clipboard-ready hospital handoff text */
export function formatSbarForCopy(result: TriageResult): string {
  const patientLabel = result.patient === 'mother' ? 'Mother (Postpartum)' : 'Newborn';
  const redFlagNote = result.lockedByRedFlag
    ? `YES (${result.triggeredSignIds.join(', ')})`
    : 'None checked';

  const lines = [
    `FIRST42 — CLINICAL SBAR HANDOFF`,
    `Patient: ${patientLabel} | Day ${result.daySinceBirth} of 42`,
    `Urgency: ${result.urgency}${result.lockedByRedFlag ? ' (WHO Red-Flag Override Locked)' : ''}`,
    `WHO Danger Signs: ${redFlagNote}`,
    `Generated: ${result.generatedAtIso}`,
    ``,
    `S (Situation): ${result.sbar.situation}`,
    `B (Background): ${result.sbar.background}`,
    `A (Assessment): ${result.sbar.assessment}`,
    `R (Recommendation): ${result.sbar.recommendation}`,
    ``,
    `Note: Triage education & handoff summary aligned with WHO 2022 Postnatal Care Guidelines. Not a medical diagnosis.`,
  ];

  return lines.join('\n');
}

/** Returns HTML text direction based on output language */
export function getTextDirection(language: LanguageCode): 'ltr' | 'rtl' {
  return language === 'ar' ? 'rtl' : 'ltr';
}
