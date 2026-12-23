import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { DESIGN_THINKING_STAGES, USABILITY_BENCHMARKS } from '../data/uxCaseStudy';
import { UsabilityLab } from './UsabilityLab';

export function DesignThinkingModule({
  theme,
}: {
  theme: 'dark' | 'light';
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stage = DESIGN_THINKING_STAGES[activeIdx];

  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono-spec text-xs uppercase tracking-[0.18em] text-indigo-400">
          Module 05 · Process &amp; Validation Lab
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          5-Stage Design Thinking &amp; Usability Lab
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
          Step through each stage from field observation to validated design pivots — then test
          assumptions inside the interactive A/B Sandbox and Impact-vs-Effort Matrix below.
        </p>
      </div>

      {/* Horizontal Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {DESIGN_THINKING_STAGES.map((st, idx) => {
          const active = idx === activeIdx;
          const completed = idx < activeIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`studio-card spotlight-card rounded-2xl p-3.5 text-left cursor-pointer transition-all ${
                active ? 'border-cyan-400/80 shadow-[0_0_24px_rgba(34,211,238,0.12)]' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`font-mono-spec text-xs font-bold ${
                    active ? 'text-cyan-400' : completed ? 'text-emerald-400' : 'text-[var(--studio-subtle)]'
                  }`}
                >
                  {st.step}
                </span>
                <span className="font-mono-spec text-[9px]" style={{ color: 'var(--studio-subtle)' }}>
                  {st.duration}
                </span>
              </div>
              <div className="font-display font-bold text-sm">{st.title}</div>
              <div className="h-1 rounded-full mt-2.5 bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    active
                      ? 'w-full bg-gradient-to-r from-cyan-400 to-indigo-400'
                      : completed
                        ? 'w-full bg-emerald-400'
                        : 'w-0'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          data-spec-box
          className="studio-card spotlight-card rounded-2xl p-6 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--studio-border)' }}>
            <div>
              <span className="font-mono-spec text-xs text-cyan-400 uppercase tracking-[0.14em]">
                Stage {stage.step} · {stage.duration}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">{stage.title}</h3>
              <p className="text-sm mt-1" style={{ color: 'var(--studio-muted)' }}>
                {stage.tagline}
              </p>
            </div>
            <div className="md:max-w-sm rounded-xl p-3.5 border" style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}>
              <span className="font-mono-spec text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--studio-subtle)' }}>
                Primary Objective
              </span>
              <p className="text-xs leading-relaxed mt-1">{stage.objective}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] mb-3" style={{ color: 'var(--studio-subtle)' }}>
                Artifacts Produced
              </h4>
              <ul className="space-y-2">
                {stage.artifacts.map((a) => (
                  <li
                    key={a}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-sm"
                    style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono-spec text-[11px] uppercase tracking-[0.14em] mb-3" style={{ color: 'var(--studio-subtle)' }}>
                Key Decisions Made
              </h4>
              <ul className="space-y-2.5">
                {stage.decisions.map((d) => (
                  <li key={d} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                    <span className="text-cyan-400 font-bold mt-0.5">→</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {stage.feedbackChanges.map((fc) => (
            <div
              key={fc.label}
              className="rounded-2xl p-4 border"
              style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
            >
              <div className="flex items-center gap-2 font-mono-spec text-[10px] uppercase tracking-[0.14em] text-indigo-400 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                What Changed After Feedback · {fc.label}
              </div>
              <div className="grid md:grid-cols-[1fr_auto_1fr] gap-3 items-center">
                <div className="rounded-xl p-3 border border-rose-400/25 bg-rose-400/5">
                  <span className="font-mono-spec text-[9px] font-bold text-rose-400">BEFORE</span>
                  <p className="text-xs leading-relaxed mt-1" style={{ color: 'var(--studio-muted)' }}>
                    {fc.before}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-400 mx-auto rotate-90 md:rotate-0" />
                <div className="rounded-xl p-3 border border-emerald-400/30 bg-emerald-400/5">
                  <span className="font-mono-spec text-[9px] font-bold text-emerald-400">AFTER</span>
                  <p className="text-xs leading-relaxed mt-1">{fc.after}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Usability Benchmarks */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {USABILITY_BENCHMARKS.map((b) => (
          <div key={b.task} className="studio-card spotlight-card rounded-2xl p-4 space-y-2.5" data-spec-box>
            <div className="flex items-center justify-between">
              <span className="font-mono-spec text-lg font-bold text-cyan-400">{b.success}%</span>
              <span className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
                AVG {b.avgTime}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                style={{ width: `${b.success}%` }}
              />
            </div>
            <div>
              <div className="text-xs font-semibold">{b.task}</div>
              <div className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
                Target: {b.target}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live A/B Sandbox & Impact-Effort Matrix (replaces removed Export banner) */}
      <UsabilityLab theme={theme} />
    </div>
  );
}
