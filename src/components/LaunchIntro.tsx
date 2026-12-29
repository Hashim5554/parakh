import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PARAKH_LOGO_PATH } from '../data/parakhData';

interface LaunchIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const LETTERS = ['P', 'A', 'R', 'A', 'K', 'H'];

export const LaunchIntro: React.FC<LaunchIntroProps> = ({
  visible,
  onComplete,
}) => {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setPercent(0);
    setExiting(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 2350;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth eased progress curve
      const eased = 1 - Math.pow(1 - ratio, 2.6);
      setPercent(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    };
    rafId = requestAnimationFrame(tick);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 3150);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 420);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="launch-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
          aria-label="PARAKH launch animation"
        >
          {/* Split Shutter Curtain — Top Half */}
          <motion.div
            animate={exiting ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#030D1A] border-b border-sky-400/20"
          />

          {/* Split Shutter Curtain — Bottom Half */}
          <motion.div
            animate={exiting ? { y: '100%' } : { y: '0%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#030D1A] border-t border-amber-400/20"
          />

          {/* Ambient Center Energy Flash on Exit */}
          <motion.div
            animate={
              exiting
                ? { scaleX: 1, opacity: [0, 1, 0] }
                : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[3px] -translate-y-1/2 bg-gradient-to-r from-transparent via-sky-300 to-transparent shadow-[0_0_40px_10px_rgba(56,189,248,0.65)]"
          />

          {/* Foreground Animated Stage */}
          <motion.div
            animate={
              exiting
                ? { opacity: 0, scale: 1.18, filter: 'blur(8px)' }
                : { opacity: 1, scale: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
          >
            {/* Atmospheric Glowing Orbs */}
            <motion.div
              animate={{
                scale: [0.9, 1.18, 1],
                opacity: [0.35, 0.65, 0.45],
              }}
              transition={{ duration: 2.6, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/20 blur-[120px]"
            />
            <motion.div
              animate={{
                scale: [1.1, 0.85, 1.15],
                opacity: [0.25, 0.5, 0.35],
              }}
              transition={{ duration: 2.4, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-[45%] top-[42%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/20 blur-[100px]"
            />

            {/* Converging Perspective Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 1.4 }}
              animate={{ opacity: 0.26, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
                backgroundSize: '58px 58px',
                maskImage:
                  'radial-gradient(ellipse 60% 60% at 50% 50%, #000 18%, transparent 100%)',
              }}
            />

            {/* Skip Button */}
            <button
              type="button"
              onClick={handleSkip}
              className="absolute right-6 top-6 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white cursor-pointer"
            >
              Skip
            </button>

            {/* Rotating 3D Verification Reticle + PARAKH Logo Emblem */}
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Outer spinning dashed ring */}
              <motion.div
                initial={{ scale: 0.3, opacity: 0, rotate: -90 }}
                animate={{ scale: 1, opacity: 0.85, rotate: 270 }}
                transition={{ duration: 2.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-full border border-dashed border-sky-400/50"
              />

              {/* Mid counter-rotating accent arc */}
              <motion.div
                initial={{ scale: 0.4, opacity: 0, rotate: 90 }}
                animate={{ scale: 1, opacity: 1, rotate: -270 }}
                transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-3 rounded-full border-2 border-transparent border-t-amber-400 border-r-sky-400"
              />

              {/* Expanding ripple rings */}
              <span
                aria-hidden="true"
                className="absolute inset-5 rounded-full border border-sky-400/40 animate-pulse-ring"
              />
              <span
                aria-hidden="true"
                className="absolute inset-5 rounded-full border border-amber-400/35 animate-pulse-ring"
                style={{ animationDelay: '0.6s' }}
              />

              {/* 3D Flipping Logo Emblem Card */}
              <motion.div
                initial={{ scale: 0.2, opacity: 0, rotateY: -180, rotateZ: -12 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0, rotateZ: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 190,
                  damping: 18,
                  delay: 0.12,
                }}
                className="relative h-24 w-28 overflow-hidden rounded-2xl border border-white/60 bg-white shadow-[0_0_55px_rgba(14,165,233,0.55)]"
              >
                <img
                  src={PARAKH_LOGO_PATH}
                  alt="PARAKH emblem"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute max-w-none"
                  style={{
                    width: '266px',
                    height: '266px',
                    left: '-77px',
                    top: '-64px',
                  }}
                />
                {/* Metallic sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-sheen"
                />
              </motion.div>
            </div>

            {/* Kinetic Letter-by-Letter Brand Wordmark */}
            <div className="mt-7 flex items-center justify-center gap-0.5 sm:gap-1">
              {LETTERS.map((letter, idx) => {
                const isLast = idx === LETTERS.length - 1;
                return (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 36, rotateX: -75, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                    transition={{
                      delay: 0.42 + idx * 0.08,
                      type: 'spring',
                      stiffness: 290,
                      damping: 20,
                    }}
                    className={`inline-block text-5xl font-bold tracking-[-0.04em] sm:text-6xl ${
                      isLast
                        ? 'text-amber-400 drop-shadow-[0_0_24px_rgba(251,191,36,0.75)]'
                        : 'text-white drop-shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                    }`}
                  >
                    {letter}
                  </motion.span>
                );
              })}
            </div>

            {/* Subtitle & Credit */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.45 }}
              className="mt-2.5 text-sm font-medium tracking-[0.22em] text-sky-200/90 uppercase sm:text-xs"
            >
              See It Work Before You Pay
            </motion.p>

            {/* Laser Boot Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.4 }}
              className="mt-10 w-64 sm:w-72"
            >
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/12">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-400 shadow-[0_0_16px_rgba(56,189,248,0.9)] transition-all duration-75"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px] font-medium tracking-wider text-white/60">
                <span className="tabular-mono">
                  {percent < 45
                    ? 'BOOTING LAB'
                    : percent < 88
                    ? 'VERIFYING PROOF ENGINE'
                    : 'READY · LUMS LAHORE'}
                </span>
                <span className="tabular-mono text-sky-300">{percent}%</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
