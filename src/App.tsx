/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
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
import { TrustEconomicsSection } from './components/TrustEconomicsSection';
import { WaitlistSection } from './components/WaitlistSection';
import { VERIFIED_PRODUCTS } from './data/parakhData';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  DecisionRecord,
  DecisionStatus,
  ThemeId,
  VerifiedProduct,
  WaitlistEntry,
} from './types/parakh';

export default function App() {
  const [theme, setTheme, resetTheme] = useLocalStorage<ThemeId>(
    'parakh_theme_v1',
    'midnight'
  );
  const [decisions, setDecisions, resetDecisions] = useLocalStorage<
    Record<string, DecisionRecord>
  >('parakh_decisions_v1', {});
  const [waitlist, setWaitlist, resetWaitlist] = useLocalStorage<
    WaitlistEntry[]
  >('parakh_waitlist_v1', []);

  const [showIntro, setShowIntro] = useState(true);
  const [activeProduct, setActiveProduct] = useState<VerifiedProduct | null>(
    null
  );
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [preselectedCampus, setPreselectedCampus] = useState<
    string | undefined
  >(undefined);
  const [toast, setToast] = useState<{
    message: string;
    tone: 'pass' | 'cancel' | 'neutral';
  } | null>(null);

  const lookupInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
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
          ? `${product.tagId} Paid & Released`
          : `${product.tagId} Canceled · Rs. 0`,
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
    setToast({
      tone: 'pass',
      message: `Saved ${created.id}`,
    });
    return created;
  };

  const handleJumpToLookup = () => {
    document.getElementById('live-proof')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => lookupInputRef.current?.focus(), 400);
  };

  const handleSelectCampusForWaitlist = (campusName: string) => {
    setPreselectedCampus(campusName);
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetDemoData = () => {
    resetDecisions();
    resetWaitlist();
    resetTheme();
    setPreselectedCampus(undefined);
    setToast({ tone: 'neutral', message: 'Demo reset' });
  };

  const featuredProduct = VERIFIED_PRODUCTS[0];

  return (
    <MotionConfig reducedMotion="user">
      <LaunchIntro
        visible={showIntro}
        onComplete={() => setShowIntro(false)}
      />

      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Navbar
          theme={theme}
          onThemeChange={setTheme}
          onOpenDemo={() => setActiveProduct(featuredProduct)}
          onOpenTracker={() => setTrackerOpen(true)}
          decisionCount={Object.keys(decisions).length}
        />

        <main>
          <HeroSection
            featuredProduct={featuredProduct}
            featuredDecision={decisions[featuredProduct.tagId]}
            onOpenProof={setActiveProduct}
            onJumpToLookup={handleJumpToLookup}
          />

          <HowItWorksSection featuredProduct={featuredProduct} />

          <ProofCatalogSection
            products={VERIFIED_PRODUCTS}
            decisions={decisions}
            onOpenProof={setActiveProduct}
            onOpenTracker={() => setTrackerOpen(true)}
            lookupInputRef={lookupInputRef}
          />

          <ComparisonSection />

          <CampusPilotSection
            onSelectCampusForWaitlist={handleSelectCampusForWaitlist}
          />

          <TrustEconomicsSection />

          <WaitlistSection
            entries={waitlist}
            preselectedCampus={preselectedCampus}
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
            setToast({ tone: 'neutral', message: 'Decisions cleared' });
          }}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              key="toast"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold text-[var(--text-primary)] shadow-2xl"
              role="status"
            >
              {toast.tone === 'pass' ? (
                <CheckCircle2 className="h-4 w-4 text-[var(--status-pass)]" />
              ) : toast.tone === 'cancel' ? (
                <XCircle className="h-4 w-4 text-[var(--status-cancel)]" />
              ) : null}
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
