import React from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onResetDemoData: () => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onResetDemoData,
  onReplayIntro,
}) => {
  return (
    <footer className="bg-[var(--bg-surface-muted)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <a href="#top" aria-label="PARAKH home">
          <BrandLogo variant="header" />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[var(--text-secondary)]">
          <a href="#demo" className="hover:text-[var(--text-primary)]">
            Demo
          </a>
          <a href="#live-proof" className="hover:text-[var(--text-primary)]">
            Items
          </a>
          <a href="#comparison" className="hover:text-[var(--text-primary)]">
            Compare
          </a>
          <a href="#campus-pilot" className="hover:text-[var(--text-primary)]">
            Lahore Hubs
          </a>
          <a href="#waitlist" className="hover:text-[var(--text-primary)]">
            Join
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-verify-ink)] cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Replay intro
          </button>
          <button
            type="button"
            onClick={onResetDemoData}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset demo
          </button>
        </div>
      </div>
    </footer>
  );
};
