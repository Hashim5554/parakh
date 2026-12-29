import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PARAKH_LOGO_PATH } from '../data/parakhData';

interface LaunchIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const DRAW_EASE = [0.22, 1, 0.36, 1] as const;
const EXIT_EASE = [0.32, 0.72, 0, 1] as const;

const EXIT_AT_MS = 1350;
const DONE_AT_MS = 1950;

/**
 * Brand seal: the mark lands, a hairline ring is drawn around it, the amber
 * seal arc closes, the stamp presses — then the curtain lifts off the page.
 * ~1.9s total, skippable, crossfades under prefers-reduced-motion.
 */
export const LaunchIntro: React.FC<LaunchIntroProps> = ({
  visible,
  onComplete,
}) => {
  const [exiting, setExiting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    setExiting(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => setExiting(true), EXIT_AT_MS);
    const doneTimer = window.setTimeout(() => onComplete(), DONE_AT_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, reduceMotion ? 200 : 420);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-seal"
          className="fixed inset-0 z-[100] flex select-none items-center justify-center overflow-hidden bg-[#0A0A0C]"
          aria-label="PARAKH"
          initial={{ opacity: 1 }}
          animate={
            exiting && !reduceMotion ? { y: '-100%' } : { y: 0 }
          }
          exit={
            reduceMotion
              ? { opacity: 0, transition: { duration: 0.2, ease: 'easeOut' } }
              : { opacity: 1, transition: { duration: 0 } }
          }
          transition={{ duration: 0.6, ease: EXIT_EASE }}
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 z-30 text-xs font-medium text-white/40 transition-colors hover:text-white cursor-pointer"
          >
            Skip
          </button>

          <motion.div
            className="flex flex-col items-center"
            animate={
              exiting
                ? { opacity: 0, scale: 0.98 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.3, ease: DRAW_EASE }}
          >
            {/* Mark + seal ring */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42, ease: DRAW_EASE }}
              className="relative flex h-24 w-24 items-center justify-center"
            >
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full -rotate-90"
                fill="none"
                aria-hidden="true"
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="47"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  pathLength={1}
                  strokeDasharray={1}
                  initial={{ strokeDashoffset: 1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ delay: 0.45, duration: 0.5, ease: DRAW_EASE }}
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="47"
                  stroke="#F5A623"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.16 0.84"
                  initial={{ strokeDashoffset: 0.16 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ delay: 0.98, duration: 0.3, ease: DRAW_EASE }}
                />
              </svg>

              <motion.div
                animate={{ scale: [1, 1.045, 1] }}
                transition={{ delay: 1.05, times: [0, 0.4, 1], duration: 0.3, ease: 'easeOut' }}
                className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-white"
              >
                <img
                  src={PARAKH_LOGO_PATH}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain p-1"
                />
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.55, ease: DRAW_EASE }}
              className="mt-5 text-lg font-bold tracking-[-0.02em] text-[var(--ink)]"
            >
              PARAK<span className="text-[#F5A623]">H</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.8 }}
              className="mono mt-1.5 text-[10px] uppercase tracking-[0.22em] text-white/40"
            >
              Proof before payment
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
