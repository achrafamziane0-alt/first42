import { AlertTriangle, Clock } from 'lucide-react';
import { getLocalizedText, UI_COPY } from '../data/clinicalData';
import { CLINICAL_PRESETS } from '../data/presets';
import type { LanguageCode, PresetCase } from '../types/triage';

interface PresetStripProps {
  language: LanguageCode;
  activePresetId: string | null;
  onSelectPreset: (preset: PresetCase) => void;
}

export function PresetStrip({ language, activePresetId, onSelectPreset }: PresetStripProps) {
  const copy = UI_COPY[language];

  return (
    <section
      id="presets-section"
      aria-labelledby="presets-heading"
      className="no-print border-b border-border-hairline pb-6"
    >
      <div className="flex flex-col gap-1 mb-4 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h1
            id="presets-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink text-balance"
          >
            {copy.presetsHeading}
          </h1>
          <p className="mt-1 text-sm text-ink-muted max-w-2xl">
            {copy.presetsSubheading}
          </p>
        </div>
        <div className="text-xs font-medium text-ink-muted whitespace-nowrap shrink-0">
          {copy.instantPresetLabel} · 0 ms
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
        {CLINICAL_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          const isEmergency = preset.urgency === 'EMERGENCY';

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              aria-pressed={isActive}
              className={`group flex flex-col justify-between text-start rounded-xl border p-4 min-h-[104px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary ${
                isActive
                  ? isEmergency
                    ? 'border-emergency bg-emergency-bg'
                    : 'border-urgent bg-urgent-bg'
                  : 'border-border-hairline bg-surface hover:border-ink-muted/50 hover:bg-surface-muted/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    isEmergency ? 'text-emergency' : 'text-urgent'
                  }`}
                >
                  {isEmergency ? (
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span className="font-mono tabular-nums">
                    {isEmergency ? 'RED' : 'AMBER'}
                  </span>
                </span>
                <span className="text-ink-muted font-mono tabular-nums">
                  {copy.dayWord} {preset.daySinceBirth}
                </span>
              </div>

              <div className="mt-2.5">
                <div className="text-sm font-semibold leading-snug text-ink">
                  {getLocalizedText(preset.label, language)}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {getLocalizedText(preset.subtitle, language)}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
