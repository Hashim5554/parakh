import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { HERO_BENCH_IMAGE, formatPkr } from '../data/parakhData';
import { VerifiedProduct } from '../types/parakh';
import { SafeImage } from './SafeImage';
import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  featuredProduct: VerifiedProduct;
  onOpenProof: (product: VerifiedProduct) => void;
  onJumpToItems: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProduct,
  onOpenProof,
  onJumpToItems,
}) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      id="top"
      ref={ref}
      className="border-b border-[var(--line)] bg-[var(--bg)] pb-20 pt-16 sm:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Monumental Editorial Statement */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mono text-[11px] font-medium tracking-[0.18em] text-[var(--ink-3)] uppercase"
          >
            LUMS · Lahore
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(3rem,7.2vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--ink)]"
          >
            See it work.
            <br />
            <span className="text-[var(--ink-3)]">Then pay.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[var(--ink-2)]"
          >
            Every earbud, charger, and power bank is bench-tested and sealed
            before you spend a rupee.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenProof(featuredProduct)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--btn-bg)] px-7 text-sm font-semibold text-[var(--btn-ink)] transition-transform duration-150 hover:scale-[1.03] hover:bg-[var(--btn-bg-hover)] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Demo
            </button>

            <button
              type="button"
              onClick={onJumpToItems}
              className="group inline-flex h-12 items-center gap-1.5 px-4 text-sm font-medium text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] cursor-pointer"
            >
              Browse items
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Monumental Hardware Showcase Stage */}
        <motion.div
          style={{ scale: frameScale, y: frameY }}
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 lg:mt-16"
        >
          <TiltCard maxTilt={3.5}>
            <button
              type="button"
              onClick={() => onOpenProof(featuredProduct)}
              aria-label={`Inspect ${featuredProduct.tagId}`}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-left cursor-pointer"
            >
              <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-black">
                <SafeImage
                  src={HERO_BENCH_IMAGE}
                  alt="PARAKH testing bench"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />

                {/* Subtle centered play circle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                </div>

                {/* Ultra-clean hairline caption */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 py-5 text-white">
                  <div>
                    <p className="mono text-[11px] text-white/65">
                      {featuredProduct.tagId} · {featuredProduct.campusDesk}
                    </p>
                    <p className="mt-0.5 text-base font-semibold">
                      {featuredProduct.name}
                    </p>
                  </div>
                  <p className="mono text-sm font-semibold text-white">
                    {formatPkr(featuredProduct.pricePkr)}
                  </p>
                </div>
              </div>
            </button>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};
