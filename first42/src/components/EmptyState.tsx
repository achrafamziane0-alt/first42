import { useState } from 'react';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { UI_COPY } from '../data/clinicalData';
import { RiskWindowBar } from './RiskWindowBar';
import type { LanguageCode, PatientType } from '../types/triage';

const HERO_IMAGE_PATH = '/src/assets/images/first42_postnatal_care_1798407949100.jpg';

interface EmptyStateProps {
  language: LanguageCode;
  patient: PatientType;
  daySinceBirth: number;
  onOpenEvidence: () => void;
}

export function EmptyState({
  language,
  patient,
  daySinceBirth,
  onOpenEvidence,
}: EmptyStateProps) {
  const copy = UI_COPY[language];
  const [imageError, setImageError] = useState(false);

  return (
    <div className="space-y-5">
      {/* Calm editorial overview card with real generated photograph */}
      <div className="overflow-hidden rounded-2xl border border-border-hairline bg-surface">
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-surface-muted">
          {!imageError ? (
            <img
              src={HERO_IMAGE_PATH}
              alt={copy.emptyImageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-[center_28%]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-teal-soft via-canvas to-surface-muted text-teal-primary">
              <HeartHandshake className="h-10 w-10" aria-hidden="true" />
              <span className="font-display text-lg font-medium text-ink">
                {copy.brand}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/65 to-transparent" />
          <div className="absolute bottom-3 start-4 end-4 text-xs font-medium text-white/95">
            {copy.emptyImageCaption}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink text-balance">
            {copy.emptyTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary max-w-2xl">
            {copy.emptyBody}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-hairline pt-4">
            <div className="inline-flex items-center gap-2 text-xs text-ink-muted">
              <ShieldCheck className="h-4 w-4 text-teal-primary shrink-0" aria-hidden="true" />
              <span>{copy.safetyGuarantee}</span>
            </div>
            <button
              type="button"
              onClick={onOpenEvidence}
              className="text-xs font-semibold text-teal-primary hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              {copy.footerEvidenceLink}
            </button>
          </div>
        </div>
      </div>

      {/* Live preview of the Day 1–42 Risk Window synced with the intake slider */}
      <div className="rounded-2xl border border-border-hairline bg-surface p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-ink">{copy.card2Title}</h3>
          <span className="text-xs text-ink-muted">
            {patient === 'mother' ? copy.mother : copy.newborn} · {copy.dayWord} {daySinceBirth}
          </span>
        </div>
        <RiskWindowBar
          language={language}
          patient={patient}
          daySinceBirth={daySinceBirth}
        />
      </div>
    </div>
  );
}
