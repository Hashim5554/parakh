import React, { useEffect, useState } from 'react';
import { ClipboardCheck, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { THEME_OPTIONS, ThemeId } from '../data/parakhData';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenTracker: () => void;
  decisionCount: number;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

const LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Items', href: '#items' },
  { label: 'Lahore', href: '#lahore' },
  { label: 'Join', href: '#join' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDemo,
  onOpenTracker,
  decisionCount,
  theme,
  onThemeChange,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-nav)] backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <a href="#top" aria-label="PARAKH home">
            <BrandLogo variant="header" />
          </a>
          <span className="hidden select-none border-l border-[var(--line)] pl-2.5 text-[9px] font-medium tracking-wide text-[var(--ink-3)] sm:inline">
            made by Hashim
          </span>
        </div>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex shrink-0">
          {/* Theme switcher */}
          <div
            role="radiogroup"
            aria-label="Theme"
            className="flex items-center gap-1 rounded-full border border-[var(--line)] p-1"
          >
            {THEME_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={theme === t.id}
                aria-label={`${t.label} theme`}
                onClick={() => onThemeChange(t.id)}
                className={`press flex h-6 w-6 items-center justify-center rounded-full cursor-pointer ${
                  theme === t.id
                    ? 'ring-2 ring-[var(--focus-ring)] ring-offset-2 ring-offset-[var(--bg-nav)]'
                    : 'opacity-50 hover:opacity-90'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: t.swatch }}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenTracker}
            aria-label={`Saved decisions (${decisionCount})`}
            className="press inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--line-strong)] px-3 text-xs font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] hover:border-white/35 cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span className="mono">{decisionCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenDemo}
            className="press inline-flex h-8 items-center rounded-full bg-[var(--btn-bg)] px-4 text-xs font-semibold text-[var(--btn-ink)] transition-colors hover:bg-[var(--btn-bg-hover)] whitespace-nowrap cursor-pointer"
          >
            Watch Demo
          </button>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <div
            role="radiogroup"
            aria-label="Theme"
            className="flex items-center gap-1 rounded-full border border-[var(--line)] p-1"
          >
            {THEME_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={theme === t.id}
                aria-label={`${t.label} theme`}
                onClick={() => onThemeChange(t.id)}
                className={`flex h-6 w-6 items-center justify-center rounded-full cursor-pointer ${
                  theme === t.id
                    ? 'ring-2 ring-[var(--focus-ring)]'
                    : 'opacity-50'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: t.swatch }}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onOpenTracker}
            aria-label={`Decisions (${decisionCount})`}
            className="press inline-flex h-9 items-center gap-1 rounded-full border border-[var(--line)] px-2.5 text-xs text-[var(--ink)] cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span className="mono">{decisionCount}</span>
          </button>
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            aria-label="Toggle menu"
            className="press inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-4 sm:hidden">
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink-2)] hover:text-[var(--ink)]"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenDemo();
            }}
            className="press mt-3 flex h-10 w-full items-center justify-center rounded-full bg-[var(--btn-bg)] text-sm font-semibold text-[var(--btn-ink)] cursor-pointer"
          >
            Watch Demo
          </button>
        </div>
      )}
    </header>
  );
};
