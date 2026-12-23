import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Check, Minus, X, Users, MessageSquare, BarChart3, Target } from 'lucide-react';
import {
  PROJECT_CONFIG,
  INSIGHT_CATEGORIES,
  RESEARCH_METRICS,
  RESEARCH_QUOTES,
  HMW_STATEMENTS,
  COMPETITIVE_MATRIX,
  type InsightCategory,
} from '../data/uxCaseStudy';
import { StudioDiagnosticsWidget } from './ThreeUIAdapters';

const ACCENT_MAP = {
  cyan: { stroke: '#22d3ee', text: 'text-cyan-400', bg: 'bg-cyan-400/10' },
  indigo: { stroke: '#818cf8', text: 'text-indigo-400', bg: 'bg-indigo-400/10' },
  emerald: { stroke: '#34d399', text: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  amber: { stroke: '#fbbf24', text: 'text-amber-400', bg: 'bg-amber-400/10' },
};

function RadialGauge({ value, stroke }: { value: number; stroke: string }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - value / 100);
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" className="shrink-0">
      <circle cx="36" cy="36" r={r} fill="none" stroke="var(--studio-border-strong)" strokeWidth="6" />
      <motion.circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        transform="rotate(-90 36 36)"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <text
        x="36"
        y="41"
        textAnchor="middle"
        className="font-mono-spec text-[13px] font-bold"
        fill="var(--studio-ink)"
      >
        {value}%
      </text>
    </svg>
  );
}

function GapIcon({ val }: { val: boolean | 'partial' }) {
  if (val === true)
    return (
      <span className="inline-flex w-6 h-6 rounded-full bg-emerald-400/15 text-emerald-400 items-center justify-center">
        <Check className="w-3.5 h-3.5" />
      </span>
    );
  if (val === 'partial')
    return (
      <span className="inline-flex w-6 h-6 rounded-full bg-amber-400/15 text-amber-400 items-center justify-center">
        <Minus className="w-3.5 h-3.5" />
      </span>
    );
  return (
    <span className="inline-flex w-6 h-6 rounded-full bg-rose-400/10 text-rose-400/80 items-center justify-center">
      <X className="w-3.5 h-3.5" />
    </span>
  );
}

export function ResearchModule({ theme }: { theme: 'dark' | 'light' }) {
  const [filter, setFilter] = useState<InsightCategory>('All');

  const quotes =
    filter === 'All' ? RESEARCH_QUOTES : RESEARCH_QUOTES.filter((q) => q.category === filter);
  const hmws =
    filter === 'All' ? HMW_STATEMENTS : HMW_STATEMENTS.filter((h) => h.category === filter);

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono-spec text-xs uppercase tracking-[0.18em] text-cyan-400">
            Module 01 · Discovery
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            User Research &amp; Problem Discovery
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
            {PROJECT_CONFIG.researchSummary.note}
          </p>
        </div>

        {/* Summary pills */}
        <div className="flex flex-wrap gap-2 font-mono-spec text-[11px]">
          {[
            { icon: Users, text: `${PROJECT_CONFIG.researchSummary.participants} Participants` },
            { icon: MessageSquare, text: `${PROJECT_CONFIG.researchSummary.interviews} Interviews` },
            { icon: BarChart3, text: `${PROJECT_CONFIG.researchSummary.surveyResponses} Surveys` },
            { icon: Target, text: `${PROJECT_CONFIG.researchSummary.usabilityTasks} Test Tasks` },
          ].map((s) => (
            <div
              key={s.text}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border"
              style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}
            >
              <s.icon className="w-3.5 h-3.5 text-cyan-400" />
              {s.text}
            </div>
          ))}
        </div>
      </div>

      {/* Problem & Goal Statement Banner + ThreeUI Diagnostics */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 studio-card rounded-2xl p-6 flex flex-col justify-between gap-5" data-spec-box>
          <div>
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.15em] text-cyan-400">
              Synthesized Problem Statement
            </span>
            <p className="font-display text-lg sm:text-xl font-medium leading-snug mt-3">
              “{PROJECT_CONFIG.problemStatement}”
            </p>
          </div>
          <div className="pt-4 border-t" style={{ borderColor: 'var(--studio-border)' }}>
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.15em] text-indigo-400">
              Product Goal Statement
            </span>
            <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
              {PROJECT_CONFIG.goalStatement}
            </p>
          </div>
        </div>

        <div className="lg:col-span-4 studio-card rounded-2xl overflow-hidden flex flex-col min-h-[220px]" data-spec-box>
          <div className="px-4 py-2.5 border-b flex items-center justify-between" style={{ borderColor: 'var(--studio-border)' }}>
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--studio-subtle)' }}>
              ThreeUI · Diagnostics Layer
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="flex-1 min-h-[180px] relative">
            <StudioDiagnosticsWidget mode={theme} />
          </div>
        </div>
      </div>

      {/* Bento Quantitative Signals */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {RESEARCH_METRICS.map((m) => {
          const isHighlighted = filter === 'All' || filter === m.category;
          const acc = ACCENT_MAP[m.accent];
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setFilter(filter === m.category ? 'All' : m.category)}
              data-spec-box
              className={`studio-card rounded-2xl p-5 text-left flex flex-col gap-3 cursor-pointer ${
                isHighlighted ? 'opacity-100' : 'opacity-40'
              } ${filter === m.category ? 'border-cyan-400/70' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <RadialGauge value={m.value} stroke={acc.stroke} />
                <span className={`font-mono-spec text-[10px] px-2 py-1 rounded-md ${acc.bg} ${acc.text}`}>
                  {m.category.split(' ')[0]}
                </span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm">{m.label}</h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                  {m.detail}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Insights Filter Pills */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold">Filtered User Quotes &amp; HMW Statements</h3>
          <div className="flex flex-wrap gap-1.5">
            {INSIGHT_CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-cyan-400/15 border-cyan-400 text-cyan-400'
                      : 'border-[var(--studio-border)] text-[var(--studio-muted)] hover:border-[var(--studio-border-strong)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-4">
          {/* Quotes */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {quotes.map((q) => (
              <motion.div
                layout
                key={q.id}
                data-spec-box
                className="studio-card rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Quote className="w-4 h-4 text-cyan-400/70" />
                    <span
                      className={`font-mono-spec text-[10px] px-2 py-0.5 rounded-full ${
                        q.severity === 'High'
                          ? 'bg-rose-400/15 text-rose-400'
                          : 'bg-amber-400/15 text-amber-400'
                      }`}
                    >
                      {q.severity}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">“{q.quote}”</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t text-xs" style={{ borderColor: 'var(--studio-border)' }}>
                  <span className="font-medium">{q.author}</span>
                  <span className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
                    {q.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* HMW Statements */}
          <div className="lg:col-span-5 space-y-3">
            {hmws.map((h) => (
              <motion.div
                layout
                key={h.id}
                data-spec-box
                className="studio-card rounded-2xl p-4 border-l-2 border-l-cyan-400"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono-spec text-[10px] font-bold text-cyan-400">
                    HMW · {h.priority}
                  </span>
                  <span className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
                    {h.category}
                  </span>
                </div>
                <p className="font-display text-sm font-medium leading-snug">{h.question}</p>
                <p className="text-xs mt-2" style={{ color: 'var(--studio-subtle)' }}>
                  Addresses: {h.linkedPain}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Competitive Gap Matrix */}
      <div className="studio-card rounded-2xl p-5 overflow-x-auto" data-spec-box>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display text-base font-semibold">Competitive Gap Analysis</h3>
            <p className="text-xs" style={{ color: 'var(--studio-subtle)' }}>
              Comparing FocusFlow’s planned lo-fi architecture against common productivity tool categories
            </p>
          </div>
          <span className="font-mono-spec text-[10px] text-cyan-400 hidden sm:inline">
            6/6 OPPORTUNITIES ADDRESSED
          </span>
        </div>
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b font-mono-spec text-[11px]" style={{ borderColor: 'var(--studio-border)', color: 'var(--studio-subtle)' }}>
              <th className="text-left py-2.5 pr-4 font-medium">CAPABILITY</th>
              <th className="text-center py-2.5 px-3 text-cyan-400 font-semibold">FOCUSFLOW</th>
              <th className="text-center py-2.5 px-3 font-medium">TO-DO APPS</th>
              <th className="text-center py-2.5 px-3 font-medium">POMODORO</th>
              <th className="text-center py-2.5 px-3 font-medium">HABIT APPS</th>
            </tr>
          </thead>
          <tbody>
            {COMPETITIVE_MATRIX.map((row) => (
              <tr key={row.feature} className="border-b last:border-b-0" style={{ borderColor: 'var(--studio-border)' }}>
                <td className="py-3 pr-4 font-medium">{row.feature}</td>
                <td className="py-3 px-3 text-center"><GapIcon val={row.focusFlow} /></td>
                <td className="py-3 px-3 text-center"><GapIcon val={row.genericTodo} /></td>
                <td className="py-3 px-3 text-center"><GapIcon val={row.pomodoroApp} /></td>
                <td className="py-3 px-3 text-center"><GapIcon val={row.habitTracker} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
