import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Search, X } from 'lucide-react';
import { formatPkr } from '../data/parakhData';
import {
  DecisionRecord,
  ProductCategory,
  VerifiedProduct,
} from '../types/parakh';
import { SafeImage } from './SafeImage';

interface ProofCatalogSectionProps {
  products: VerifiedProduct[];
  decisions: Record<string, DecisionRecord>;
  onOpenProof: (product: VerifiedProduct) => void;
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
  lookupInputRef,
}) => {
  const [category, setCategory] = useState<'All' | ProductCategory>('All');
  const [query, setQuery] = useState('');

  const trimmed = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return products.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!trimmed) return true;
      return (
        item.tagId.toLowerCase().includes(trimmed) ||
        item.name.toLowerCase().includes(trimmed) ||
        item.campusDesk.toLowerCase().includes(trimmed)
      );
    });
  }, [products, category, trimmed]);

  return (
    <section
      id="items"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.03em] text-[var(--ink)]">
            Tested today.
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Underline search */}
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-0 h-3.5 w-3.5 text-[var(--ink-3)]" />
              <input
                ref={lookupInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="PRK-LHR-0842"
                aria-label="Search Tag ID"
                className="mono h-9 w-48 border-b border-[var(--line-strong)] bg-transparent pl-6 text-xs text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--ink)] focus:outline-none"
              />
            </div>

            {/* Underline category filter */}
            <div className="flex items-center gap-5">
              {CATEGORIES.map((c) => {
                const active = category === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setCategory(c.value)}
                    className={`relative pb-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active ? 'text-[var(--ink)]' : 'text-[var(--ink-3)] hover:text-[var(--ink-2)]'
                    }`}
                  >
                    {c.label}
                    {active && (
                      <motion.span
                        layoutId="items-underline"
                        className="absolute inset-x-0 bottom-0 h-px bg-[var(--ink)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-14 border-t border-[var(--line)] py-16 text-center">
            <p className="text-sm text-[var(--ink-2)]">No match for &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="press mt-4 text-xs font-medium text-[var(--ink)] underline underline-offset-4 cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const decision = decisions[item.tagId];
              return (
                <article
                  key={item.tagId}
                  onClick={() => onOpenProof(item)}
                  className="group flex h-full flex-col cursor-pointer"
                >
                  <div className="card-media card-frame relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-media)] transition-colors duration-300">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition || 'center center'}
                      className="h-full w-full"
                    />
                    {decision && (
                      <span
                        className={`mono absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-medium backdrop-blur-md ${
                          decision.status === 'released'
                            ? 'text-[var(--ok)]'
                            : 'text-[var(--no)]'
                        }`}
                      >
                        {decision.status === 'released' ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <X className="h-3 w-3" />
                        )}
                        {decision.status === 'released' ? 'Paid' : 'Canceled'}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="text-[15px] font-semibold tracking-tight text-[var(--ink)] group-hover:underline underline-offset-4 decoration-white/30">
                      {item.name}
                    </h3>
                    <span className="mono shrink-0 text-sm font-medium text-[var(--ink)]">
                      {formatPkr(item.pricePkr)}
                    </span>
                  </div>

                  <p className="mono mt-1 text-[11px] text-[var(--ink-3)]">
                    {item.tagId} · {item.campusDesk} · {item.headlineMetric}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
