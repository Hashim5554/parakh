import React from 'react';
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
    <footer className="bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <a href="#top" aria-label="PARAKH home">
          <BrandLogo variant="header" />
        </a>

        <p className="text-xs text-[var(--ink-3)]">LUMS · Lahore</p>

        <div className="flex items-center gap-5 text-xs text-[var(--ink-3)]">
          <button
            type="button"
            onClick={onReplayIntro}
            className="transition-colors hover:text-[var(--ink)] cursor-pointer"
          >
            Replay intro
          </button>
          <button
            type="button"
            onClick={onResetDemoData}
            className="transition-colors hover:text-[var(--ink)] cursor-pointer"
          >
            Reset demo
          </button>
        </div>
      </div>
    </footer>
  );
};
