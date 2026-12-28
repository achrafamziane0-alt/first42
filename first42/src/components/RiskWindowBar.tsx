import { getLocalizedText, RISK_PHASES, UI_COPY } from '../data/clinicalData';
import { clampPostpartumDay, getRiskPhaseForDay } from '../utils/triageRules';
import type { LanguageCode, PatientType } from '../types/triage';

interface RiskWindowBarProps {
  language: LanguageCode;
  patient: PatientType;
  daySinceBirth: number;
  clinicalNoteOverride?: string;
}

export function RiskWindowBar({
  language,
  patient,
  daySinceBirth,
  clinicalNoteOverride,
}: RiskWindowBarProps) {
  const copy = UI_COPY[language];
  const safeDay = clampPostpartumDay(daySinceBirth);
  const activePhase = getRiskPhaseForDay(safeDay);

  // Proportional visual widths giving Phase 1 clear legibility while respecting progression
  const phaseWidths: Record<'phase1' | 'phase2' | 'phase3', string> = {
    phase1: 'w-[22%]',
    phase2: 'w-[34%]',
    phase3: 'w-[44%]',
  };

  // Map day 1–42 to exact marker percentage matching the visual segment widths
  let markerPercent = 0;
  if (safeDay <= 3) {
    markerPercent = ((safeDay - 0.5) / 3) * 22;
  } else if (safeDay <= 14) {
    markerPercent = 22 + ((safeDay - 3.5) / 11) * 34;
  } else {
    markerPercent = 56 + ((safeDay - 14.5) / 28) * 44;
  }
  const clampedMarker = Math.max(2, Math.min(98, markerPercent));
  const isRtl = language === 'ar';

  return (
    <div id="risk-timeline-section" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-muted">
        <span>
          {copy.phaseMarkerPrefix}{' '}
          <strong className="font-mono tabular-nums text-ink">
            {copy.dayWord} {safeDay}
          </strong>{' '}
          ({copy.ofDays})
        </span>
        <span className="font-medium text-teal-primary">
          {getLocalizedText(activePhase.shortRange, language)} · {getLocalizedText(activePhase.title, language)}
        </span>
      </div>

      {/* Visual timeline track */}
      <div className="relative pt-7 pb-1">
        {/* Exact day pointer */}
        <div
          className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none transition-[left,right] duration-150"
          style={
            isRtl
              ? { right: `${clampedMarker}%`, transform: 'translateX(50%)' }
              : { left: `${clampedMarker}%`, transform: 'translateX(-50%)' }
          }
        >
          <span className="rounded bg-ink px-2 py-0.5 text-[11px] font-mono font-semibold tabular-nums text-white whitespace-nowrap">
            {copy.dayWord} {safeDay}
          </span>
          <span
            aria-hidden="true"
            className="h-3 w-0.5 bg-ink"
          />
        </div>

        {/* 3 segmented phase bars */}
        <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-surface-muted border border-border-hairline">
          {RISK_PHASES.map((phase) => {
            const isActive = phase.id === activePhase.id;
            const bgClass =
              phase.id === 'phase1'
                ? isActive
                  ? 'bg-emergency/85'
                  : 'bg-emergency/20'
                : phase.id === 'phase2'
                  ? isActive
                    ? 'bg-urgent/85'
                    : 'bg-urgent/20'
                  : isActive
                    ? 'bg-teal-primary'
                    : 'bg-teal-primary/20';

            return (
              <div
                key={phase.id}
                className={`${phaseWidths[phase.id]} ${bgClass} transition-colors border-e border-surface last:border-e-0`}
                title={`${getLocalizedText(phase.shortRange, language)}: ${getLocalizedText(phase.title, language)}`}
              />
            );
          })}
        </div>

        {/* Phase legend columns below the bar */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {RISK_PHASES.map((phase, idx) => {
            const isActive = phase.id === activePhase.id;
            return (
              <div
                key={phase.id}
                className={`rounded-lg border p-3 transition-colors ${
                  isActive
                    ? 'border-ink/30 bg-surface-muted/70'
                    : 'border-border-hairline bg-canvas/50 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums">
                  <span className={isActive ? 'font-semibold text-ink' : 'text-ink-muted'}>
                    {idx + 1}. {getLocalizedText(phase.shortRange, language)}
                  </span>
                </div>
                <div className={`mt-1 text-xs leading-snug ${isActive ? 'font-semibold text-ink' : 'text-ink-secondary'}`}>
                  {getLocalizedText(phase.title, language)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Why timing matters clinically */}
      <div className="border-t border-border-hairline pt-3.5">
        <div className="text-xs font-semibold text-ink-secondary mb-1">
          {copy.clinicalNoteTitle}
        </div>
        <p className="text-sm leading-relaxed text-ink-secondary">
          {clinicalNoteOverride ||
            getLocalizedText(
              patient === 'mother' ? activePhase.motherContext : activePhase.newbornContext,
              language,
            )}
        </p>
      </div>
    </div>
  );
}
