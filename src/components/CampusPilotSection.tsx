import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import { CAMPUS_HUBS, formatPkr } from '../data/parakhData';

interface CampusPilotSectionProps {
  onSelectCampusForWaitlist: (campusName: string) => void;
}

export const CampusPilotSection: React.FC<CampusPilotSectionProps> = ({
  onSelectCampusForWaitlist,
}) => {
  const [selectedId, setSelectedId] = useState(CAMPUS_HUBS[0].id);
  const hub = CAMPUS_HUBS.find((h) => h.id === selectedId) ?? CAMPUS_HUBS[0];
  const pct = Math.round((hub.bookedToday / hub.dailyCapacity) * 100);

  return (
    <section
      id="campus-pilot"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-verify-ink)]">
              LUMS &amp; Lahore Areas
            </p>
            <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
              Lahore Pickup Hubs
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 self-start overflow-x-auto rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-1"
            role="tablist"
          >
            {CAMPUS_HUBS.map((h) => {
              const active = h.id === hub.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(h.id)}
                  className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="campus-hub-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                    />
                  )}
                  {h.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={hub.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid gap-6 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 md:grid-cols-12"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="md:col-span-7">
              <p
                className={`text-xs font-semibold ${
                  hub.phase === 'Pilot Active'
                    ? 'text-[var(--status-pass)]'
                    : 'text-[var(--status-warn)]'
                }`}
              >
                {hub.phase} · Pickup{' '}
                {hub.pickupFeePkr === 0 ? 'Free' : formatPkr(hub.pickupFeePkr)}
              </p>
              <h3 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
                {hub.shortName}
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-verify-ink)]" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {hub.deskLocation}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {hub.landmark}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-verify-ink)]" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {hub.weekdayHours}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {hub.sameDayCutoff}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 md:col-span-5">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--text-muted)]">Daily Slots</span>
                  <span className="tabular-mono text-[var(--text-primary)]">
                    {hub.bookedToday}/{hub.dailyCapacity}
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--bg-surface-muted)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--accent-verify)] to-[var(--status-pass)]"
                  />
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[var(--status-pass)]">
                  <ShieldCheck className="h-4 w-4" />
                  {hub.warrantyWindow}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCampusForWaitlist(hub.shortName)}
                className="btn-glow-action inline-flex h-11 w-full items-center justify-center rounded-full bg-[var(--accent-action)] text-xs font-bold text-[var(--accent-action-ink)] cursor-pointer"
              >
                {hub.phase === 'Pilot Active'
                  ? `Join ${hub.shortName}`
                  : `Unlock ${hub.shortName}`}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
