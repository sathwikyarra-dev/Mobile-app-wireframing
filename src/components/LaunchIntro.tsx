import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { WireCraftLogo } from './WireCraftLogo';

const TOTAL_MS = 3000;

export function LaunchIntro({
  open,
  onComplete,
}: {
  open: boolean;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<'grid' | 'emblem' | 'lockup' | 'exit'>('grid');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [useVideo, setUseVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (!open) return;
    completedRef.current = false;
    setUseVideo(false);
    setElapsedMs(0);
    setPhase('grid');

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      const t = setTimeout(finish, 180);
      return () => clearTimeout(t);
    }

    const startedAt = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(TOTAL_MS, now - startedAt);
      setElapsedMs(dt);
      if (dt < 800) setPhase('grid');
      else if (dt < 1900) setPhase('emblem');
      else if (dt < 2600) setPhase('lockup');
      else setPhase('exit');

      if (dt < TOTAL_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const progress = Math.min(100, (elapsedMs / TOTAL_MS) * 100);
  const secStr = `00:0${Math.min(3, Math.floor(elapsedMs / 1000))}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="launch-intro"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: '-100%',
            transition: { duration: 0.45, ease: [0.65, 0, 0.35, 1] },
          }}
          className="fixed inset-0 z-[120] bg-[#070709] overflow-hidden flex items-center justify-center no-print"
        >
          {/* Optional real video layer (/intro.mp4) */}
          <video
            ref={videoRef}
            src="/intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onCanPlay={() => setUseVideo(true)}
            onError={() => setUseVideo(false)}
            onEnded={finish}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              useVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />

          {/* Procedural 60fps Apple/Figma-style fallback sequence */}
          {!useVideo && (
            <>
              {/* Architectural Grid Draw-Out (0.0s - 0.8s) */}
              <motion.div
                initial={{ opacity: 0, scale: 1.18 }}
                animate={{ opacity: phase === 'exit' ? 0.25 : 0.72, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.08) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                  maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 78%)',
                }}
              />

              {/* Glowing Coordinate Axes */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 0.65 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
              />
              <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 0.65 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-indigo-400/70 to-transparent"
              />

              {/* Corner Blueprint Dimension Labels */}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 0.2 }}
                className="hidden sm:block absolute top-8 left-8 font-mono-spec text-[10px] tracking-[0.2em] text-cyan-400/75"
              >
                FRAME · 390 × 844 PX
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ delay: 0.3 }}
                className="hidden sm:block absolute top-8 right-8 font-mono-spec text-[10px] tracking-[0.2em] text-indigo-300/75"
              >
                SYS · 8PT SPATIAL GRID
              </motion.span>

              {/* Radial Light Sweep */}
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: [0, 0.55, 0.18], scale: [0.4, 1.4, 1.8] }}
                transition={{ duration: 1.9, delay: 0.65, ease: 'easeOut' }}
                className="w-[420px] h-[420px] rounded-full absolute pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(99,102,241,0.12) 45%, transparent 72%)',
                }}
              />

              {/* Center Emblem + Kinetic Lockup */}
              <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
                <motion.div
                  initial={{ scale: 0.78, opacity: 0 }}
                  animate={{
                    scale: phase === 'exit' ? 1.08 : 1,
                    opacity: phase === 'grid' ? 0.15 : 1,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <WireCraftLogo size={96} animated />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: elapsedMs >= 1400 ? 1 : 0,
                    y: elapsedMs >= 1400 ? 0 : 12,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-1.5"
                >
                  <div className="font-display text-2xl sm:text-4xl font-bold tracking-[0.14em] text-white">
                    WIRECRAFT STUDIO
                  </div>
                  <div className="font-mono-spec text-[11px] sm:text-xs tracking-[0.26em] text-cyan-400/90">
                    SPATIAL UX ENGINE // v3.0
                  </div>
                </motion.div>

                {/* Hairline 3-second Progress Bar */}
                <div className="w-64 sm:w-72 mt-2 space-y-2">
                  <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 transition-[width] duration-75"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono-spec text-[10px] text-zinc-400 tabular-nums">
                    <span>{secStr}</span>
                    <span>{useVideo ? 'VIDEO STREAM' : 'PROCEDURAL 60FPS'}</span>
                    <span>00:03</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Skip Intro Pill */}
          <button
            type="button"
            onClick={finish}
            className="absolute bottom-7 right-7 z-20 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl text-xs font-mono-spec font-medium text-zinc-200 hover:bg-white/15 hover:border-cyan-400/60 transition-colors cursor-pointer"
          >
            Skip Intro
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
