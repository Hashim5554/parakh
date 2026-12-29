import React from 'react';
import { Check, X } from 'lucide-react';

const ROWS = [
  { label: 'Before paying', old: 'Stock photos', now: 'Real unit proof' },
  { label: 'Wattage / cells', old: 'Unverified claims', now: 'Bench tested' },
  { label: 'If defective', old: '14-day return loop', now: 'Cancel for Rs. 0' },
  { label: 'Warranty', old: 'Ghost sellers', now: '7-day Lahore desk' },
];

export const ComparisonSection: React.FC = () => {
  return (
    <section
      id="comparison"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold tracking-[-0.03em] text-[var(--ink)]">
            Daraz vs. PARAKH.
          </h2>
        </div>

        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <p className="text-sm font-medium text-[var(--ink-3)] sm:col-span-4">
                {row.label}
              </p>
              <p className="inline-flex items-center gap-2 text-sm text-[var(--ink-3)] line-through decoration-white/20 sm:col-span-4">
                <X className="h-3.5 w-3.5 text-[var(--no)]" />
                {row.old}
              </p>
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] sm:col-span-4">
                <Check className="h-3.5 w-3.5 text-[var(--ok)]" />
                {row.now}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
