import { useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { EVIDENCE_STATS, getLocalizedText, UI_COPY } from '../data/clinicalData';
import type { LanguageCode } from '../types/triage';

interface EvidenceModalProps {
  open: boolean;
  language: LanguageCode;
  onClose: () => void;
}

export function EvidenceModal({ open, language, onClose }: EvidenceModalProps) {
  const copy = UI_COPY[language];
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="evidence-modal-title"
      className="no-print m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-border-hairline bg-surface p-0 text-ink shadow-xl backdrop:bg-ink/45 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border-hairline px-6 py-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-teal-primary shrink-0" aria-hidden="true" />
          <h2 id="evidence-modal-title" className="font-display text-lg font-semibold text-ink">
            {copy.modalTitle}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.modalClose}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[75vh] overflow-y-auto px-6 py-5 space-y-6">
        {/* Global statistics */}
        <section>
          <h3 className="text-sm font-semibold text-ink mb-3">
            Why the First 42 Days Matter Globally
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {EVIDENCE_STATS.map((stat) => (
              <div
                key={stat.metric}
                className="rounded-xl border border-border-hairline bg-canvas p-4"
              >
                <div className="font-mono text-2xl font-semibold tabular-nums text-teal-primary">
                  {stat.metric}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {getLocalizedText(stat.label, language)}
                </p>
                <div className="mt-2 text-[11px] font-medium text-ink-muted">
                  {stat.source}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Hybrid Safety Engine explanation */}
        <section className="border-t border-border-hairline pt-5 space-y-3">
          <h3 className="text-sm font-semibold text-ink">
            Hybrid Safety Engine — Zero-Hallucination Emergency Layer
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-emergency-bg/70 border border-emergency-border p-4">
              <div className="text-xs font-mono font-semibold text-emergency">
                Layer 1 · Deterministic Rules (0 ms)
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink">
                Official WHO 2022 maternal and newborn danger signs run instantaneously in pure rule logic without any AI call. Checking even one sign immediately triggers the crimson Emergency Override and locks final urgency on both client and server.
              </p>
            </div>
            <div className="rounded-xl bg-teal-soft/75 border border-teal-primary/20 p-4">
              <div className="text-xs font-mono font-semibold text-teal-primary">
                Layer 2 · Structured Gemini Clinical Card
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink">
                Interprets free-text symptoms and folk myths in English, French, or Arabic using strict JSON schema output. It generates plain-language guidance, risk-window context, and a hospital-grade English SBAR handoff card — while never being permitted to downgrade a Layer 1 Emergency lock.
              </p>
            </div>
          </div>
        </section>

        {/* Guidelines referenced */}
        <section className="border-t border-border-hairline pt-5">
          <h3 className="text-sm font-semibold text-ink mb-2">
            Primary Clinical Guidelines Referenced
          </h3>
          <ul className="space-y-1.5 text-xs leading-relaxed text-ink-secondary list-disc list-inside">
            <li>WHO Recommendations on Maternal and Newborn Care for a Positive Postnatal Experience (2022).</li>
            <li>WHO Integrated Management of Childhood Illness (IMCI) — Young Infant Danger Signs (0–59 days).</li>
            <li>WHO Recommendations for Prevention and Treatment of Pre-eclampsia and Eclampsia.</li>
            <li>WHO Guide for Integration of Perinatal Mental Health in Maternal and Child Health Services (2022).</li>
          </ul>
        </section>

        <p className="text-xs leading-relaxed text-ink-muted border-t border-border-hairline pt-4">
          {copy.disclaimer}
        </p>
      </div>

      <div className="flex justify-end border-t border-border-hairline px-6 py-3 bg-canvas rounded-b-2xl">
        <button
          type="button"
          onClick={onClose}
          className="min-h-[40px] rounded-lg bg-teal-primary px-5 py-2 text-sm font-medium text-white hover:bg-teal-hover transition-colors cursor-pointer"
        >
          {copy.modalClose}
        </button>
      </div>
    </dialog>
  );
}
