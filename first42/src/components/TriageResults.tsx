import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  Printer,
  Scale,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { UI_COPY } from '../data/clinicalData';
import { formatSbarForCopy } from '../utils/triageRules';
import { RiskWindowBar } from './RiskWindowBar';
import type { LanguageCode, TriageResult } from '../types/triage';

interface TriageResultsProps {
  result: TriageResult;
}

const LIVE_CLINICAL_LABEL: Record<LanguageCode, string> = {
  en: 'Live Clinical Triage',
  fr: 'Triage clinique en direct',
  ar: 'فرز سريري مباشر',
};

export function TriageResults({ result }: TriageResultsProps) {
  const copy = UI_COPY[result.language];
  const [copied, setCopied] = useState(false);

  const urgencyMeta =
    result.urgency === 'EMERGENCY'
      ? {
          label: copy.urgencyEmergency,
          Icon: ShieldAlert,
          bgClass: 'bg-emergency-bg',
          borderClass: 'border-emergency-border',
          textClass: 'text-emergency',
          badgeBg: 'bg-emergency text-white',
        }
      : result.urgency === 'URGENT'
        ? {
            label: copy.urgencyUrgent,
            Icon: Clock,
            bgClass: 'bg-urgent-bg',
            borderClass: 'border-urgent-border',
            textClass: 'text-urgent',
            badgeBg: 'bg-urgent text-white',
          }
        : {
            label: copy.urgencyRoutine,
            Icon: CheckCircle2,
            bgClass: 'bg-routine-bg',
            borderClass: 'border-routine-border',
            textClass: 'text-routine',
            badgeBg: 'bg-routine text-white',
          };

  const UrgencyIcon = urgencyMeta.Icon;

  async function handleCopySbar() {
    const text = formatSbarForCopy(result);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }

  function handlePrint() {
    window.print();
  }

  const sourceLabel =
    result.source === 'preset'
      ? copy.instantPresetLabel
      : LIVE_CLINICAL_LABEL[result.language];

  return (
    <div className="space-y-5 animate-fade-in" data-testid="triage-results">
      {/* Unboxed assessment provenance line */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-teal-primary">{sourceLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{result.patient === 'mother' ? copy.mother : copy.newborn}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {copy.dayWord} {result.daySinceBirth} / 42
          </span>
          {result.lockedByRedFlag && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-emergency">
                {copy.redFlagLockedBadge}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Card 1: Triage Verdict */}
      <article
        className={`no-print rounded-2xl border p-5 sm:p-6 ${urgencyMeta.borderClass} ${urgencyMeta.bgClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-ink-secondary">
            01. {copy.card1Title}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold tracking-tight ${urgencyMeta.badgeBg}`}
          >
            <UrgencyIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{urgencyMeta.label}</span>
          </span>
        </div>

        <h2 className="mt-3 font-display text-xl sm:text-2xl font-semibold leading-snug tracking-tight text-ink text-balance">
          {result.headline}
        </h2>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
          {result.plainExplanation}
        </p>

        {result.immediateNextSteps.length > 0 && (
          <div className="mt-5 border-t border-ink/10 pt-4">
            <h3 className="text-xs font-semibold text-ink mb-2.5">
              {copy.nextStepsTitle}
            </h3>
            <ol className="space-y-2">
              {result.immediateNextSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface text-[11px] font-mono font-semibold text-ink border border-ink/15 tabular-nums">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </article>

      {/* Card 2: Day 1–42 Risk Window Bar */}
      <article className="no-print rounded-2xl border border-border-hairline bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-ink">
            02. {copy.card2Title}
          </h3>
        </div>
        <RiskWindowBar
          language={result.language}
          patient={result.patient}
          daySinceBirth={result.daySinceBirth}
          clinicalNoteOverride={result.timingClinicalNote}
        />
      </article>

      {/* Card 3: Myth vs. Clinical Reality */}
      {result.mythVsReality.realityExplanation && (
        <article className="no-print rounded-2xl border border-border-hairline bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink mb-4">
            <Scale className="h-4 w-4 text-teal-primary shrink-0" aria-hidden="true" />
            <h3>03. {copy.card3Title}</h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-surface-muted/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted mb-1.5">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.mythTitle}</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-ink">
                {result.mythVsReality.mythTitle || '—'}
              </p>
            </div>
            <div className="rounded-xl bg-teal-soft/75 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-primary mb-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.realityTitle}</span>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                {result.mythVsReality.realityExplanation}
              </p>
            </div>
          </div>
        </article>
      )}

      {/* Card 4: Hospital-Grade SBAR Handoff Card (printable target) */}
      <article className="print-sbar-card rounded-2xl border border-ink/20 bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-border-hairline pb-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Stethoscope className="h-4 w-4 text-teal-primary shrink-0" aria-hidden="true" />
              <h3>04. {copy.card4Title}</h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted max-w-lg">
              {copy.sbarSubtitle}
            </p>
          </div>

          <div className="no-print flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopySbar}
              className="inline-flex items-center gap-1.5 min-h-[40px] rounded-lg bg-teal-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-hover transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.copiedSbar}</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.copySbar}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 min-h-[40px] rounded-lg border border-border-hairline bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-muted transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.printPdf}</span>
            </button>
          </div>
        </div>

        {/* Always LTR clinical English SBAR block for direct ER/midwife handoff */}
        <div dir="ltr" className="mt-4 space-y-3 text-left">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-ink-muted border-b border-border-hairline pb-2.5">
            <span className="font-semibold text-ink">
              {result.patient === 'mother' ? 'PATIENT: POSTPARTUM MOTHER' : 'PATIENT: NEWBORN INFANT'}
            </span>
            <span aria-hidden="true">·</span>
            <span>DAY {result.daySinceBirth} / 42</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                result.urgency === 'EMERGENCY'
                  ? 'font-semibold text-emergency'
                  : result.urgency === 'URGENT'
                    ? 'font-semibold text-urgent'
                    : 'font-semibold text-routine'
              }
            >
              {result.urgency}
            </span>
            {result.lockedByRedFlag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-emergency">
                  RED-FLAG LOCK ({result.triggeredSignIds.join(', ')})
                </span>
              </>
            )}
          </div>

          <dl className="divide-y divide-border-hairline">
            <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4">
              <dt className="text-xs font-mono font-semibold text-teal-primary">
                S · Situation
              </dt>
              <dd className="text-sm leading-relaxed text-ink">
                {result.sbar.situation}
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4">
              <dt className="text-xs font-mono font-semibold text-teal-primary">
                B · Background
              </dt>
              <dd className="text-sm leading-relaxed text-ink">
                {result.sbar.background}
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4">
              <dt className="text-xs font-mono font-semibold text-teal-primary">
                A · Assessment
              </dt>
              <dd className="text-sm leading-relaxed text-ink">
                {result.sbar.assessment}
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4">
              <dt className="text-xs font-mono font-semibold text-teal-primary">
                R · Recommendation
              </dt>
              <dd className="text-sm leading-relaxed text-ink">
                {result.sbar.recommendation}
              </dd>
            </div>
          </dl>
        </div>

        {/* Translated key points when French or Arabic is chosen */}
        {result.language !== 'en' &&
          Array.isArray(result.sbar.translatedKeyPoints) &&
          result.sbar.translatedKeyPoints.length > 0 && (
            <div className="mt-4 rounded-xl bg-surface-muted/70 p-4">
              <div className="text-xs font-semibold text-ink-secondary mb-2">
                {copy.sbarKeyPointsLabel}
              </div>
              <ul className="space-y-1.5 text-sm leading-relaxed text-ink list-disc list-inside">
                {result.sbar.translatedKeyPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          )}

        {/* Print-only footer disclaimer */}
        <p className="hidden print-only mt-4 pt-3 border-t border-ink/20 text-[11px] text-ink-muted">
          {copy.disclaimer}
        </p>
      </article>

      {/* Card 5: Evidence & Clinical Alignment */}
      <article className="no-print rounded-2xl border border-border-hairline bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink mb-1">
          <BookOpen className="h-4 w-4 text-teal-primary shrink-0" aria-hidden="true" />
          <h3>05. {copy.card5Title}</h3>
        </div>
        <p className="text-xs text-ink-muted mb-4">{copy.evidenceSubtitle}</p>

        <ul className="divide-y divide-border-hairline">
          {result.evidenceCitations.map((citation, idx) => (
            <li key={idx} className="py-3 first:pt-0 last:pb-0">
              <div className="text-sm font-semibold text-ink">{citation.source}</div>
              <div className="text-xs font-medium text-teal-primary mt-0.5">
                {citation.section}
              </div>
              <p className="text-xs leading-relaxed text-ink-secondary mt-1">
                {citation.relevance}
              </p>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
