import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, MapPin, RotateCw, ArrowUpRight, AlertCircle } from 'lucide-react';
import { PERSONAS, type Persona } from '../data/uxCaseStudy';

function EmpathyQuad({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent: string;
}) {
  return (
    <div
      className="rounded-xl p-3.5 border"
      style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 rounded-full" style={{ background: accent }} />
        <span className="font-mono-spec text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--studio-subtle)' }}>
          {title}
        </span>
      </div>
      <ul className="space-y-1.5 text-xs leading-relaxed">
        {items.map((item) => (
          <li key={item} style={{ color: 'var(--studio-muted)' }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PersonaCard({ p, active, onSelect }: { p: Persona; active: boolean; onSelect: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -3 }}
      data-spec-box
      className={`studio-card rounded-2xl p-5 text-left flex flex-col gap-4 cursor-pointer ${
        active ? 'border-cyan-400/80 shadow-[0_0_28px_rgba(34,211,238,0.12)]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl font-display font-bold text-base grid place-items-center text-zinc-950 shrink-0"
            style={{ background: p.accentColor }}
          >
            {p.initials}
          </div>
          <div>
            <h3 className="font-display font-bold text-base leading-tight">{p.name}</h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--studio-subtle)' }}>
              {p.age} · {p.role}
            </p>
          </div>
        </div>
        <span
          className="font-mono-spec text-[10px] px-2 py-1 rounded-full border shrink-0"
          style={{
            borderColor: active ? p.accentColor : 'var(--studio-border)',
            color: active ? p.accentColor : 'var(--studio-subtle)',
          }}
        >
          {active ? 'INSPECTING' : 'VIEW MAP'}
        </span>
      </div>

      <div>
        <span className="font-mono-spec text-[10px] uppercase tracking-[0.12em]" style={{ color: p.accentColor }}>
          {p.archetype}
        </span>
        <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
          {p.bio}
        </p>
      </div>

      <div className="mt-auto pt-3 border-t flex items-center justify-between text-xs" style={{ borderColor: 'var(--studio-border)' }}>
        <span className="inline-flex items-center gap-1" style={{ color: 'var(--studio-subtle)' }}>
          <MapPin className="w-3.5 h-3.5" />
          {p.location}
        </span>
        <span className="font-mono-spec font-semibold" style={{ color: p.accentColor }}>
          {p.primaryMetric.value}
        </span>
      </div>
    </motion.button>
  );
}

export function PersonasModule() {
  const [selectedId, setSelectedId] = useState(PERSONAS[0].id);
  const [viewMode, setViewMode] = useState<'empathy' | 'goals'>('empathy');

  const active = PERSONAS.find((p) => p.id === selectedId) ?? PERSONAS[0];

  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono-spec text-xs uppercase tracking-[0.18em] text-indigo-400">
          Module 02 · Human Context
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          User Personas &amp; Empathy Maps
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
          Select any persona card below to inspect their 4-quadrant Empathy Map, device context,
          core goals vs. frustrations, and realistic usage scenario.
        </p>
      </div>

      {/* 3 Persona Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {PERSONAS.map((p) => (
          <PersonaCard
            key={p.id}
            p={p}
            active={p.id === active.id}
            onSelect={() => setSelectedId(p.id)}
          />
        ))}
      </div>

      {/* Expanded Empathy Map / Goals Flip Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${active.id}-${viewMode}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          data-spec-box
          className="studio-card rounded-2xl p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--studio-border)' }}>
            <div className="flex items-center gap-3.5">
              <div
                className="w-11 h-11 rounded-xl font-display font-bold text-sm grid place-items-center text-zinc-950"
                style={{ background: active.accentColor }}
              >
                {active.initials}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">
                  {active.name} —{' '}
                  <span className="font-normal" style={{ color: 'var(--studio-muted)' }}>
                    {active.archetype}
                  </span>
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs mt-0.5" style={{ color: 'var(--studio-subtle)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Smartphone className="w-3.5 h-3.5" style={{ color: active.accentColor }} />
                    {active.device}
                  </span>
                  <span>·</span>
                  <span>{active.primaryMetric.label}: <strong style={{ color: 'var(--studio-ink)' }}>{active.primaryMetric.value}</strong></span>
                </div>
              </div>
            </div>

            {/* Flip / Mode Toggle */}
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'empathy' ? 'goals' : 'empathy')}
              className="glass-shader-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
              style={{
                background: 'var(--studio-surface-2)',
                borderColor: 'var(--studio-border-strong)',
              }}
            >
              <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
              {viewMode === 'empathy' ? 'Flip to Goals & Frustrations' : 'Flip to Empathy Map'}
            </button>
          </div>

          {viewMode === 'empathy' ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <EmpathyQuad title="Says" items={active.empathyMap.says} accent="#22d3ee" />
              <EmpathyQuad title="Thinks" items={active.empathyMap.thinks} accent="#818cf8" />
              <EmpathyQuad title="Does" items={active.empathyMap.does} accent="#34d399" />
              <EmpathyQuad title="Feels" items={active.empathyMap.feels} accent="#fbbf24" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-4 border"
                style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                  <h4 className="font-mono-spec text-xs font-bold uppercase tracking-[0.12em] text-emerald-400">
                    Core Goals
                  </h4>
                </div>
                <ul className="space-y-2 text-sm">
                  {active.goals.map((g) => (
                    <li key={g} className="flex gap-2.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-xl p-4 border"
                style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <h4 className="font-mono-spec text-xs font-bold uppercase tracking-[0.12em] text-rose-400">
                    Key Frustrations
                  </h4>
                </div>
                <ul className="space-y-2 text-sm">
                  {active.frustrations.map((f) => (
                    <li key={f} className="flex gap-2.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                      <span className="text-rose-400 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Scenario & Context strip */}
          <div
            className="rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
          >
            <div>
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.15em]" style={{ color: active.accentColor }}>
                Signature Usage Scenario
              </span>
              <p className="text-sm mt-1 leading-relaxed">{active.scenario}</p>
            </div>
            <p className="text-xs sm:max-w-[260px] shrink-0" style={{ color: 'var(--studio-subtle)' }}>
              <strong style={{ color: 'var(--studio-ink)' }}>Context:</strong> {active.context}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
