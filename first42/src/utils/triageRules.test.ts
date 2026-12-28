import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampPostpartumDay,
  enforceSafetyOverride,
  evaluateDangerSigns,
  formatSbarForCopy,
  getDangerSignsForPatient,
  getRiskPhaseForDay,
  getTextDirection,
  validateTriageRequest,
} from './triageRules';
import { CLINICAL_PRESETS } from '../data/presets';

test('clampPostpartumDay keeps values within Day 1 to Day 42', () => {
  assert.equal(clampPostpartumDay(0), 1);
  assert.equal(clampPostpartumDay(-5), 1);
  assert.equal(clampPostpartumDay(12.6), 13);
  assert.equal(clampPostpartumDay(42), 42);
  assert.equal(clampPostpartumDay(90), 42);
  assert.equal(clampPostpartumDay(Number.NaN), 1);
});

test('getRiskPhaseForDay maps boundary days accurately', () => {
  assert.equal(getRiskPhaseForDay(1).id, 'phase1');
  assert.equal(getRiskPhaseForDay(3).id, 'phase1');
  assert.equal(getRiskPhaseForDay(4).id, 'phase2');
  assert.equal(getRiskPhaseForDay(14).id, 'phase2');
  assert.equal(getRiskPhaseForDay(15).id, 'phase3');
  assert.equal(getRiskPhaseForDay(42).id, 'phase3');
});

test('getDangerSignsForPatient isolates Mother vs Newborn lists (6 each)', () => {
  const motherSigns = getDangerSignsForPatient('mother');
  const newbornSigns = getDangerSignsForPatient('newborn');
  assert.equal(motherSigns.length, 6);
  assert.equal(newbornSigns.length, 6);
  assert.ok(motherSigns.every((s) => s.patient === 'mother'));
  assert.ok(newbornSigns.every((s) => s.patient === 'newborn'));
});

test('evaluateDangerSigns ignores cross-patient sign IDs and flags valid ones', () => {
  const crossPatient = evaluateDangerSigns('mother', ['n_temp']);
  assert.equal(crossPatient.isRedFlagOverride, false);
  assert.deepEqual(crossPatient.triggeredSignIds, []);

  const validFlag = evaluateDangerSigns('newborn', ['n_temp', 'n_feeding', 'n_temp']);
  assert.equal(validFlag.isRedFlagOverride, true);
  assert.deepEqual(validFlag.triggeredSignIds, ['n_temp', 'n_feeding']);
});

test('enforceSafetyOverride locks urgency to EMERGENCY even if AI returns ROUTINE', () => {
  const downgradedAiPayload = {
    urgency: 'ROUTINE' as const,
    headline: 'Monitor at home',
    plainExplanation: 'Hypothetical AI downgrade attempt',
    immediateNextSteps: ['Rest'],
    timingClinicalNote: 'Day 4 note',
    mythVsReality: { hasMyth: false, mythTitle: '', realityExplanation: '' },
    sbar: {
      situation: 'S',
      background: 'B',
      assessment: 'A',
      recommendation: 'R',
    },
    evidenceCitations: [],
    patient: 'mother' as const,
    daySinceBirth: 4,
    language: 'en' as const,
    source: 'live' as const,
    generatedAtIso: '2026-12-27T00:00:00.000Z',
  };

  const locked = enforceSafetyOverride(downgradedAiPayload, 'mother', ['m_preeclampsia']);
  assert.equal(locked.urgency, 'EMERGENCY');
  assert.equal(locked.lockedByRedFlag, true);
  assert.equal(locked.originalAiUrgency, 'ROUTINE');
  assert.deepEqual(locked.triggeredSignIds, ['m_preeclampsia']);

  const unlocked = enforceSafetyOverride(downgradedAiPayload, 'mother', []);
  assert.equal(unlocked.urgency, 'ROUTINE');
  assert.equal(unlocked.lockedByRedFlag, false);
});

test('validateTriageRequest rejects empty inputs and accepts red-flag-only or symptom text', () => {
  assert.equal(
    validateTriageRequest({
      patient: 'mother',
      daySinceBirth: 5,
      language: 'en',
      checkedDangerSignIds: [],
      symptomText: '   ',
    }).valid,
    false,
  );

  assert.equal(
    validateTriageRequest({
      patient: 'newborn',
      daySinceBirth: 6,
      language: 'ar',
      checkedDangerSignIds: ['n_temp'],
      symptomText: '',
    }).valid,
    true,
  );

  assert.equal(
    validateTriageRequest({
      patient: 'mother',
      daySinceBirth: 10,
      language: 'fr',
      checkedDangerSignIds: [],
      symptomText: 'My breast is red and warm',
    }).valid,
    true,
  );
});

test('getTextDirection returns rtl only for Arabic', () => {
  assert.equal(getTextDirection('ar'), 'rtl');
  assert.equal(getTextDirection('en'), 'ltr');
  assert.equal(getTextDirection('fr'), 'ltr');
});

test('formatSbarForCopy includes core SBAR fields and red-flag status', () => {
  const preset = CLINICAL_PRESETS[0];
  const result = enforceSafetyOverride(
    {
      ...preset.result.en,
      patient: preset.patient,
      daySinceBirth: preset.daySinceBirth,
      language: 'en',
      source: 'preset',
      presetId: preset.id,
      generatedAtIso: '2026-12-27T12:00:00.000Z',
    },
    preset.patient,
    preset.checkedDangerSignIds,
  );
  const text = formatSbarForCopy(result);
  assert.match(text, /FIRST42 — CLINICAL SBAR HANDOFF/);
  assert.match(text, /WHO Red-Flag Override Locked/);
  assert.match(text, /S \(Situation\):/);
  assert.match(text, /R \(Recommendation\):/);
});

test('all 4 clinical presets have complete EN/FR/AR localizations and consistent urgency', () => {
  assert.equal(CLINICAL_PRESETS.length, 4);
  for (const preset of CLINICAL_PRESETS) {
    assert.ok(preset.daySinceBirth >= 1 && preset.daySinceBirth <= 42);
    for (const lang of ['en', 'fr', 'ar'] as const) {
      const r = preset.result[lang];
      assert.equal(r.urgency, preset.urgency, `Preset ${preset.id} (${lang}) urgency mismatch`);
      assert.ok(r.headline.length > 5);
      assert.ok(r.sbar.situation.length > 10);
      assert.ok(r.evidenceCitations.length >= 2);
    }
  }
});
