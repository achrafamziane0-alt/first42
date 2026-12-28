import { useMemo, useRef, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Header } from './components/Header';
import { PresetStrip } from './components/PresetStrip';
import { RedFlagBanner } from './components/RedFlagBanner';
import { IntakePanel } from './components/IntakePanel';
import { EmptyState } from './components/EmptyState';
import { TriageResults } from './components/TriageResults';
import { EvidenceModal } from './components/EvidenceModal';
import { UI_COPY } from './data/clinicalData';
import { CLINICAL_PRESETS } from './data/presets';
import {
  clampPostpartumDay,
  enforceSafetyOverride,
  evaluateDangerSigns,
  getTextDirection,
  validateTriageRequest,
} from './utils/triageRules';
import type { LanguageCode, PatientType, PresetCase, TriageResult } from './types/triage';

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [patient, setPatient] = useState<PatientType>('mother');
  const [daySinceBirth, setDaySinceBirth] = useState<number>(4);
  const [checkedDangerSignIds, setCheckedDangerSignIds] = useState<string[]>([]);
  const [symptomText, setSymptomText] = useState<string>('');
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [result, setResult] = useState<TriageResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[language];
  const dir = getTextDirection(language);

  // Layer 1 Deterministic evaluation — updates synchronously in 0ms on every toggle
  const redFlagEval = useMemo(
    () => evaluateDangerSigns(patient, checkedDangerSignIds),
    [patient, checkedDangerSignIds],
  );

  function buildPresetResult(preset: PresetCase, lang: LanguageCode): TriageResult {
    const localized = preset.result[lang];
    return enforceSafetyOverride(
      {
        ...localized,
        patient: preset.patient,
        daySinceBirth: preset.daySinceBirth,
        language: lang,
        source: 'preset',
        presetId: preset.id,
        generatedAtIso: new Date().toISOString(),
      },
      preset.patient,
      preset.checkedDangerSignIds,
    );
  }

  function handleSelectPreset(preset: PresetCase) {
    setPatient(preset.patient);
    setDaySinceBirth(preset.daySinceBirth);
    setCheckedDangerSignIds(preset.checkedDangerSignIds);
    setSymptomText(preset.symptomText[language]);
    setActivePresetId(preset.id);
    setValidationError(null);
    setApiError(null);
    setIsLoading(false);
    setResult(buildPresetResult(preset, language));

    if (window.innerWidth < 1024) {
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  function handleLanguageChange(nextLang: LanguageCode) {
    setLanguage(nextLang);
    // Re-localize active instant preset seamlessly at 0ms
    if (activePresetId) {
      const preset = CLINICAL_PRESETS.find((p) => p.id === activePresetId);
      if (preset) {
        setSymptomText(preset.symptomText[nextLang]);
        setResult(buildPresetResult(preset, nextLang));
      }
    }
  }

  function handlePatientChange(nextPatient: PatientType) {
    if (nextPatient === patient) return;
    setPatient(nextPatient);
    setCheckedDangerSignIds([]);
    setActivePresetId(null);
    setValidationError(null);
    setApiError(null);
  }

  function handleDayChange(nextDay: number) {
    const safeDay = clampPostpartumDay(nextDay);
    setDaySinceBirth(safeDay);
    setActivePresetId(null);
  }

  function handleToggleDangerSign(signId: string) {
    setValidationError(null);
    setActivePresetId(null);
    setCheckedDangerSignIds((prev) =>
      prev.includes(signId) ? prev.filter((id) => id !== signId) : [...prev, signId],
    );
  }

  function handleClearDangerSigns() {
    setCheckedDangerSignIds([]);
    setActivePresetId(null);
  }

  function handleSymptomTextChange(text: string) {
    setSymptomText(text);
    setValidationError(null);
    setActivePresetId(null);
  }

  function handleNewCheck() {
    setPatient('mother');
    setDaySinceBirth(4);
    setCheckedDangerSignIds([]);
    setSymptomText('');
    setActivePresetId(null);
    setResult(null);
    setValidationError(null);
    setApiError(null);
    setIsLoading(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleJumpToSection(sectionId: string) {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function handleSubmit() {
    setValidationError(null);
    setApiError(null);

    const validation = validateTriageRequest({
      patient,
      daySinceBirth,
      language,
      checkedDangerSignIds,
      symptomText,
    });

    if (!validation.valid) {
      setValidationError(
        validation.error === 'EMPTY_INPUT' ? copy.validationError : validation.error || copy.validationError,
      );
      return;
    }

    setIsLoading(true);
    setActivePresetId(null);
    setResult(null);

    if (window.innerWidth < 1024) {
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

    try {
      const response = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient,
          daySinceBirth,
          language,
          checkedDangerSignIds,
          symptomText,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Live triage request failed.');
      }

      // Apply Layer 1 hard lock on the client as well (defense in depth)
      const safeResult = enforceSafetyOverride(data as TriageResult, patient, checkedDangerSignIds);
      setResult(safeResult);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach triage server.';
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div dir={dir} lang={language} className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        language={language}
        onNewCheck={handleNewCheck}
        onOpenEvidence={() => setEvidenceOpen(true)}
        onJumpToSection={handleJumpToSection}
      />

      <main className="print-container mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* 4 One-Click Instant Clinical Presets */}
        <PresetStrip
          language={language}
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
        />

        {/* Deterministic Layer 1 WHO Red-Flag Override Banner (0ms, zero AI) */}
        <RedFlagBanner
          language={language}
          triggeredSigns={redFlagEval.triggeredSigns}
        />

        {/* Responsive 2-column clinical workspace */}
        <div className="print-container grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left column: Intake controls */}
          <div className="no-print lg:col-span-5">
            <IntakePanel
              language={language}
              patient={patient}
              daySinceBirth={daySinceBirth}
              checkedDangerSignIds={checkedDangerSignIds}
              symptomText={symptomText}
              validationError={validationError}
              isLoading={isLoading}
              onLanguageChange={handleLanguageChange}
              onPatientChange={handlePatientChange}
              onDayChange={handleDayChange}
              onToggleDangerSign={handleToggleDangerSign}
              onClearDangerSigns={handleClearDangerSigns}
              onSymptomTextChange={handleSymptomTextChange}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Right column: Empty briefing / Loading / Error / 5 Clinical Cards */}
          <div ref={resultsRef} className="lg:col-span-7 scroll-mt-20">
            {isLoading ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-border-hairline bg-surface p-6 space-y-5"
              >
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full border-2 border-teal-primary border-t-transparent animate-spin shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-ink">
                      {copy.loadingText}
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5">
                      {copy.loadingSubtext}
                    </div>
                  </div>
                </div>
                <div className="space-y-3 pt-2">
                  <div className="h-24 rounded-xl bg-surface-muted/80" />
                  <div className="h-16 rounded-xl bg-surface-muted/60" />
                  <div className="h-28 rounded-xl bg-surface-muted/50" />
                </div>
              </div>
            ) : apiError ? (
              <div
                role="alert"
                className="rounded-2xl border border-emergency-border bg-emergency-bg p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-emergency">
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="text-base font-semibold">{copy.errorTitle}</h2>
                </div>
                <p className="text-sm leading-relaxed text-ink">{apiError}</p>
                {redFlagEval.isRedFlagOverride && (
                  <p className="text-xs font-semibold text-emergency">
                    {copy.redFlagBannerBody}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 min-h-[42px] rounded-lg bg-teal-primary px-4 py-2 text-sm font-medium text-white hover:bg-teal-hover transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.tryAgain}</span>
                </button>
              </div>
            ) : result ? (
              <TriageResults result={result} />
            ) : (
              <EmptyState
                language={language}
                patient={patient}
                daySinceBirth={daySinceBirth}
                onOpenEvidence={() => setEvidenceOpen(true)}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="no-print mt-8 border-t border-border-hairline bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-xs leading-relaxed text-ink-muted max-w-3xl">
            {copy.disclaimer}
          </p>
          <button
            type="button"
            onClick={() => setEvidenceOpen(true)}
            className="text-xs font-semibold text-teal-primary hover:underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
          >
            {copy.footerEvidenceLink}
          </button>
        </div>
      </footer>

      <EvidenceModal
        open={evidenceOpen}
        language={language}
        onClose={() => setEvidenceOpen(false)}
      />
    </div>
  );
}
