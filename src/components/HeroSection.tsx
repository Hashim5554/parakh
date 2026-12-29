import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Play,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { HERO_BENCH_IMAGE, formatPkr } from '../data/parakhData';
import { DecisionRecord, VerifiedProduct } from '../types/parakh';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  featuredProduct: VerifiedProduct;
  featuredDecision?: DecisionRecord;
  onOpenProof: (product: VerifiedProduct) => void;
  onJumpToLookup: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProduct,
  featuredDecision,
  onOpenProof,
  onJumpToLookup,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Atmospheric glowing depth orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full blur-[110px] animate-orb-drift"
        style={{ background: 'var(--orb-1)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-[10%] h-[420px] w-[420px] rounded-full blur-[110px] animate-orb-drift"
        style={{ background: 'var(--orb-2)', animationDelay: '-4s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[32%] h-[360px] w-[360px] rounded-full blur-[100px]"
        style={{ background: 'var(--orb-3)' }}
      />
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column — Ultra-punchy & concise */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-verify-ink)]"
            >
              <ShieldCheck className="h-4 w-4" />
              Lahore Campus Pilot · Zero Risk Checkout
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-[clamp(2.8rem,6.2vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--text-primary)]"
            >
              <span className="headline-gradient">See It Work</span>
              <br />
              Before You Pay.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              Every earbud, charger, and power bank is bench-tested, tagged, and
              shown in action before you spend a rupee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onOpenProof(featuredProduct)}
                className="btn-glow-action inline-flex h-13 items-center gap-2.5 whitespace-nowrap rounded-full bg-[var(--accent-action)] px-7 text-sm font-bold text-[var(--accent-action-ink)] cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Live Demo
              </button>

              <button
                type="button"
                onClick={onJumpToLookup}
                className="group inline-flex h-13 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-6 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-verify)] cursor-pointer"
              >
                Explore Verified Items
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Tight 3-item proof row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6"
            >
              <div>
                <p className="tabular-mono text-2xl font-bold text-[var(--text-primary)]">
                  Rs. 0
                </p>
                <p className="text-xs text-[var(--text-muted)]">Cancel fee</p>
              </div>
              <div>
                <p className="tabular-mono text-2xl font-bold text-[var(--text-primary)]">
                  7 Days
                </p>
                <p className="text-xs text-[var(--text-muted)]">Desk warranty</p>
              </div>
              <div>
                <p className="tabular-mono text-2xl font-bold text-[var(--text-primary)]">
                  45 sec
                </p>
                <p className="text-xs text-[var(--text-muted)]">Proof clip</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right 3D Floating Interactive Proof Stage */}
          <motion.div
            style={{ y: stageY }}
            initial={{ opacity: 0, scale: 0.92, rotateY: -8 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Floating Top-Left Chip (3D offset depth) */}
            <div className="pointer-events-none absolute -left-3 -top-5 z-20 hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-2.5 shadow-xl backdrop-blur-xl animate-float-slow sm:flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--status-pass-soft)] text-[var(--status-pass)]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <p className="tabular-mono text-xs font-bold text-[var(--text-primary)]">
                  {featuredDecision
                    ? featuredDecision.status === 'released'
                      ? 'Released'
                      : 'Canceled'
                    : '5/5 Passed'}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">Bench checked</p>
              </div>
            </div>

            {/* Floating Bottom-Right Power Chip */}
            <div className="pointer-events-none absolute -bottom-5 -right-2 z-20 hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-2.5 shadow-xl backdrop-blur-xl animate-float-reverse sm:flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-verify-soft)] text-[var(--accent-verify-ink)]">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <p className="tabular-mono text-xs font-bold text-[var(--text-primary)]">
                  5.07V · 9.9W
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">Live load test</p>
              </div>
            </div>

            <TiltCard maxTilt={10}>
              <button
                type="button"
                onClick={() => onOpenProof(featuredProduct)}
                aria-label={`Play interactive demo for ${featuredProduct.tagId}`}
                className="group relative block w-full overflow-hidden rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 text-left shadow-2xl cursor-pointer transition-shadow duration-300 hover:shadow-[0_32px_70px_-20px_var(--accent-verify-glow)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-black">
                  <SafeImage
                    src={HERO_BENCH_IMAGE}
                    alt="PARAKH testing bench"
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-700"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                  />

                  {/* Subtle animated laser scan */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-sky-400/25 to-sky-300/80 border-b border-sky-300/70 opacity-75 animate-scan-sweep"
                  />

                  {/* Center glowing play orb */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-white/50 animate-pulse-ring"
                      />
                      <Play className="ml-1 h-7 w-7 fill-white" />
                    </span>
                  </div>

                  {/* Clean bottom caption */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="tabular-mono text-[11px] font-semibold text-sky-300">
                        {featuredProduct.tagId}
                      </p>
                      <p className="mt-0.5 text-base font-bold">
                        {featuredProduct.name}
                      </p>
                    </div>
                    <p className="tabular-mono text-base font-bold text-amber-300">
                      {formatPkr(featuredProduct.pricePkr)}
                    </p>
                  </div>
                </div>
              </button>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
