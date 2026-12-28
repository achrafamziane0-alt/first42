import { ShieldAlert } from 'lucide-react';
import { getLocalizedText, UI_COPY } from '../data/clinicalData';
import type { DangerSignDef, LanguageCode } from '../types/triage';

interface RedFlagBannerProps {
  language: LanguageCode;
  triggeredSigns: DangerSignDef[];
}

export function RedFlagBanner({ language, triggeredSigns }: RedFlagBannerProps) {
  if (triggeredSigns.length === 0) return null;
  const copy = UI_COPY[language];

  return (
    <div
      role="alert"
      aria-live="assertive"
      data-testid="red-flag-banner"
      className="no-print animate-fade-in rounded-xl border-2 border-emergency bg-emergency-bg p-4 sm:p-5 text-emergency"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emergency text-white">
          <ShieldAlert className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-emergency">
              {copy.redFlagBannerTitle}
            </h2>
            <span className="text-xs font-mono font-semibold text-emergency/90 whitespace-nowrap">
              {copy.redFlagLockedBadge}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink">
            {copy.redFlagBannerBody}
          </p>

          <ul className="mt-3 space-y-1.5 border-t border-emergency-border pt-3">
            {triggeredSigns.map((sign) => (
              <li key={sign.id} className="text-sm leading-snug text-ink">
                <span className="font-mono text-xs font-semibold text-emergency me-2">
                  {sign.whoCode}
                </span>
                <span className="font-semibold">{getLocalizedText(sign.label, language)}</span>
                <span className="block text-xs text-ink-secondary mt-0.5">
                  {getLocalizedText(sign.immediateAdvice, language)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
