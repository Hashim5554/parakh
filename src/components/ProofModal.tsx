import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import { formatPkr } from '../data/parakhData';
import {
  DecisionRecord,
  DecisionStatus,
  VerifiedProduct,
} from '../types/parakh';
import { AnimatedServiceDemo } from './AnimatedServiceDemo';

interface ProofModalProps {
  product: VerifiedProduct | null;
  decision?: DecisionRecord;
  onClose: () => void;
  onDecide: (product: VerifiedProduct, status: DecisionStatus) => void;
  onOpenTracker: () => void;
}

export const ProofModal: React.FC<ProofModalProps> = ({
  product,
  decision,
  onClose,
  onDecide,
  onOpenTracker,
}) => {
  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="proof-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          <motion.div
            key={product.tagId}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)]"
            style={{ boxShadow: 'var(--shadow-modal)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="tabular-mono text-xs font-semibold text-[var(--accent-verify-ink)]">
                  {product.tagId} · {product.campusDesk}
                </p>
                <h2 className="truncate text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] transition-transform hover:rotate-90 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="grid flex-1 gap-6 overflow-y-auto p-5 lg:grid-cols-12 lg:p-6">
              {/* Animated Demo Stage */}
              <div className="lg:col-span-7">
                <AnimatedServiceDemo product={product} compact autoPlay />
              </div>

              {/* Compact Checks + Pay/Cancel Decision */}
              <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      Passed Checks
                    </h3>
                    <span className="tabular-mono text-xs font-semibold text-[var(--status-pass)]">
                      {product.checklist.length}/{product.checklist.length} OK
                    </span>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {product.checklist.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs"
                      >
                        <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[var(--status-pass)] text-[var(--bg-canvas)]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          {item.area}
                        </span>
                        <span className="tabular-mono text-[var(--text-secondary)]">
                          {item.measured}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      Only if released
                    </span>
                    <span className="tabular-mono text-2xl font-bold text-[var(--text-primary)]">
                      {formatPkr(product.pricePkr)}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--status-pass)]" />
                    7-day {product.campusDesk} replacement
                  </p>

                  {decision ? (
                    <div
                      className={`mt-4 rounded-xl border p-3 ${
                        decision.status === 'released'
                          ? 'border-[var(--status-pass)] bg-[var(--status-pass-soft)]'
                          : 'border-[var(--status-cancel)] bg-[var(--status-cancel-soft)]'
                      }`}
                    >
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                        {decision.status === 'released' ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--status-pass)]" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[var(--status-cancel)]" />
                        )}
                        {decision.status === 'released'
                          ? 'Paid to Release'
                          : 'Canceled · Rs. 0'}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={onOpenTracker}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5 text-[var(--accent-verify-ink)]" />
                          Tracker
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onDecide(
                              product,
                              decision.status === 'released'
                                ? 'canceled'
                                : 'released'
                            )
                          }
                          className="inline-flex h-9 items-center px-2 text-xs font-semibold text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          Switch decision
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onDecide(product, 'released')}
                        className="btn-glow-action inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--accent-action)] px-4 text-xs font-bold text-[var(--accent-action-ink)] cursor-pointer"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Pay Now
                      </button>
                      <button
                        type="button"
                        onClick={() => onDecide(product, 'canceled')}
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--status-cancel)] hover:text-[var(--status-cancel)] cursor-pointer"
                      >
                        <XCircle className="h-4 w-4" />
                        Cancel Free
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
