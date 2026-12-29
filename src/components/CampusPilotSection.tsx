import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CAMPUS_HUBS, formatPkr } from '../data/parakhData';

interface CampusPilotSectionProps {
  onSelectCampusForWaitlist: (name: string) => void;
}

export const CampusPilotSection: React.FC<CampusPilotSectionProps> = ({
  onSelectCampusForWaitlist,
}) => {
  const [selectedId, setSelectedId] = useState(CAMPUS_HUBS[0].id);
  const hub = CAMPUS_HUBS.find((h) => h.id === selectedId) ?? CAMPUS_HUBS[0];
  const pct = Math.round((hub.bookedToday / hub.dailyCapacity) * 100);

  return (
    <section
      id="lahore"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
              Lahore Hubs
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold tracking-[-0.035em] text-[var(--ink)]">
              LUMS &amp; city pickup.
            </h2>
          </div>

          <div className="flex items-center gap-6 overflow-x-auto">
            {CAMPUS_HUBS.map((h) => {
              const active = h.id === hub.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setSelectedId(h.id)}
                  className={`relative pb-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-[var(--ink)]' : 'text-[var(--ink-3)] hover:text-[var(--ink-2)]'
                  }`}
                >
                  {h.shortName}
                  {active && (
                    <motion.span
                      layoutId="lahore-hub-line"
                      className="absolute inset-x-0 bottom-0 h-px bg-[var(--ink)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={hub.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-10 grid gap-8 border-t border-[var(--line)] pt-8 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-4">
              <p className="mono text-[11px] text-[var(--ok)]">
                {hub.phase}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-[var(--ink)]">
                {hub.shortName}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-2)]">{hub.deskLocation}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs md:col-span-5">
              <div>
                <p className="text-[var(--ink-3)]">Hours</p>
                <p className="mt-1 font-medium text-[var(--ink)]">
                  {hub.weekdayHours}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-3)]">Pickup Fee</p>
                <p className="mono mt-1 font-medium text-[var(--ink)]">
                  {hub.pickupFeePkr === 0 ? 'Rs. 0' : formatPkr(hub.pickupFeePkr)}
                </p>
              </div>
              <div className="col-span-2">
                <div className="flex justify-between text-[var(--ink-3)]">
                  <span>Slots today</span>
                  <span className="mono text-[var(--ink)]">
                    {hub.bookedToday} / {hub.dailyCapacity}
                  </span>
                </div>
                <div className="mt-2 h-[2px] w-full bg-[var(--line-strong)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-[var(--ink)]"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-3 md:text-right">
              <button
                type="button"
                onClick={() => onSelectCampusForWaitlist(hub.shortName)}
                className="inline-flex h-11 items-center rounded-full bg-[var(--btn-bg)] px-6 text-xs font-semibold text-[var(--btn-ink)] transition-colors hover:bg-[var(--btn-bg-hover)] cursor-pointer"
              >
                Join {hub.shortName}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
