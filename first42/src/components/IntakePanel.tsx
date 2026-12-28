import { AlertCircle, Baby, Check, RotateCcw, Send, User } from 'lucide-react';
import { getLocalizedText, UI_COPY } from '../data/clinicalData';
import { getDangerSignsForPatient, getRiskPhaseForDay } from '../utils/triageRules';
import type { LanguageCode, PatientType } from '../types/triage';

interface IntakePanelProps {
  language: LanguageCode;
  patient: PatientType;
  daySinceBirth: number;
  checkedDangerSignIds: string[];
  symptomText: string;
  validationError: string | null;
  isLoading: boolean;
  onLanguageChange: (lang: LanguageCode) => void;
  onPatientChange: (patient: PatientType) => void;
  onDayChange: (day: number) => void;
  onToggleDangerSign: (signId: string) => void;
  onClearDangerSigns: () => void;
  onSymptomTextChange: (text: string) => void;
  onSubmit: () => void;
}

const LANGUAGES: Array<{ code: LanguageCode; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
];

export function IntakePanel({
  language,
  patient,
  daySinceBirth,
  checkedDangerSignIds,
  symptomText,
  validationError,
  isLoading,
  onLanguageChange,
  onPatientChange,
  onDayChange,
  onToggleDangerSign,
  onClearDangerSigns,
  onSymptomTextChange,
  onSubmit,
}: IntakePanelProps) {
  const copy = UI_COPY[language];
  const dangerSigns = getDangerSignsForPatient(patient);
  const currentPhase = getRiskPhaseForDay(daySinceBirth);
  const checkedCount = checkedDangerSignIds.filter((id) =>
    dangerSigns.some((s) => s.id === id),
  ).length;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="no-print rounded-2xl border border-border-hairline bg-surface p-5 sm:p-6 space-y-6"
    >
      {/* Language switcher */}
      <div>
        <span className="block text-xs font-semibold text-ink-secondary mb-2">
          {copy.languageLabel}
        </span>
        <div
          role="group"
          aria-label={copy.languageLabel}
          className="grid grid-cols-3 gap-1 rounded-lg bg-surface-muted p-1"
        >
          {LANGUAGES.map((item) => {
            const active = language === item.code;
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={active}
                onClick={() => onLanguageChange(item.code)}
                className={`min-h-[40px] rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary ${
                  active
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Patient selector */}
      <div>
        <span className="block text-xs font-semibold text-ink-secondary mb-2">
          {copy.patientLabel}
        </span>
        <div
          role="group"
          aria-label={copy.patientLabel}
          className="grid grid-cols-2 gap-2"
        >
          <button
            type="button"
            aria-pressed={patient === 'mother'}
            onClick={() => onPatientChange('mother')}
            className={`flex items-center justify-center gap-2 min-h-[46px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary ${
              patient === 'mother'
                ? 'border-teal-primary bg-teal-soft text-teal-primary'
                : 'border-border-hairline bg-surface text-ink-secondary hover:border-ink-muted/50'
            }`}
          >
            <User className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.mother}</span>
          </button>
          <button
            type="button"
            aria-pressed={patient === 'newborn'}
            onClick={() => onPatientChange('newborn')}
            className={`flex items-center justify-center gap-2 min-h-[46px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary ${
              patient === 'newborn'
                ? 'border-teal-primary bg-teal-soft text-teal-primary'
                : 'border-border-hairline bg-surface text-ink-secondary hover:border-ink-muted/50'
            }`}
          >
            <Baby className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.newborn}</span>
          </button>
        </div>
      </div>

      {/* Days since birth slider + numeric input */}
      <div className="border-t border-border-hairline pt-5">
        <div className="flex items-end justify-between gap-3 mb-2">
          <label htmlFor="days-input" className="text-xs font-semibold text-ink-secondary">
            {copy.daysLabel}
          </label>
          <div className="flex items-baseline gap-2">
            <span className="text-xs text-ink-muted">{copy.dayWord}</span>
            <input
              id="days-input"
              type="number"
              min={1}
              max={42}
              value={daySinceBirth}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                if (!Number.isNaN(parsed)) {
                  onDayChange(parsed);
                }
              }}
              className="w-16 rounded-md border border-border-hairline bg-canvas px-2 py-1 text-center font-mono text-base font-semibold tabular-nums text-ink focus:border-teal-primary focus:outline-none"
            />
            <span className="text-xs text-ink-muted font-mono tabular-nums">/ 42</span>
          </div>
        </div>

        <input
          type="range"
          min={1}
          max={42}
          value={daySinceBirth}
          aria-label={copy.daysLabel}
          onChange={(e) => onDayChange(Number(e.target.value))}
          className="clinical-slider w-full h-8"
        />

        <div className="mt-1 flex items-center justify-between text-[11px] font-mono tabular-nums text-ink-muted">
          <span>1</span>
          <span>15</span>
          <span>28</span>
          <span>42</span>
        </div>
        <p className="mt-2 text-xs text-ink-secondary">
          <span className="font-semibold text-ink">
            {getLocalizedText(currentPhase.shortRange, language)}
          </span>
          <span aria-hidden="true"> · </span>
          <span>{getLocalizedText(currentPhase.title, language)}</span>
        </p>
      </div>

      {/* Layer 1 WHO 2022 Danger Signs checklist */}
      <div id="danger-signs-section" className="border-t border-border-hairline pt-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h2 className="text-sm font-semibold text-ink">
            {copy.dangerSignsHeading}
          </h2>
          {checkedCount > 0 && (
            <button
              type="button"
              onClick={onClearDangerSigns}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{copy.resetSelection}</span>
            </button>
          )}
        </div>
        <p className="text-xs leading-relaxed text-ink-muted mb-3">
          {copy.dangerSignsHint}
          {checkedCount > 0 && (
            <span className="ms-1.5 font-semibold text-emergency font-mono tabular-nums">
              · {copy.checkedCountLabel(checkedCount)}
            </span>
          )}
        </p>

        <div className="space-y-2" role="group" aria-label={copy.dangerSignsHeading}>
          {dangerSigns.map((sign) => {
            const checked = checkedDangerSignIds.includes(sign.id);
            return (
              <button
                key={sign.id}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleDangerSign(sign.id)}
                className={`w-full flex items-start gap-3 rounded-lg border px-3.5 py-3 min-h-[48px] text-start transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emergency ${
                  checked
                    ? 'border-emergency bg-emergency-bg text-emergency'
                    : 'border-border-hairline bg-canvas/60 text-ink hover:border-ink-muted/50 hover:bg-surface-muted/60'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    checked
                      ? 'border-emergency bg-emergency text-white'
                      : 'border-ink-muted/50 bg-surface'
                  }`}
                >
                  {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                </span>
                <span className="min-w-0 flex-1 text-sm leading-snug font-medium text-ink">
                  {getLocalizedText(sign.label, language)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Layer 2 Free-text symptom or local remedy/myth */}
      <div className="border-t border-border-hairline pt-5">
        <label htmlFor="symptom-textarea" className="block text-sm font-semibold text-ink mb-2">
          {copy.symptomLabel}
        </label>
        <textarea
          id="symptom-textarea"
          rows={4}
          maxLength={2000}
          value={symptomText}
          onChange={(e) => onSymptomTextChange(e.target.value)}
          placeholder={copy.symptomPlaceholder}
          className="w-full rounded-lg border border-border-hairline bg-canvas px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted/80 focus:border-teal-primary focus:bg-surface focus:outline-none resize-y"
        />
        <p className="mt-1.5 text-xs text-ink-muted">
          {copy.symptomHelper}
        </p>
      </div>

      {validationError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-emergency-border bg-emergency-bg px-3.5 py-2.5 text-xs font-medium text-emergency"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Primary submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-teal-primary px-5 py-3 text-sm font-semibold text-white hover:bg-teal-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
      >
        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{isLoading ? copy.submittingButton : copy.submitButton}</span>
      </button>
    </form>
  );
}
