import React, { useEffect } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Play,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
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

function getWarrantyRemaining(decidedAtIso: string, warrantyDays: number): string {
  const expiresAt =
    new Date(decidedAtIso).getTime() + warrantyDays * 24 * 60 * 60 * 1000;
  const diffMs = expiresAt - Date.now();
  if (diffMs <= 0) return 'Expired';
  const days = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  const hours = Math.floor((diffMs % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  return `${days}d ${hours}h left`;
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

  const releasedTotal = list
    .filter((d) => d.status === 'released')
    .reduce((sum, d) => sum + d.pricePkr, 0);
  const canceledSaved = list
    .filter((d) => d.status === 'canceled')
    .reduce((sum, d) => sum + d.pricePkr, 0);
  const releasedCount = list.filter((d) => d.status === 'released').length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[var(--bg-overlay)] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Pay or Cancel Decision Tracker"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--bg-surface)]"
        style={{ boxShadow: 'var(--shadow-modal)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="h-5 w-5 text-[var(--accent-verify)]" />
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Decision Tracker
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Saved locally in browser demo mode
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close decision tracker"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Totals Summary */}
        <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
          <div className="px-3.5 py-3">
            <p className="text-[11px] text-[var(--text-muted)]">Released</p>
            <p className="tabular-mono mt-0.5 text-xs font-bold text-[var(--status-pass)]">
              {formatPkr(releasedTotal)}
            </p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[11px] text-[var(--text-muted)]">Saved (0 fee)</p>
            <p className="tabular-mono mt-0.5 text-xs font-bold text-[var(--text-primary)]">
              {formatPkr(canceledSaved)}
            </p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[11px] text-[var(--text-muted)]">Warranties</p>
            <p className="tabular-mono mt-0.5 text-xs font-bold text-[var(--accent-verify-ink)]">
              {releasedCount} active
            </p>
          </div>
        </div>

        {/* Decision List */}
        <div className="flex-1 overflow-y-auto p-5">
          {list.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ClipboardCheck
                className="h-9 w-9 text-[var(--text-muted)] opacity-60"
                strokeWidth={1.5}
              />
              <h3 className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                No proof decisions recorded yet
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
                Open any verified listing, watch the test timeline, and choose{' '}
                <strong>Pay to Release</strong> or{' '}
                <strong>Cancel with Zero Regret</strong> to log it here.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReopenProduct(products[0]);
                }}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[var(--accent-action)] px-4 text-xs font-semibold text-[var(--accent-action-ink)] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Inspect {products[0].tagId}
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {list.map((entry) => {
                const product = products.find((p) => p.tagId === entry.tagId);
                return (
                  <li
                    key={entry.tagId}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="tabular-mono font-semibold text-[var(--text-primary)]">
                            {entry.tagId}
                          </span>
                          <span className="text-[var(--text-muted)]" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              entry.status === 'released'
                                ? 'text-[var(--status-pass)]'
                                : 'text-[var(--status-cancel)]'
                            }`}
                          >
                            {entry.status === 'released' ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <XCircle className="h-3 w-3" />
                            )}
                            {entry.status === 'released' ? 'Released' : 'Canceled'}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                          {entry.productName}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {entry.campusDesk} ·{' '}
                          <span className="tabular-mono">
                            {formatPkr(entry.pricePkr)}
                          </span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveDecision(entry.tagId)}
                        aria-label={`Remove ${entry.tagId} decision`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--status-cancel)] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-xs">
                      <span className="tabular-mono text-[var(--text-secondary)]">
                        {entry.status === 'released'
                          ? `Warranty: ${getWarrantyRemaining(
                              entry.decidedAtIso,
                              entry.warrantyDays
                            )}`
                          : 'Zero charge applied'}
                      </span>
                      {product && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onReopenProduct(product);
                          }}
                          className="font-medium text-[var(--accent-verify-ink)] hover:underline underline-offset-4 cursor-pointer"
                        >
                          Reopen proof
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {list.length > 0 && (
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-5 py-3.5">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--status-cancel)] cursor-pointer"
            >
              Clear all decisions
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
