import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, Menu, Play, X } from 'lucide-react';
import { ThemeId } from '../types/parakh';
import { BrandLogo } from './BrandLogo';
import { ThemeSwitcher } from './ThemeSwitcher';

interface NavbarProps {
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  onOpenDemo: () => void;
  onOpenTracker: () => void;
  decisionCount: number;
}

const NAV_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Items', href: '#live-proof' },
  { label: 'Compare', href: '#comparison' },
  { label: 'Pilot', href: '#campus-pilot' },
  { label: 'Join', href: '#waitlist' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onThemeChange,
  onOpenDemo,
  onOpenTracker,
  decisionCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03]"
            aria-label="PARAKH home"
          >
            <BrandLogo variant="header" />
          </a>
          <span
            className="hidden select-none border-l border-[var(--border-subtle)] pl-2.5 text-[9px] font-medium tracking-wide text-[var(--text-muted)] opacity-65 sm:inline"
            aria-label="Made by Hashim"
          >
            made by Hashim
          </span>
        </div>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[var(--accent-verify)] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex shrink-0">
          <ThemeSwitcher theme={theme} onThemeChange={onThemeChange} />

          <button
            type="button"
            onClick={onOpenTracker}
            aria-label={`Decision tracker (${decisionCount})`}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-verify)] cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-[var(--accent-verify-ink)]" />
            <span className="tabular-mono">{decisionCount}</span>
          </button>

          <button
            type="button"
            onClick={onOpenDemo}
            className="btn-glow-action inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-action)] px-4 text-xs font-bold text-[var(--accent-action-ink)] cursor-pointer"
          >
            <Play className="h-3 w-3 fill-current" />
            Watch Demo
          </button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 sm:hidden shrink-0">
          <button
            type="button"
            onClick={onOpenTracker}
            aria-label={`Decision tracker (${decisionCount})`}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <ClipboardCheck className="h-3.5 w-3.5 text-[var(--accent-verify-ink)]" />
            <span className="tabular-mono">{decisionCount}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 sm:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex justify-center border-t border-[var(--border-subtle)] pt-4">
            <ThemeSwitcher
              theme={theme}
              onThemeChange={onThemeChange}
              layoutId="parakh-theme-pill-mobile"
              compact
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenDemo();
            }}
            className="btn-glow-action mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-action)] text-sm font-bold text-[var(--accent-action-ink)]"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch Demo
          </button>
        </div>
      )}
    </motion.header>
  );
};
