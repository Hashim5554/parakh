import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ShieldCheck, TrendingUp } from 'lucide-react';
import { CATEGORY_ECONOMICS, formatPkr } from '../data/parakhData';
import { ProductCategory } from '../types/parakh';

const CAT_LIST: ProductCategory[] = [
  'Earbuds',
  'Fast Chargers',
  'Power Banks',
];

const GUARANTEES = [
  {
    title: '1 Campus · 3 Products',
    text: 'Scale only after fees cover testing costs.',
  },
  {
    title: '7-Day Desk Warranty',
    text: 'Swap faulty items right on campus.',
  },
  {
    title: 'Zero Bad Sellers',
    text: 'Repeat-fault sellers removed automatically.',
  },
];

export const TrustEconomicsSection: React.FC = () => {
  const [cat, setCat] = useState<ProductCategory>('Earbuds');
  const [price, setPrice] = useState(CATEGORY_ECONOMICS['Earbuds'].defaultPricePkr);
  const [orders, setOrders] = useState(120);

  const preset = CATEGORY_ECONOMICS[cat];
  const fee = preset.baseFeePkr + Math.round((price * preset.commissionPct) / 100);
  const payout = Math.max(0, price - fee);
  const surplus = (fee - preset.labCostPkr) * orders;

  return (
    <section
      id="guarantees"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: 3 crisp guarantee tiles */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[var(--accent-verify-ink)]">
              Built to Last
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
              Fair economics. Zero shortcuts.
            </h2>

            <div className="mt-8 space-y-3">
              {GUARANTEES.map((g, i) => (
                <motion.div
                  key={g.title}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  whileHover={{ x: 6 }}
                  className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-pass)]" />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      {g.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {g.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Sleek minimal PKR calculator */}
          <div className="lg:col-span-7">
            <div
              className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Calculator className="h-5 w-5 text-[var(--accent-action)]" />
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    Seller Fee Calculator
                  </h3>
                </div>
                <span className="tabular-mono text-xs text-[var(--text-muted)]">
                  PKR
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-[var(--bg-surface-muted)] p-1">
                {CAT_LIST.map((item) => {
                  const active = cat === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setCat(item);
                        setPrice(CATEGORY_ECONOMICS[item].defaultPricePkr);
                      }}
                      className={`relative z-10 whitespace-nowrap rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="calc-cat-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                        />
                      )}
                      {item === 'Fast Chargers' ? 'Chargers' : item}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[var(--text-muted)]">Price</span>
                    <span className="tabular-mono text-sm font-bold text-[var(--text-primary)]">
                      {formatPkr(price)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={preset.minPricePkr}
                    max={preset.maxPricePkr}
                    step={250}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="parakh-slider mt-2"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[var(--text-muted)]">
                      Monthly orders
                    </span>
                    <span className="tabular-mono text-sm font-bold text-[var(--text-primary)]">
                      {orders} / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={500}
                    step={10}
                    value={orders}
                    onChange={(e) => setOrders(Number(e.target.value))}
                    className="parakh-slider mt-2"
                  />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-[11px] text-[var(--text-muted)]">Payout</p>
                  <p className="tabular-mono mt-1 text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {formatPkr(payout)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <p className="text-[11px] text-[var(--text-muted)]">Test fee</p>
                  <p className="tabular-mono mt-1 text-base font-bold text-[var(--accent-verify-ink)] sm:text-lg">
                    {formatPkr(fee)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                  <p className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                    <TrendingUp className="h-3 w-3" />
                    Surplus
                  </p>
                  <p
                    className={`tabular-mono mt-1 text-base font-bold sm:text-lg ${
                      surplus >= 0
                        ? 'text-[var(--status-pass)]'
                        : 'text-[var(--status-cancel)]'
                    }`}
                  >
                    {formatPkr(surplus)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
