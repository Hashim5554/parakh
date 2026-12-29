import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WaitlistEntry } from '../types/parakh';

interface WaitlistSectionProps {
  entries: WaitlistEntry[];
  preselectedCampus?: string;
  onAddEntry: (entry: Omit<WaitlistEntry, 'id' | 'submittedAtIso'>) => WaitlistEntry;
  onClearEntries: () => void;
}

const AREAS = ['LUMS', 'Gulberg', 'Model Town', 'Johar Town'];

function isValidContact(raw: string): boolean {
  const v = raw.trim();
  return (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
    /^(\+92|0)?3[0-9]{2}[-\s]?[0-9]{7}$/.test(v)
  );
}

export const WaitlistSection: React.FC<WaitlistSectionProps> = ({
  preselectedCampus,
  onAddEntry,
}) => {
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [area, setArea] = useState(AREAS[0]);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<WaitlistEntry | null>(null);

  useEffect(() => {
    if (preselectedCampus && AREAS.includes(preselectedCampus)) {
      setArea(preselectedCampus);
      setConfirmed(null);
    }
  }, [preselectedCampus]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Enter your name.');
      return;
    }
    if (!isValidContact(contact)) {
      setError('Enter a valid email or 03XX number.');
      return;
    }
    setError('');
    setConfirmed(
      onAddEntry({
        role,
        name: name.trim(),
        contact: contact.trim(),
        campus: area,
      })
    );
    setName('');
    setContact('');
  };

  return (
    <section
      id="join"
      className="border-b border-[var(--line)] bg-[var(--bg)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-3)]">
            Early Access
          </p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.04em] text-[var(--ink)]">
            Join the next batch.
          </h2>
        </div>

        {confirmed ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 border-t border-[var(--line)] pt-10 text-center"
          >
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ok-soft)] text-[var(--ok)]">
              <Check className="h-5 w-5" />
            </div>
            <p className="mt-4 text-lg font-semibold text-[var(--ink)]">
              Reserved — {confirmed.campus}
            </p>
            <p className="mono mt-1 text-xs text-[var(--ink-3)]">
              {confirmed.id}
            </p>
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="mt-6 text-xs font-medium text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer"
            >
              Add another
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-6">
            <div className="flex justify-center gap-8 border-b border-[var(--line)]">
              {(['buyer', 'seller'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`relative pb-3 text-sm font-medium capitalize transition-colors cursor-pointer ${
                    role === r ? 'text-[var(--ink)]' : 'text-[var(--ink-3)] hover:text-[var(--ink-2)]'
                  }`}
                >
                  {r}
                  {role === r && (
                    <motion.span
                      layoutId="join-role-line"
                      className="absolute inset-x-0 bottom-0 h-px bg-[var(--ink)]"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Full name"
                aria-label="Full name"
                className="h-12 border-b border-[var(--line-strong)] bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--ink)] focus:outline-none"
              />
              <input
                type="text"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (error) setError('');
                }}
                placeholder="0300-1234567 or email"
                aria-label="Phone or email"
                className="h-12 border-b border-[var(--line-strong)] bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus:border-[var(--ink)] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                aria-label="Lahore area"
                className="h-11 border-b border-[var(--line-strong)] bg-[var(--bg)] pr-6 text-sm text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
              >
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--btn-bg)] px-8 text-sm font-semibold text-[var(--btn-ink)] transition-colors hover:bg-[var(--btn-bg-hover)] cursor-pointer"
              >
                Join Waitlist
              </button>
            </div>

            {error && (
              <p className="text-xs font-medium text-[var(--no)]" role="alert">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
