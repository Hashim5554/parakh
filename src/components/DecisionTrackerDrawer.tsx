import React, { useEffect } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { formatPkr } from '../data/parakhData';
import { DecisionRecord, VerifiedProduct } from '../types/parakh';

interface DecisionTrackerDrawerProps {
  open: boolean;
  onClose: () => void;
  decisions: Record<string, DecisionRecord>;
  products: VerifiedProduct[];
  onReopenProduct: (product: VerifiedProduct) => void;
  onRemoveDecision: (tagId: string) => void;
  onClearAll: () => void;
}

export const DecisionTrackerDrawer: React.FC<DecisionTrackerDrawerProps> = ({
  open,
  onClose,
  decisions,
  products,
  onReopenProduct,
  onRemoveDecision,
  onClearAll,
}) => {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const list = Object.values(decisions).sort(
    (a, b) =>
      new Date(b.decidedAtIso).getTime() - new Date(a.decidedAtIso).getTime()
  );

  const released = list
    .filter((d) => d.status === 'released')
    .reduce((s, d) => s + d.pricePkr, 0);
  const saved = list
    .filter((d) => d.status === 'canceled')
    .reduce((s, d) => s + d.pricePkr, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--bg-overlay)] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-sm flex-col border-l border-[var(--line-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-pop)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-4">
          <h2 className="text-sm font-semibold text-[var(--ink)]">Decisions</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 divide-x divide-[var(--line)] border-b border-[var(--line)]">
          <div className="px-6 py-4">
            <p className="text-[11px] text-[var(--ink-3)]">Released</p>
            <p className="mono mt-0.5 text-sm font-semibold text-[var(--ink)]">
              {formatPkr(released)}
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-[11px] text-[var(--ink-3)]">Saved</p>
            <p className="mono mt-0.5 text-sm font-semibold text-[var(--ok)]">
              {formatPkr(saved)}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {list.length === 0 ? (
            <p className="py-16 text-center text-xs text-[var(--ink-3)]">
              No saved decisions yet.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--line)]">
              {list.map((entry) => {
                const product = products.find((p) => p.tagId === entry.tagId);
                return (
                  <li key={entry.tagId} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="mono text-[11px] text-[var(--ink-3)]">
                          {entry.tagId} ·{' '}
                          <span
                            className={
                              entry.status === 'released'
                                ? 'text-[var(--ok)]'
                                : 'text-[var(--no)]'
                            }
                          >
                            {entry.status === 'released' ? (
                              <Check className="inline h-3 w-3 mr-0.5" />
                            ) : (
                              <X className="inline h-3 w-3 mr-0.5" />
                            )}
                            {entry.status === 'released' ? 'Paid' : 'Canceled'}
                          </span>
                        </p>
                        <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                          {entry.productName}
                        </p>
                        <p className="mono mt-0.5 text-xs text-[var(--ink-2)]">
                          {formatPkr(entry.pricePkr)} · {entry.campusDesk}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveDecision(entry.tagId)}
                        aria-label="Remove"
                        className="text-[var(--ink-3)] hover:text-[var(--no)] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {product && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onReopenProduct(product);
                        }}
                        className="press mt-2 text-xs text-[var(--ink-2)] underline underline-offset-4 hover:text-[var(--ink)] cursor-pointer"
                      >
                        Open demo
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {list.length > 0 && (
          <div className="border-t border-[var(--line)] px-6 py-4">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-[var(--ink-3)] hover:text-[var(--ink)] cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
