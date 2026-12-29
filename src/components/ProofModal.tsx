import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ClipboardCheck, X } from 'lucide-react';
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
          key="modal-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          <motion.div
            key={product.tagId}
            initial={{ opacity: 0, y: 16, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-pop)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-6 py-4">
              <div className="min-w-0">
                <p className="mono text-[11px] text-[var(--ink-3)]">
                  {product.tagId} · {product.campusDesk}
                </p>
                <h2 className="truncate text-lg font-semibold text-[var(--ink)]">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid flex-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <AnimatedServiceDemo product={product} compact autoPlay />
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {product.checklist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 text-[var(--ink)]">
                        <Check className="h-3.5 w-3.5 text-[var(--ok)]" strokeWidth={2.5} />
                        {item.area}
                      </span>
                      <span className="mono text-[var(--ink-2)]">{item.measured}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[var(--ink-3)]">
                      7-day {product.campusDesk} swap
                    </span>
                    <span className="mono text-2xl font-bold text-[var(--ink)]">
                      {formatPkr(product.pricePkr)}
                    </span>
                  </div>

                  {decision ? (
                    <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] p-4">
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        {decision.status === 'released'
                          ? 'Paid to release.'
                          : 'Canceled · Rs. 0 charged.'}
                      </p>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={onOpenTracker}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--btn-bg)] px-4 text-xs font-semibold text-[var(--btn-ink)] cursor-pointer"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5" />
                          View tracker
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onDecide(
                              product,
                              decision.status === 'released' ? 'canceled' : 'released'
                            )
                          }
                          className="text-xs text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer"
                        >
                          Switch
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => onDecide(product, 'released')}
                        className="press inline-flex h-11 items-center justify-center rounded-full bg-[var(--btn-bg)] text-xs font-semibold text-[var(--btn-ink)] transition-colors hover:bg-[var(--btn-bg-hover)] cursor-pointer"
                      >
                        Pay {formatPkr(product.pricePkr)}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDecide(product, 'canceled')}
                        className="press inline-flex h-11 items-center justify-center rounded-full border border-[var(--line-strong)] text-xs font-semibold text-[var(--ink)] transition-colors hover:border-white/50 cursor-pointer"
                      >
                        Cancel · Rs. 0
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
