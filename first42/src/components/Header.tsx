import { UI_COPY } from '../data/clinicalData';
import type { LanguageCode } from '../types/triage';

interface HeaderProps {
  language: LanguageCode;
  onNewCheck: () => void;
  onOpenEvidence: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function Header({ language, onNewCheck, onOpenEvidence, onJumpToSection }: HeaderProps) {
  const copy = UI_COPY[language];

  return (
    <header className="no-print sticky top-0 z-30 border-b border-border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark text element */}
        <button
          type="button"
          onClick={() => onJumpToSection('top')}
          className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-primary"
        >
          {copy.brand}
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-secondary"
        >
          <button
            type="button"
            onClick={() => onJumpToSection('presets-section')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-primary"
          >
            {copy.navTriage}
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('danger-signs-section')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-primary"
          >
            {copy.navDangerSigns}
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('risk-timeline-section')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-primary"
          >
            {copy.navTimeline}
          </button>
          <button
            type="button"
            onClick={onOpenEvidence}
            className="whitespace-nowrap shrink-0 py-1 hover:text-ink hover:underline underline-offset-4 decoration-border-hairline transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-primary"
          >
            {copy.navEvidence}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNewCheck}
            className="min-h-[38px] rounded-lg bg-teal-primary px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-teal-hover transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
          >
            {copy.newCheck}
          </button>
        </div>
      </div>
    </header>
  );
}
