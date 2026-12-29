import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PARAKH_LOGO_PATH } from '../data/parakhData';

interface LaunchIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const EXIT_EASE = [0.32, 0.72, 0, 1] as const;
const EXIT_AT_MS = 1900;
const DONE_AT_MS = 2250;

/**
 * "Apply the seal" — the intro performs the product's core act once:
 * a verified tag drops onto the seam, the seal is applied across it,
 * and the serial is logged. One physical gesture, one information beat.
 * Reduced motion: a plain 250ms crossfade.
 */
export const LaunchIntro: React.FC<LaunchIntroProps> = ({
  visible,
  onComplete,
}) => {
  const [landed, setLanded] = useState(false);
  const [logged, setLogged] = useState(false);
  const [exiting, setExiting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    setLanded(false);
    setLogged(false);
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
    window.setTimeout(onComplete, reduceMotion ? 200 : 320);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="apply-seal"
          className="fixed inset-0 z-[100] flex select-none items-center justify-center overflow-hidden bg-[#0A0A0C]"
          aria-label="PARAKH"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 z-30 text-xs font-medium text-white/40 transition-colors hover:text-white cursor-pointer"
          >
            Skip
          </button>

          {/* The seam — a box lip across the stage */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15"
          >
            {/* The seal, applied on landing — the one accent moment */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: landed ? 1 : 0 }}
              transition={{ duration: 0.3, ease: EXIT_EASE }}
              className="absolute left-1/2 top-0 h-[2px] w-[36%] -translate-x-1/2 -translate-y-1/2 origin-center bg-[#F5A623]"
            />
          </div>

          {/* The tag drops onto the seam and presses */}
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { y: '-70vh', opacity: 0.9 }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
            transition={
              reduceMotion
                ? { duration: 0.25, ease: 'easeOut' }
                : { type: 'spring', duration: 0.6, bounce: 0.16, delay: 0.15 }
            }
            onAnimationComplete={() => {
              if (!reduceMotion) {
                setLanded(true);
                window.setTimeout(() => setLogged(true), 350);
              } else {
                setLanded(true);
                setLogged(true);
              }
            }}
            className="relative z-10"
          >
            <motion.div
              animate={{ scale: landed && !reduceMotion ? [1, 1.04, 1] : 1 }}
              transition={{ duration: 0.26, times: [0, 0.4, 1], ease: 'easeOut' }}
              className="w-60 rounded-xl bg-white px-5 pb-4 pt-5 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={PARAKH_LOGO_PATH}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 object-contain"
                />
                <div>
                  <p className="text-[15px] font-bold leading-none tracking-[-0.02em] text-[#211D16]">
                    PARAK<span className="text-[#D97706]">H</span>
                  </p>
                  <p className="mono mt-1 text-[10px] uppercase tracking-[0.18em] text-[#8A8272]">
                    Proof before payment
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-[#211D16]/10 pt-3">
                <motion.p
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{
                    clipPath: logged
                      ? 'inset(0 0% 0 0)'
                      : 'inset(0 100% 0 0)',
                  }}
                  transition={{ duration: 0.5, ease: EXIT_EASE }}
                  className="mono text-[11px] font-medium tracking-[0.08em] text-[#5C5648]"
                >
                  SEAL-LHR-842-A · VERIFIED
                </motion.p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
