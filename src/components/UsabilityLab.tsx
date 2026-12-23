import { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, TrendingUp, Target } from 'lucide-react';
import { AB_EXPERIMENTS, IMPACT_EFFORT_ITEMS, type PriorityBubble } from '../data/studioV3Data';
import { StudioTopoAccent } from './ThreeUIAdapters';

export function UsabilityLab({ theme }: { theme: 'dark' | 'light' }) {
  const [expIdx, setExpIdx] = useState(0);
  const [variant, setVariant] = useState<'A' | 'B'>('B');
  const [selectedBubble, setSelectedBubble] = useState<PriorityBubble>(IMPACT_EFFORT_ITEMS[0]);

  const exp = AB_EXPERIMENTS[expIdx];

  return (
    <div className="space-y-6">
      {/* A/B Design Decision Sandbox */}
      <div className="relative studio-card spotlight-card rounded-3xl overflow-hidden p-6 border border-cyan-400/25">
        <div className="absolute inset-0 pointer-events-none opacity-45">
          <StudioTopoAccent mode={theme} />
        </div>
        <div className="relative z-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-spec text-[10px] uppercase tracking-[0.16em] text-cyan-400">
                <FlaskConical className="w-3.5 h-3.5" />
                Live A/B Design Decision Sandbox
              </div>
              <h3 className="font-display text-2xl font-bold mt-1">
                Compare Wireframe Hypothesis vs. Validated Design
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {AB_EXPERIMENTS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExpIdx(i);
                    setVariant('B');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                    i === expIdx
                      ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400'
                      : 'border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-muted)]'
                  }`}
                >
                  {item.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Switcher */}
          <div className="grid md:grid-cols-12 gap-4 items-stretch">
            <div className="md:col-span-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setVariant('A')}
                className={`flex-1 rounded-2xl p-4 border text-left cursor-pointer transition-all ${
                  variant === 'A'
                    ? 'border-rose-400 bg-rose-500/10'
                    : 'border-[var(--studio-border)] bg-[var(--studio-surface)] opacity-70 hover:opacity-100'
                }`}
              >
                <span className="font-mono-spec text-[10px] font-bold text-rose-400">
                  {exp.variantA.name}
                </span>
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                  {exp.variantA.description}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setVariant('B')}
                className={`flex-1 rounded-2xl p-4 border text-left cursor-pointer transition-all ${
                  variant === 'B'
                    ? 'border-emerald-400 bg-emerald-500/10'
                    : 'border-[var(--studio-border)] bg-[var(--studio-surface)] opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-spec text-[10px] font-bold text-emerald-400">
                    {exp.variantB.name}
                  </span>
                  <span className="font-mono-spec text-[10px] px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300">
                    WINNER
                  </span>
                </div>
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                  {exp.variantB.description}
                </p>
              </button>
            </div>

            <motion.div
              key={`${exp.id}-${variant}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="md:col-span-7 rounded-2xl p-6 border flex flex-col justify-between"
              style={{
                background: 'var(--studio-surface)',
                borderColor: variant === 'B' ? 'rgba(52,211,153,0.45)' : 'rgba(248,113,113,0.4)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-spec text-[11px]" style={{ color: 'var(--studio-subtle)' }}>
                  {exp.title} · {exp.metricLabel}
                </span>
                <TrendingUp className={`w-4 h-4 ${variant === 'B' ? 'text-emerald-400' : 'text-rose-400'}`} />
              </div>

              <div className="my-4 flex items-baseline gap-3">
                <span
                  className={`font-display text-5xl sm:text-6xl font-bold tracking-tight ${
                    variant === 'B' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {variant === 'B' ? exp.variantB.metricValue : exp.variantA.metricValue}
                </span>
                {variant === 'B' && (
                  <span className="font-mono-spec text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-400">
                    {exp.variantB.delta}
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {variant === 'B' ? exp.variantB.winNote : exp.variantA.friction}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Impact vs Effort Prioritization Quadrant */}
      <div className="studio-card spotlight-card rounded-2xl p-6 grid lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 font-display font-bold text-base">
              <Target className="w-4 h-4 text-cyan-400" />
              Post-Test Impact vs. Effort Matrix
            </div>
            <span className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
              CLICK ANY BUBBLE
            </span>
          </div>

          <div
            className="relative h-64 rounded-2xl border overflow-hidden blueprint-grid-fine"
            style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border-strong)' }}
          >
            {/* Quadrant crosshairs */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />

            {/* Quadrant labels */}
            <span className="absolute top-2.5 left-3 font-mono-spec text-[9px] text-emerald-400 font-bold">QUICK WINS</span>
            <span className="absolute top-2.5 right-3 font-mono-spec text-[9px] text-indigo-400 font-bold">BIG BETS</span>
            <span className="absolute bottom-2.5 left-3 font-mono-spec text-[9px] text-cyan-400/70">FILL-INS</span>
            <span className="absolute bottom-2.5 right-3 font-mono-spec text-[9px] text-rose-400/70">DEFER</span>

            {IMPACT_EFFORT_ITEMS.map((item) => {
              const active = item.id === selectedBubble.id;
              const color =
                item.quadrant === 'Quick Win'
                  ? '#34d399'
                  : item.quadrant === 'Big Bet'
                    ? '#818cf8'
                    : item.quadrant === 'Fill-In'
                      ? '#22d3ee'
                      : '#fb7185';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedBubble(item)}
                  style={{
                    left: `${item.effort}%`,
                    bottom: `${item.impact}%`,
                    borderColor: color,
                    background: active ? color : 'rgba(9,9,11,0.88)',
                    color: active ? '#09090b' : color,
                  }}
                  className={`absolute -translate-x-1/2 translate-y-1/2 px-2.5 py-1 rounded-full border font-mono-spec text-[10px] font-bold whitespace-nowrap shadow-lg cursor-pointer transition-transform ${
                    active ? 'scale-110 z-10' : 'hover:scale-105'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between font-mono-spec text-[9px]" style={{ color: 'var(--studio-subtle)' }}>
            <span>← LOW EFFORT</span>
            <span>HIGH EFFORT →</span>
          </div>
        </div>

        <div
          className="lg:col-span-5 rounded-2xl p-5 border space-y-3"
          style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border-strong)' }}
        >
          <span className="font-mono-spec text-[10px] px-2 py-0.5 rounded-full bg-cyan-400/15 text-cyan-400 font-bold">
            {selectedBubble.quadrant.toUpperCase()}
          </span>
          <h4 className="font-display text-xl font-bold">{selectedBubble.label}</h4>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
            {selectedBubble.detail}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-2 font-mono-spec text-xs">
            <div className="rounded-xl p-2.5 border" style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}>
              <div className="text-[9px]" style={{ color: 'var(--studio-subtle)' }}>UX IMPACT</div>
              <div className="font-bold text-emerald-400 mt-0.5">{selectedBubble.impact} / 100</div>
            </div>
            <div className="rounded-xl p-2.5 border" style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}>
              <div className="text-[9px]" style={{ color: 'var(--studio-subtle)' }}>BUILD EFFORT</div>
              <div className="font-bold text-indigo-400 mt-0.5">{selectedBubble.effort} / 100</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
