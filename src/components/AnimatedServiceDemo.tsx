import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Package,
  Pause,
  Play,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  XCircle,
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
  { id: 0, title: '01 · Drop Off', label: 'Seller ships to campus desk' },
  { id: 1, title: '02 · Bench Test', label: 'Live checks on camera' },
  { id: 2, title: '03 · Seal Tag', label: 'Unique tamper ID locked' },
  { id: 3, title: '04 · You Decide', label: 'Pay or cancel · Rs. 0' },
];

const SCENE_DURATION_MS = 3800;

export const AnimatedServiceDemo: React.FC<AnimatedServiceDemoProps> = ({
  product,
  compact = false,
  autoPlay = true,
}) => {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);
  const [decisionPulse, setDecisionPulse] = useState<'pay' | 'cancel'>('pay');

  const tagId = product?.tagId ?? 'PRK-LHR-0842';
  const itemName = product?.name ?? 'ANC Wireless Earbuds';
  const price = product ? formatPkr(product.pricePkr) : 'Rs. 6,850';
  const metricA = product?.headlineMetric ?? '0.4 dB Balance';
  const metricB = product?.secondaryMetric ?? '5.04V · Steady';
  const sealCode = product?.sealSerial ?? 'SEAL-LHR-842-A';
  const previewImage = product?.image ?? HERO_BENCH_IMAGE;

  useEffect(() => {
    if (!playing) return;
    const tick = 50;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tick / SCENE_DURATION_MS) * 100;
        if (next >= 100) {
          setScene((s) => (s + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, tick);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (scene !== 3 || !playing) return;
    const t = window.setTimeout(() => {
      setDecisionPulse((p) => (p === 'pay' ? 'cancel' : 'pay'));
    }, 1800);
    return () => window.clearTimeout(t);
  }, [scene, playing]);

  const jumpTo = (idx: number) => {
    setScene(idx);
    setProgress(0);
  };

  return (
    <div
      className={`overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] ${
        compact ? '' : 'shadow-2xl'
      }`}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Animated Stage Viewport */}
      <div
        className={`relative overflow-hidden bg-[#041222] text-white ${
          compact ? 'aspect-[16/10] min-h-[270px]' : 'aspect-[16/9] min-h-[340px] sm:min-h-[420px]'
        }`}
      >
        {/* Ambient radial lights inside stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-500/25 blur-3xl animate-orb-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl animate-orb-drift"
          style={{ animationDelay: '-4s' }}
        />

        {/* Subtle blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        {/* Top HUD Bar */}
        <div className="relative z-20 flex items-center justify-between gap-3 px-5 pt-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="tabular-mono font-semibold text-white/95">
              {SCENES[scene].title}
            </span>
            <span className="hidden text-white/55 sm:inline">
              · {SCENES[scene].label}
            </span>
          </div>
          <span className="tabular-mono rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 backdrop-blur-sm">
            {tagId}
          </span>
        </div>

        {/* Scene Switcher Content */}
        <div className="relative z-10 flex h-[calc(100%-52px)] items-center justify-center px-5 pb-6 pt-3 sm:px-10">
          <AnimatePresence mode="wait">
            {/* SCENE 1: DROP OFF */}
            {scene === 0 && (
              <motion.div
                key="scene-0"
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex w-full max-w-2xl flex-col items-center gap-8"
              >
                <div className="relative flex w-full items-center justify-between">
                  {/* Seller Node */}
                  <div className="flex flex-col items-center gap-2 text-center z-10">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
                      <Store className="h-7 w-7 text-amber-300" />
                    </div>
                    <span className="text-xs font-semibold text-white">Seller</span>
                    <span className="text-[11px] text-white/60">Lahore</span>
                  </div>

                  {/* Glowing Track */}
                  <div className="relative mx-4 h-1 flex-1 overflow-visible rounded-full bg-white/15">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400"
                    />
                    {/* Traveling Parcel */}
                    <motion.div
                      initial={{ left: '0%', rotate: -10, scale: 0.85 }}
                      animate={{
                        left: ['0%', '52%', '86%'],
                        y: [-28, -42, -26],
                        rotate: [-8, 4, 0],
                        scale: [0.9, 1.12, 1],
                      }}
                      transition={{ duration: 2.3, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-0 -translate-x-1/2"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-300/60 bg-amber-400/20 shadow-[0_0_28px_rgba(251,191,36,0.45)] backdrop-blur-md">
                        <Package className="h-6 w-6 text-amber-200" />
                      </div>
                    </motion.div>
                  </div>

                  {/* PARAKH Lab Node */}
                  <div className="relative flex flex-col items-center gap-2 text-center z-10">
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1 h-[72px] w-[72px] rounded-2xl border border-sky-400/50 animate-pulse-ring"
                    />
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/50 bg-sky-500/20 shadow-[0_0_32px_rgba(14,165,233,0.4)] backdrop-blur-md">
                      <ShieldCheck className="h-7 w-7 text-sky-300" />
                    </div>
                    <span className="text-xs font-semibold text-white">PARAKH Desk</span>
                    <span className="text-[11px] text-sky-300">LUMS Lab</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-lg font-bold tracking-tight text-white sm:text-xl">
                    Item arrives at the campus desk first
                  </p>
                  <p className="mt-1 text-xs text-white/65">
                    Never shipped blindly to your hostel door
                  </p>
                </div>
              </motion.div>
            )}

            {/* SCENE 2: LIVE BENCH TEST */}
            {scene === 1 && (
              <motion.div
                key="scene-1"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="grid w-full max-w-2xl items-center gap-6 sm:grid-cols-12"
              >
                {/* Scanning Hardware Window */}
                <div className="relative sm:col-span-6">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-sky-400/50 shadow-[0_0_40px_-8px_rgba(14,165,233,0.5)]">
                    <SafeImage
                      src={previewImage}
                      alt={itemName}
                      className="h-full w-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#041222]/85 via-transparent to-sky-500/10"
                    />
                    {/* Sweeping Laser Scan Line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-sky-400/45 to-sky-300 border-b-2 border-sky-300 animate-scan-sweep"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-sky-200">
                      <span className="inline-flex items-center gap-1.5">
                        <ScanLine className="h-3.5 w-3.5" />
                        Scanning hardware
                      </span>
                      <span className="tabular-mono">{metricB}</span>
                    </div>
                  </div>
                </div>

                {/* Equalizer + Popping Checkmarks */}
                <div className="space-y-3 sm:col-span-6">
                  {/* Animated Waveform Bars */}
                  <div className="flex h-12 items-end gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 backdrop-blur-sm">
                    {[0.6, 0.9, 0.45, 1, 0.72, 0.55, 0.92, 0.65, 0.8, 0.5, 0.88, 0.62].map(
                      (h, i) => (
                        <span
                          key={i}
                          className="h-full flex-1 origin-bottom rounded-full bg-gradient-to-t from-sky-500 to-emerald-300"
                          style={{
                            animation: `waveBar ${0.7 + (i % 4) * 0.18}s ease-in-out ${
                              i * 0.08
                            }s infinite`,
                            opacity: h,
                          }}
                        />
                      )
                    )}
                    <span className="tabular-mono ml-2 text-[11px] font-semibold text-sky-300">
                      {metricA}
                    </span>
                  </div>

                  {/* Staggered Check Pop-Ins */}
                  {['Audio / Output', 'Ports & Voltage', 'Battery Health', 'No Clone Core'].map(
                    (check, i) => (
                      <motion.div
                        key={check}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.25 + i * 0.35,
                          type: 'spring',
                          stiffness: 320,
                          damping: 22,
                        }}
                        className="flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs backdrop-blur-sm"
                      >
                        <span className="font-medium text-white/95">{check}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          PASS
                        </span>
                      </motion.div>
                    )
                  )}
                </div>
              </motion.div>
            )}

            {/* SCENE 3: HOLOGRAPHIC TAG SEAL */}
            {scene === 2 && (
              <motion.div
                key="scene-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-6 text-center"
              >
                <div className="perspective-stage">
                  <motion.div
                    initial={{ rotateX: 38, rotateY: -22, y: -48, scale: 0.78 }}
                    animate={{ rotateX: 6, rotateY: 6, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                    className="relative w-72 overflow-hidden rounded-2xl border border-amber-300/60 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-6 shadow-[0_30px_70px_-15px_rgba(245,158,11,0.45)] sm:w-80"
                  >
                    {/* Metallic sheen sweep */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sheen"
                    />
                    <div className="flex items-center justify-between text-[11px] text-amber-300">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Sparkles className="h-3.5 w-3.5" />
                        Tamper-Proof Seal
                      </span>
                      <span className="tabular-mono">VERIFIED</span>
                    </div>
                    <p className="tabular-mono mt-4 text-2xl font-bold tracking-wider text-white">
                      {tagId}
                    </p>
                    <p className="tabular-mono mt-1 text-xs text-sky-300">
                      {sealCode}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/75">
                      <span>{itemName.slice(0, 22)}</span>
                      <span className="tabular-mono text-emerald-300">LOCKED</span>
                    </div>
                  </motion.div>
                </div>

                <div>
                  <p className="text-lg font-bold tracking-tight text-white sm:text-xl">
                    Sealed on camera with your exact ID
                  </p>
                  <p className="mt-1 text-xs text-white/65">
                    Same tag on video. Same tag in your hand.
                  </p>
                </div>
              </motion.div>
            )}

            {/* SCENE 4: PAY OR CANCEL */}
            {scene === 3 && (
              <motion.div
                key="scene-3"
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-6"
              >
                <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                        <Smartphone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {itemName}
                        </p>
                        <p className="tabular-mono text-[11px] text-sky-300">
                          {tagId} · Passed
                        </p>
                      </div>
                    </div>
                    <span className="tabular-mono text-sm font-bold text-white">
                      {price}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <motion.div
                      animate={{
                        scale: decisionPulse === 'pay' ? 1.05 : 0.97,
                        borderColor:
                          decisionPulse === 'pay'
                            ? 'rgba(52,211,153,0.9)'
                            : 'rgba(255,255,255,0.15)',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex flex-col items-center gap-1.5 rounded-2xl border bg-emerald-500/20 px-3 py-4 text-center"
                    >
                      <CheckCircle2 className="h-6 w-6 text-emerald-300" />
                      <span className="text-xs font-bold text-white">
                        Pay to Release
                      </span>
                      <span className="tabular-mono text-[11px] text-emerald-200">
                        {price}
                      </span>
                    </motion.div>

                    <motion.div
                      animate={{
                        scale: decisionPulse === 'cancel' ? 1.05 : 0.97,
                        borderColor:
                          decisionPulse === 'cancel'
                            ? 'rgba(251,113,133,0.9)'
                            : 'rgba(255,255,255,0.15)',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex flex-col items-center gap-1.5 rounded-2xl border bg-rose-500/15 px-3 py-4 text-center"
                    >
                      <XCircle className="h-6 w-6 text-rose-300" />
                      <span className="text-xs font-bold text-white">
                        Cancel Free
                      </span>
                      <span className="tabular-mono text-[11px] text-rose-200">
                        Rs. 0 · No risk
                      </span>
                    </motion.div>
                  </div>
                </div>

                <p className="text-center text-sm font-semibold text-white/90">
                  Zero pressure. Decide only after watching.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls & Chapter Progress Strip */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause demo animation' : 'Play demo animation'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-transform hover:scale-105 cursor-pointer"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>

          <div className="grid flex-1 grid-cols-4 gap-2">
            {SCENES.map((s, idx) => {
              const isPast = idx < scene;
              const isCurrent = idx === scene;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  className="group text-left cursor-pointer py-1"
                >
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-strong)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-verify)] transition-all duration-100"
                      style={{
                        width: isPast ? '100%' : isCurrent ? `${progress}%` : '0%',
                      }}
                    />
                  </div>
                  <p
                    className={`mt-1.5 truncate text-[11px] font-semibold transition-colors ${
                      isCurrent
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {s.title}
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
            aria-label="Replay animation"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
