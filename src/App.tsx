/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { CampusPilotSection } from './components/CampusPilotSection';
import { ComparisonSection } from './components/ComparisonSection';
import { DecisionTrackerDrawer } from './components/DecisionTrackerDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LaunchIntro } from './components/LaunchIntro';
import { Navbar } from './components/Navbar';
import { ProofCatalogSection } from './components/ProofCatalogSection';
import { ProofModal } from './components/ProofModal';
import { WaitlistSection } from './components/WaitlistSection';
import { VERIFIED_PRODUCTS } from './data/parakhData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ThemeId } from './data/parakhData';
import {
  DecisionRecord,
  DecisionStatus,
  VerifiedProduct,
  WaitlistEntry,
} from './types/parakh';

export default function App() {
  const [decisions, setDecisions, resetDecisions] = useLocalStorage<
    Record<string, DecisionRecord>
  >('parakh_decisions_v1', {});
  const [waitlist, setWaitlist, resetWaitlist] = useLocalStorage<
    WaitlistEntry[]
  >('parakh_waitlist_v1', []);

  const [theme, setTheme] = useLocalStorage<ThemeId>(
    'parakh_theme_v1',
    'amber'
  );

  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.sessionStorage.getItem('parakh_intro_seen');
    } catch {
      return true;
    }
  });
  const [activeProduct, setActiveProduct] = useState<VerifiedProduct | null>(
    null
  );
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [preselectedArea, setPreselectedArea] = useState<string | undefined>(
    undefined
  );
  const [toast, setToast] = useState<{
    message: string;
    tone: 'pass' | 'cancel' | 'neutral';
  } | null>(null);

  const lookupInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleDecide = (product: VerifiedProduct, status: DecisionStatus) => {
    setDecisions((prev) => ({
      ...prev,
      [product.tagId]: {
        tagId: product.tagId,
        productName: product.name,
        category: product.category,
        pricePkr: product.pricePkr,
        campusDesk: product.campusDesk,
        status,
        decidedAtIso: new Date().toISOString(),
        warrantyDays: product.warrantyDays,
      },
    }));
    setToast({
      tone: status === 'released' ? 'pass' : 'cancel',
      message:
        status === 'released'
          ? `${product.tagId} paid`
          : `${product.tagId} canceled`,
    });
  };

  const handleRemoveDecision = (tagId: string) => {
    setDecisions((prev) => {
      const next = { ...prev };
      delete next[tagId];
      return next;
    });
  };

  const handleAddWaitlistEntry = (
    payload: Omit<WaitlistEntry, 'id' | 'submittedAtIso'>
  ): WaitlistEntry => {
    const created: WaitlistEntry = {
      ...payload,
      id: `PRK-W-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAtIso: new Date().toISOString(),
    };
    setWaitlist((prev) => [created, ...prev]);
    setToast({ tone: 'pass', message: `Reserved ${created.id}` });
    return created;
  };

  const handleJumpToItems = () => {
    document.getElementById('items')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectArea = (area: string) => {
    setPreselectedArea(area);
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetDemoData = () => {
    resetDecisions();
    resetWaitlist();
    setPreselectedArea(undefined);
    setToast({ tone: 'neutral', message: 'Reset complete' });
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem('parakh_intro_seen', '1');
    } catch {
      // private mode — intro just shows again next visit
    }
  };

  const featuredProduct = VERIFIED_PRODUCTS[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
      <>
        <LaunchIntro
          visible={showIntro}
          onComplete={handleIntroComplete}
        />

      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <Navbar
          onOpenDemo={() => setActiveProduct(featuredProduct)}
          onOpenTracker={() => setTrackerOpen(true)}
          decisionCount={Object.keys(decisions).length}
          theme={theme}
          onThemeChange={setTheme}
        />

        <main>
          <HeroSection
            featuredProduct={featuredProduct}
            onOpenProof={setActiveProduct}
            onJumpToItems={handleJumpToItems}
          />

          <HowItWorksSection featuredProduct={featuredProduct} />

          <ProofCatalogSection
            products={VERIFIED_PRODUCTS}
            decisions={decisions}
            onOpenProof={setActiveProduct}
            lookupInputRef={lookupInputRef}
          />

          <ComparisonSection />

          <CampusPilotSection onSelectCampusForWaitlist={handleSelectArea} />

          <WaitlistSection
            entries={waitlist}
            preselectedCampus={preselectedArea}
            onAddEntry={handleAddWaitlistEntry}
            onClearEntries={resetWaitlist}
          />
        </main>

        <Footer
          onResetDemoData={handleResetDemoData}
          onReplayIntro={() => setShowIntro(true)}
        />

        <ProofModal
          product={activeProduct}
          decision={activeProduct ? decisions[activeProduct.tagId] : undefined}
          onClose={() => setActiveProduct(null)}
          onDecide={handleDecide}
          onOpenTracker={() => {
            setActiveProduct(null);
            setTrackerOpen(true);
          }}
        />

        <DecisionTrackerDrawer
          open={trackerOpen}
          onClose={() => setTrackerOpen(false)}
          decisions={decisions}
          products={VERIFIED_PRODUCTS}
          onReopenProduct={setActiveProduct}
          onRemoveDecision={handleRemoveDecision}
          onClearAll={() => {
            resetDecisions();
            setToast({ tone: 'neutral', message: 'Cleared' });
          }}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              key="toast"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--ink)] shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              role="status"
            >
              {toast.tone === 'pass' ? (
                <Check className="h-3.5 w-3.5 text-[var(--ok)]" />
              ) : toast.tone === 'cancel' ? (
                <X className="h-3.5 w-3.5 text-[var(--no)]" />
              ) : null}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </>
  );
}
