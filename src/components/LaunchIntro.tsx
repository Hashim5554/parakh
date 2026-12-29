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
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setExiting(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => setExiting(true), 2100);
    const doneTimer = window.setTimeout(() => onComplete(), 2850);

    return () => {
      window.clearTimeout(exitTimer);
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
          key="launch-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
          aria-label="PARAKH intro"
        >
          {/* Top & Bottom architectural matte-black shutters */}
          <motion.div
            animate={exiting ? { y: '-100%' } : { y: '0%' }}
            transition={{ duration: 0.72, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#09090B]"
          />
          <motion.div
            animate={exiting ? { y: '100%' } : { y: '0%' }}
            transition={{ duration: 0.72, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#09090B]"
          />

          {/* Razor-thin expanding horizontal aperture line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0.8 }}
            animate={
              exiting
                ? { scaleX: 1, opacity: 0 }
                : { scaleX: 1, opacity: 0.16 }
            }
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-px -translate-y-1/2 bg-white"
          />

          {/* Vertical subtle crosshair axis */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={
              exiting
                ? { scaleY: 0, opacity: 0 }
                : { scaleY: 1, opacity: 0.09 }
            }
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-white"
          />

          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 z-30 text-xs font-medium tracking-wide text-white/45 transition-colors hover:text-white cursor-pointer"
          >
            Skip
          </button>

          {/* Centerpiece Lockup */}
          <motion.div
            animate={
              exiting
                ? { opacity: 0, scale: 0.94, y: -12 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-20 flex flex-col items-center"
          >
            {/* Precision emblem aperture */}
            <motion.div
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-16 w-20 overflow-hidden rounded-xl border border-white/15 bg-white"
            >
              <img
                src={PARAKH_LOGO_PATH}
                alt="PARAKH"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute max-w-none"
                style={{
                  width: '190px',
                  height: '190px',
                  left: '-55px',
                  top: '-46px',
                }}
              />
            </motion.div>

            {/* Tight kinetic masked letter reveal */}
            <div className="mt-7 flex items-baseline overflow-hidden py-1">
              {LETTERS.map((ch, idx) => (
                <motion.span
                  key={ch + idx}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    delay: 0.22 + idx * 0.055,
                    duration: 0.58,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block text-[clamp(3.2rem,8vw,5.25rem)] font-bold leading-none tracking-[-0.05em] ${
                    idx === LETTERS.length - 1 ? 'text-[#F59E0B]' : 'text-[#F5F5F4]'
                  }`}
                >
                  {ch}
                </motion.span>
              ))}
            </div>

            {/* Clean minimal hairline loader */}
            <div className="mt-6 h-px w-48 overflow-hidden bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.85, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-white"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="mono mt-3 text-[11px] tracking-[0.2em] text-white/45 uppercase"
            >
              LUMS · Lahore
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
