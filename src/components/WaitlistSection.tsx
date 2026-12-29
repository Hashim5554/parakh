import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProductCategory, WaitlistEntry } from '../types/parakh';

interface WaitlistSectionProps {
  entries: WaitlistEntry[];
  preselectedCampus?: string;
  onAddEntry: (entry: Omit<WaitlistEntry, 'id' | 'submittedAtIso'>) => WaitlistEntry;
  onClearEntries: () => void;
}

const CAMPUSES = ['LUMS', 'Gulberg', 'Model Town', 'Johar Town'];
const SELLER_CATEGORIES: (ProductCategory | 'All 3 Categories')[] = [
  'All 3 Categories',
  'Earbuds',
  'Fast Chargers',
  'Power Banks',
];

function isValidContact(raw: string): boolean {
  const v = raw.trim();
  return (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
    /^(\+92|0)?3[0-9]{2}[-\s]?[0-9]{7}$/.test(v)
  );
}

export const WaitlistSection: React.FC<WaitlistSectionProps> = ({
  entries,
  preselectedCampus,
  onAddEntry,
}) => {
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [campus, setCampus] = useState(CAMPUSES[0]);
  const [category, setCategory] = useState<ProductCategory | 'All 3 Categories'>(
    'All 3 Categories'
  );
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<WaitlistEntry | null>(null);

  useEffect(() => {
    if (preselectedCampus && CAMPUSES.includes(preselectedCampus)) {
      setCampus(preselectedCampus);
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
        campus,
        category: role === 'seller' ? category : undefined,
      })
    );
    setName('');
    setContact('');
  };

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-100px] top-[-80px] h-96 w-96 rounded-full blur-[120px]"
        style={{ background: 'var(--orb-1)' }}
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold text-[var(--accent-verify-ink)]">
            Early Access
          </p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
            Join the next pilot batch
          </h2>
          {entries.length > 0 && (
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {entries.length} saved locally in browser
            </p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          {confirmed ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="py-6 text-center"
            >
              <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--status-pass-soft)] text-[var(--status-pass)]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
                Spot reserved!
              </h3>
              <p className="tabular-mono mt-1.5 text-sm font-semibold text-[var(--accent-verify-ink)]">
                {confirmed.id} · {confirmed.campus}
              </p>
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="mt-6 inline-flex h-10 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                Add another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Animated Role Switch */}
              <div className="grid grid-cols-2 gap-1 rounded-full bg-[var(--bg-surface-muted)] p-1">
                {(['buyer', 'seller'] as const).map((r) => {
                  const active = role === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`relative z-10 rounded-full py-2.5 text-xs font-bold capitalize transition-colors cursor-pointer ${
                        active
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="waitlist-role-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                        />
                      )}
                      {r === 'buyer' ? 'Student Buyer' : 'Hardware Seller'}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Full name"
                  aria-label="Full name"
                  className="h-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-verify)] focus:outline-none"
                />
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="0300-1234567 or email"
                  aria-label="WhatsApp or email"
                  className="h-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-verify)] focus:outline-none"
                />
              </div>

              <div
                className={`mt-3.5 grid gap-3.5 ${
                  role === 'seller' ? 'sm:grid-cols-2' : ''
                }`}
              >
                <select
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  aria-label="Lahore area"
                  className="h-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent-verify)] focus:outline-none"
                >
                  {CAMPUSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                {role === 'seller' && (
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value as ProductCategory | 'All 3 Categories'
                      )
                    }
                    aria-label="Stock category"
                    className="h-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent-verify)] focus:outline-none"
                  >
                    {SELLER_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {error && (
                <p
                  className="mt-3 text-center text-xs font-semibold text-[var(--status-cancel)]"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-glow-action mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-action)] text-sm font-bold text-[var(--accent-action-ink)] cursor-pointer"
              >
                {role === 'buyer' ? 'Reserve Access' : 'Apply as Seller'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
