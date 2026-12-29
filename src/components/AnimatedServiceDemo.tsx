import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Package,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { HERO_BENCH_IMAGE, formatPkr } from '../data/parakhData';
import { VerifiedProduct } from '../types/parakh';
import { SafeImage } from './SafeImage';

interface AnimatedServiceDemoProps {
  product?: VerifiedProduct;
  compact?: boolean;
  autoPlay?: boolean;
}

const SCENES = [
  { id: 0, num: '01', title: 'Drop Off' },
  { id: 1, num: '02', title: 'Bench Test' },
  { id: 2, num: '03', title: 'Seal Tag' },
  { id: 3, num: '04', title: 'Decide' },
];

const SCENE_MS = 3400;

export const AnimatedServiceDemo: React.FC<AnimatedServiceDemoProps> = ({
  product,
  compact = false,
  autoPlay = true,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);
  const [focusPay, setFocusPay] = useState(true);

  const tagId = product?.tagId ?? 'PRK-LHR-0842';
  const name = product?.name ?? 'ANC Wireless Earbuds';
  const price = product ? formatPkr(product.pricePkr) : 'Rs. 6,850';
  const metric = product?.headlineMetric ?? '0.4 dB Delta';
  const seal = product?.sealSerial ?? 'SEAL-LHR-842-A';
  const image = product?.image ?? HERO_BENCH_IMAGE;

  useEffect(() => {
    if (!playing) return;
    const step = 45;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (step / SCENE_MS) * 100;
        if (next >= 100) {
          setScene((s) => (s + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (scene !== 3 || !playing) return;
    const t = window.setTimeout(() => setFocusPay((p) => !p), 1600);
    return () => window.clearTimeout(t);
  }, [scene, playing]);

  const jumpTo = (idx: number) => {
    setScene(idx);
    setProgress(0);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)]">
      {/* Matte Instrument Stage */}
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#0D0D10] px-6 py-10 sm:px-10 ${
          compact ? 'aspect-[16/10] min-h-[260px]' : 'aspect-[16/9] min-h-[340px] sm:min-h-[430px]'
        }`}
      >
        {/* Subtle hairline frame corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border border-white/[0.06]"
        />

        {/* Quiet top-left index */}
        <div className="mono absolute left-7 top-6 flex items-center gap-2 text-[11px] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
          <span>{SCENES[scene].num} / 04</span>
          <span>—</span>
          <span className="text-white/90">{SCENES[scene].title}</span>
        </div>

        <span className="mono absolute right-7 top-6 text-[11px] text-white/45">
          {tagId}
        </span>

        <AnimatePresence mode="wait">
          {/* Scene 01 — Drop Off */}
          {scene === 0 && (
            <motion.div
              key="s0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="text-center">
                  <p className="text-xs font-medium text-white/50">Seller</p>
                  <p className="mt-1 text-sm font-semibold text-white">Lahore</p>
                </div>

                <div className="relative mx-4 h-px flex-1 bg-white/15">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full origin-left bg-white"
                  />
                  <motion.div
                    initial={{ left: '0%' }}
                    animate={{ left: '92%' }}
                    transition={{ duration: 2.1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -top-5 -translate-x-1/2"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-[#16161A] text-white">
                      <Package className="h-4 w-4" strokeWidth={1.7} />
                    </div>
                  </motion.div>
                </div>

                <div className="text-center">
                  <p className="text-xs font-medium text-white/50">Desk</p>
                  <p className="mt-1 text-sm font-semibold text-white">LUMS</p>
                </div>
              </div>

              <p className="mt-12 text-center text-base font-medium tracking-tight text-white/85">
                Shipped to the testing desk first. Never blind.
              </p>
            </motion.div>
          )}

          {/* Scene 02 — Bench Test */}
          {scene === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid w-full max-w-2xl items-center gap-6 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 sm:col-span-6">
                <SafeImage src={image} alt={name} className="h-full w-full" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 border-b border-white/90 bg-gradient-to-b from-transparent to-white/15 animate-precision-scan"
                />
              </div>

              <div className="space-y-3 sm:col-span-6">
                <div className="flex h-10 items-end gap-1 border-b border-white/10 pb-2">
                  {[0.5, 0.9, 0.4, 1, 0.7, 0.55, 0.85, 0.6, 0.78, 0.45, 0.88].map(
                    (o, i) => (
                      <span
                        key={i}
                        className="h-full flex-1 origin-bottom bg-white/85"
                        style={{
                          animation: `barMeter ${0.75 + (i % 4) * 0.15}s ease-in-out ${
                            i * 0.07
                          }s infinite`,
                          opacity: o,
                        }}
                      />
                    )
                  )}
                  <span className="mono ml-3 text-[11px] text-white/75">{metric}</span>
                </div>

                {['Output', 'Audio / Cells', 'Ports', 'Authenticity'].map(
                  (label, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.3, duration: 0.35 }}
                      className="flex items-center justify-between border-b border-white/10 pb-2 text-xs"
                    >
                      <span className="text-white/80">{label}</span>
                      <span className="mono inline-flex items-center gap-1.5 text-[#22C55E]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        Pass
                      </span>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}

          {/* Scene 03 — Seal Tag */}
          {scene === 2 && (
            <motion.div
              key="s2"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-6"
            >
              <motion.div
                initial={{ y: -26, rotateX: 28 }}
                animate={{ y: 0, rotateX: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                className="w-72 rounded-xl border border-white/25 bg-[#141417] p-6 sm:w-80"
              >
                <div className="flex items-center justify-between text-[11px] text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#22C55E]" />
                    Sealed on camera
                  </span>
                  <span className="mono">LUMS</span>
                </div>
                <p className="mono mt-5 text-2xl font-semibold tracking-tight text-white">
                  {tagId}
                </p>
                <p className="mono mt-1 text-xs text-white/50">{seal}</p>
              </motion.div>

              <p className="text-sm text-white/75">
                Same serial on video. Same seal in your hand.
              </p>
            </motion.div>
          )}

          {/* Scene 04 — Decide */}
          {scene === 3 && (
            <motion.div
              key="s3"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm rounded-xl border border-white/15 bg-[#141417] p-6"
            >
              <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm font-semibold text-white">{name}</p>
                  <p className="mono mt-0.5 text-[11px] text-white/45">{tagId}</p>
                </div>
                <p className="mono text-sm font-semibold text-white">{price}</p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <motion.div
                  animate={{
                    backgroundColor: focusPay ? '#F5F5F4' : '#1A1A1E',
                    color: focusPay ? '#09090B' : '#9B9BA0',
                  }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center gap-1 rounded-lg py-3.5 text-center"
                >
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                  <span className="text-xs font-semibold">Pay</span>
                </motion.div>

                <motion.div
                  animate={{
                    borderColor: !focusPay
                      ? 'rgba(255,255,255,0.65)'
                      : 'rgba(255,255,255,0.12)',
                    color: !focusPay ? '#F5F5F4' : '#7A7A85',
                  }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center gap-1 rounded-lg border py-3.5 text-center"
                >
                  <X className="h-4 w-4" strokeWidth={2.5} />
                  <span className="text-xs font-semibold">Cancel · Rs. 0</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Minimal Transport Bar */}
      <div className="flex items-center gap-4 border-t border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause demo' : 'Play demo'}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)] cursor-pointer"
        >
          {playing ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          )}
        </button>

        <div className="grid flex-1 grid-cols-4 gap-3">
          {SCENES.map((s, i) => {
            const w = i < scene ? 100 : i === scene ? progress : 0;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpTo(i)}
                className="text-left cursor-pointer"
              >
                <div className="h-[2px] w-full overflow-hidden bg-[var(--line-strong)]">
                  <div
                    className="h-full bg-[var(--ink)] transition-all duration-75"
                    style={{ width: `${w}%` }}
                  />
                </div>
                <p
                  className={`mt-2 truncate text-[11px] font-medium transition-colors ${
                    i === scene ? 'text-[var(--ink)]' : 'text-[var(--ink-3)]'
                  }`}
                >
                  {s.num} · {s.title}
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            jumpTo(0);
            setPlaying(true);
          }}
          aria-label="Replay"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink-3)] transition-colors hover:text-[var(--ink)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
