import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardCheck,
  Play,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { formatPkr } from '../data/parakhData';
import {
  DecisionRecord,
  ProductCategory,
  VerifiedProduct,
} from '../types/parakh';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

interface ProofCatalogSectionProps {
  products: VerifiedProduct[];
  decisions: Record<string, DecisionRecord>;
  onOpenProof: (product: VerifiedProduct) => void;
  onOpenTracker: () => void;
  lookupInputRef: React.RefObject<HTMLInputElement | null>;
}

const CATEGORIES: { value: 'All' | ProductCategory; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Earbuds', label: 'Earbuds' },
  { value: 'Fast Chargers', label: 'Chargers' },
  { value: 'Power Banks', label: 'Power Banks' },
];

export const ProofCatalogSection: React.FC<ProofCatalogSectionProps> = ({
  products,
  decisions,
  onOpenProof,
  onOpenTracker,
  lookupInputRef,
}) => {
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return products.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      if (!catOk) return false;
      if (!trimmed) return true;
      return (
        item.tagId.toLowerCase().includes(trimmed) ||
        item.name.toLowerCase().includes(trimmed) ||
        item.campusDesk.toLowerCase().includes(trimmed)
      );
    });
  }, [products, category, trimmed]);

  const exactMatch = useMemo(() => {
    if (!trimmed) return null;
    return products.find((p) => p.tagId.toLowerCase() === trimmed) ?? null;
  }, [products, trimmed]);

  const decisionCount = Object.keys(decisions).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (exactMatch) onOpenProof(exactMatch);
    else if (filtered.length === 1) onOpenProof(filtered[0]);
  };

  return (
    <section
      id="live-proof"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-verify-ink)]">
              Verified Batch
            </p>
            <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
              Pick a tagged unit
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenTracker}
            className="inline-flex h-11 items-center gap-2 self-start whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-verify)] cursor-pointer md:self-auto"
          >
            <ClipboardCheck className="h-4 w-4 text-[var(--accent-verify-ink)]" />
            My Decisions
            <span className="tabular-mono rounded-full bg-[var(--accent-verify-soft)] px-2 py-0.5 text-[var(--accent-verify-ink)]">
              {decisionCount}
            </span>
          </button>
        </div>

        {/* Minimal Search + Animated Category Tabs */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={handleSubmit}
            className="relative flex w-full items-center lg:max-w-sm"
          >
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[var(--text-muted)]" />
            <input
              ref={lookupInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Tag ID (PRK-LHR-0842)"
              aria-label="Search Tag ID or item"
              className="tabular-mono h-12 w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] pl-11 pr-20 text-sm text-[var(--text-primary)] placeholder:font-sans placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-verify)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!exactMatch && filtered.length !== 1}
              className="absolute right-1.5 inline-flex h-9 items-center rounded-full bg-[var(--accent-action)] px-4 text-xs font-bold text-[var(--accent-action-ink)] transition-opacity disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              Open
            </button>
          </form>

          <div
            className="inline-flex items-center gap-1 self-start overflow-x-auto rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1 lg:self-auto"
            role="tablist"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.value)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-16 text-center">
            <Search className="h-8 w-8 text-[var(--text-muted)]" />
            <p className="mt-3 text-base font-semibold text-[var(--text-primary)]">
              No unit matches &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent-action)] px-5 text-xs font-bold text-[var(--accent-action-ink)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Show all
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => {
              const decision = decisions[item.tagId];
              return (
                <motion.div
                  key={item.tagId}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltCard maxTilt={7} className="rounded-3xl">
                    <article
                      onClick={() => onOpenProof(item)}
                      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_26px_60px_-20px_var(--accent-verify-glow)] cursor-pointer"
                      style={{ boxShadow: 'var(--shadow-card)' }}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--bg-media)]">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          objectPosition={item.imagePosition || 'center center'}
                          className="h-full w-full"
                          imgClassName="transition-transform duration-500 group-hover:scale-110"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                        />

                        {/* Hover Play Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-md">
                            <Play className="ml-0.5 h-5 w-5 fill-white" />
                          </span>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 text-white">
                          <span className="tabular-mono text-[11px] font-semibold text-white/95">
                            {item.tagId}
                          </span>
                          <span className="text-[11px] font-medium text-sky-200">
                            {item.campusDesk}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
                        <h3 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                          {item.name}
                        </h3>
                        <p className="tabular-mono mt-1 text-xs font-medium text-[var(--accent-verify-ink)]">
                          {item.headlineMetric}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                          <div>
                            <p className="tabular-mono text-lg font-bold text-[var(--text-primary)]">
                              {formatPkr(item.pricePkr)}
                            </p>
                            {decision && (
                              <p
                                className={`mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold ${
                                  decision.status === 'released'
                                    ? 'text-[var(--status-pass)]'
                                    : 'text-[var(--status-cancel)]'
                                }`}
                              >
                                {decision.status === 'released' ? (
                                  <CheckCircle2 className="h-3 w-3" />
                                ) : (
                                  <XCircle className="h-3 w-3" />
                                )}
                                {decision.status === 'released'
                                  ? 'Paid'
                                  : 'Canceled'}
                              </p>
                            )}
                          </div>

                          <span className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-action)] px-4 text-xs font-bold text-[var(--accent-action-ink)] transition-transform duration-200 group-hover:scale-105">
                            <Play className="h-3 w-3 fill-current" />
                            Demo
                          </span>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
