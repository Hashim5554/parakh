import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PARAKH_LOGO_PATH } from '../data/parakhData';

interface LaunchIntroProps {
  visible: boolean;
  onComplete: () => void;
}

/**
 * Brand curtain: the mark appears, holds for a beat, the screen wipes open.
 * ~1.2s total — long enough to register, short enough to never annoy.
 */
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

    const exitTimer = window.setTimeout(() => setExiting(true), 900);
    const doneTimer = window.setTimeout(() => onComplete(), 1450);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 350);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-curtain"
          className="fixed inset-0 z-[100] flex select-none items-center justify-center bg-[var(--bg)]"
          aria-label="PARAKH"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.22, ease: 'easeOut' } }}
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute right-6 top-6 z-30 text-xs font-medium text-white/40 transition-colors hover:text-white cursor-pointer"
          >
            Skip
          </button>

          <motion.div
            className="relative flex flex-col items-center"
            animate={
              exiting
                ? { opacity: 0, scale: 0.97 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-16 w-20 overflow-hidden rounded-xl border border-white/15 bg-white"
            >
              <img
                src={PARAKH_LOGO_PATH}
                alt=""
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

            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-lg font-bold tracking-[-0.02em] text-[var(--ink)]"
            >
              PARAK<span className="text-[var(--accent)]">H</span>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
