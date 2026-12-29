import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import { TiltCard } from './TiltCard';

const DARAZ_POINTS = [
  'Stock photos & copied reviews',
  'Pay before testing',
  'Fake wattage surprises',
  '14-day return headaches',
];

const PARAKH_POINTS = [
  'Real bench demo of your unit',
  'Pay only after watching',
  'Verified watts, audio & cells',
  'Cancel instantly for Rs. 0',
];

export const ComparisonSection: React.FC = () => {
  return (
    <section
      id="comparison"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-xs font-semibold text-[var(--accent-verify-ink)]">
            Why Switch
          </p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
            Guessing vs. knowing
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <TiltCard maxTilt={5}>
              <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 opacity-90">
                <p className="text-xs font-semibold text-[var(--status-cancel)]">
                  Traditional COD
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
                  Daraz Roulette
                </h3>
                <ul className="mt-6 space-y-4">
                  {DARAZ_POINTS.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-3 text-sm font-medium text-[var(--text-secondary)]"
                    >
                      <XCircle className="h-5 w-5 shrink-0 text-[var(--status-cancel)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>

          {/* PARAKH */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <TiltCard maxTilt={7}>
              <div
                className="relative h-full overflow-hidden rounded-3xl border border-[var(--accent-verify)] bg-[var(--bg-surface)] p-8"
                style={{
                  boxShadow: '0 24px 60px -22px var(--accent-verify-glow)',
                }}
              >
                <p className="text-xs font-semibold text-[var(--status-pass)]">
                  Pre-Payment Proof
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
                  PARAKH Verified
                </h3>
                <ul className="mt-6 space-y-4">
                  {PARAKH_POINTS.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-3 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--status-pass)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
