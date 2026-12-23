import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Palette, ScanEye, Sparkles } from 'lucide-react';
import { PROJECT_CONFIG, WIREFRAME_SCREENS, type WireframeScreenId } from '../data/uxCaseStudy';
import type { AccentPreset } from '../data/studioV3Data';
import { HeroShaderCanvas } from './ThreeUIAdapters';

export function HeroSection({
  theme,
  accent,
  onLaunchWorkbench,
  onOpenTokens,
  onToggleXray,
  xray,
  onPickScreen,
}: {
  theme: 'dark' | 'light';
  accent: AccentPreset;
  onLaunchWorkbench: () => void;
  onOpenTokens: () => void;
  onToggleXray: () => void;
  xray: boolean;
  onPickScreen: (id: WireframeScreenId) => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ribbonScreens = WIREFRAME_SCREENS.slice(0, 5);

  return (
    <section
      id="hero"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: nx * 10, y: ny * -8 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-[92vh] pt-28 pb-16 px-6 flex flex-col items-center justify-center overflow-hidden border-b"
      style={{ borderColor: 'var(--studio-border)' }}
    >
      {/* ThreeUI WebGL Shader Background */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroShaderCanvas mode={theme} />
        <div
          className="absolute inset-0"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse at 50% 42%, transparent 15%, #09090b 84%)'
                : 'radial-gradient(ellipse at 50% 42%, transparent 15%, #f5f7fa 84%)',
          }}
        />
      </div>

      {/* Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-mono-spec text-[11px] uppercase tracking-[0.14em] mb-6"
          style={{
            background: theme === 'dark' ? 'rgba(9,9,11,0.75)' : 'rgba(255,255,255,0.85)',
            borderColor: 'var(--studio-border-strong)',
            color: accent.primary,
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          WireCraft Studio v3.0 · Spatial UX Architecture
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.03]"
        >
          Spatial Blueprints for{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})`,
            }}
          >
            {PROJECT_CONFIG.appName}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="mt-5 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'var(--studio-muted)' }}
        >
          An interactive mobile app wireframing &amp; UX engineering platform powered by{' '}
          <strong style={{ color: 'var(--studio-ink)' }}>ThreeUI</strong> — combining discovery
          analytics, empathy maps, live node flows, multi-device wireframes, heuristic audits, A/B
          validation, and a real-time Design Token &amp; WCAG Lab.
        </motion.p>

        {/* Primary CTAs (Export button removed cleanly) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={onLaunchWorkbench}
            className="glass-shader-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm text-zinc-950 cursor-pointer hover:scale-[1.02] transition-transform"
            style={{
              background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})`,
              boxShadow: `0 0 34px ${accent.glow}`,
            }}
          >
            Launch Wireframe Workbench
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenTokens}
            className="glass-shader-btn inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm border cursor-pointer transition-colors"
            style={{
              background: theme === 'dark' ? 'rgba(24,24,30,0.78)' : 'rgba(255,255,255,0.88)',
              borderColor: 'var(--studio-border-strong)',
            }}
          >
            <Palette className="w-4 h-4" style={{ color: accent.primary }} />
            Open Design System Lab
          </button>

          <button
            type="button"
            onClick={onToggleXray}
            className="glass-shader-btn inline-flex items-center gap-2 px-4 py-3 rounded-2xl font-mono-spec text-xs font-semibold border cursor-pointer transition-colors"
            style={{
              borderColor: xray ? accent.primary : 'var(--studio-border-strong)',
              color: xray ? accent.primary : 'var(--studio-muted)',
              background: xray ? accent.glow : 'transparent',
            }}
          >
            <ScanEye className="w-4 h-4" />
            X-Ray Specs: {xray ? 'ON' : 'OFF'}
          </button>
        </motion.div>

        {/* Architecture Telemetry Strip */}
        <div
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 py-2.5 rounded-2xl border font-mono-spec text-[11px]"
          style={{
            background: theme === 'dark' ? 'rgba(17,17,21,0.72)' : 'rgba(255,255,255,0.78)',
            borderColor: 'var(--studio-border)',
            color: 'var(--studio-subtle)',
          }}
        >
          <span><strong style={{ color: accent.primary }}>94/100</strong> AVG UX SCORE</span>
          <span>•</span>
          <span>8 WIREFRAME FRAMES</span>
          <span>•</span>
          <span>3 DEVICE VIEWPORTS</span>
          <span>•</span>
          <span>LIVE A/B LAB</span>
          <span>•</span>
          <span>WCAG 2.1 CHECKER</span>
        </div>
      </div>

      {/* 3D Perspective Wireframe Showcase Ribbon */}
      <div
        className="relative z-10 mt-14 w-full max-w-6xl mx-auto"
        style={{ perspective: '1200px' }}
      >
        <div
          className="flex items-center justify-center gap-3 sm:gap-5 px-2 transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${5 + tilt.y}deg) rotateY(${tilt.x}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {ribbonScreens.map((screen, idx) => {
            const centerOffset = idx - 2;
            const translateY = Math.abs(centerOffset) * 18;
            const rotateY = centerOffset * -10;
            const scale = idx === 2 ? 1.04 : 1 - Math.abs(centerOffset) * 0.06;

            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => onPickScreen(screen.id)}
                data-spec-box
                className="group relative w-[135px] sm:w-[175px] aspect-[390/760] rounded-[22px] border p-2.5 text-left transition-all duration-300 hover:-translate-y-3 cursor-pointer shrink-0 shadow-2xl"
                style={{
                  background: theme === 'dark' ? '#121217' : '#ffffff',
                  borderColor: idx === 2 ? accent.primary : 'var(--studio-border-strong)',
                  transform: `translateY(${translateY}px) rotateY(${rotateY}deg) scale(${scale})`,
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-spec text-[9px] font-semibold" style={{ color: accent.primary }}>
                    {screen.id}
                  </span>
                  <span className="w-8 h-1 rounded-full bg-current opacity-20" />
                </div>

                <div className="space-y-2 h-[82%] flex flex-col">
                  <div className="h-3 w-3/4 rounded bg-current opacity-20" />
                  <div className="h-2.5 w-1/2 rounded bg-current opacity-10" />
                  {idx === 0 && (
                    <div className="flex-1 rounded-xl border border-dashed border-current/25 flex items-center justify-center">
                      <span className="font-mono-spec text-[8px] opacity-45">[HERO]</span>
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="grid grid-cols-2 gap-1.5 flex-1">
                      {[1, 2, 3, 4].map((n) => (
                        <div
                          key={n}
                          className="rounded-lg border"
                          style={{
                            borderColor: n <= 2 ? accent.primary : 'var(--studio-border-strong)',
                            background: n <= 2 ? accent.glow : 'transparent',
                          }}
                        />
                      ))}
                    </div>
                  )}
                  {idx === 2 && (
                    <div className="space-y-1.5 flex-1">
                      <div
                        className="h-10 rounded-lg border p-1.5 flex flex-col justify-end"
                        style={{ borderColor: accent.primary, background: accent.glow }}
                      >
                        <div className="h-1.5 w-2/3 rounded" style={{ background: accent.primary }} />
                      </div>
                      {[1, 2, 3].map((n) => (
                        <div
                          key={n}
                          className="h-8 rounded-lg border border-current/15 bg-current/5 px-1.5 flex items-center justify-between"
                        >
                          <div className="w-2.5 h-2.5 rounded border border-current/35" />
                          <div className="h-1.5 flex-1 mx-1.5 rounded bg-current/15" />
                          <div className="w-3.5 h-3.5 rounded-full bg-current/25" />
                        </div>
                      ))}
                    </div>
                  )}
                  {idx === 3 && (
                    <div className="mt-auto h-[82%] rounded-xl border border-current/25 bg-current/5 p-1.5 space-y-1.5">
                      <div className="h-1 w-8 mx-auto rounded bg-current/30" />
                      <div className="h-5 rounded border border-current/20 bg-current/5" />
                      <div className="flex gap-1">
                        <div className="h-4 flex-1 rounded bg-current/20" />
                        <div className="h-4 flex-1 rounded bg-current/10" />
                      </div>
                      <div className="h-5 rounded border border-current/20" />
                      <div className="h-6 rounded mt-auto" style={{ background: accent.glow }} />
                    </div>
                  )}
                  {idx === 4 && (
                    <div className="flex-1 flex flex-col items-center justify-center gap-3">
                      <div
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-[5px] grid place-items-center"
                        style={{
                          borderColor: 'rgba(148,163,184,0.2)',
                          borderTopColor: accent.primary,
                          borderRightColor: accent.secondary,
                        }}
                      >
                        <span className="font-mono-spec text-[9px] font-bold">25:00</span>
                      </div>
                      <div className="flex gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-current/15" />
                        <div className="w-7 h-7 rounded-full" style={{ background: accent.primary }} />
                        <div className="w-5 h-5 rounded-full bg-current/15" />
                      </div>
                    </div>
                  )}
                  <div className="h-5 rounded-lg bg-current/10 mt-auto flex items-center justify-around px-1">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <span
                        key={d}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background: d === Math.min(idx + 1, 5) ? accent.primary : 'rgba(148,163,184,0.4)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <span className="font-display text-[11px] font-semibold truncate">
                    {screen.shortTitle}
                  </span>
                  <span
                    className="font-mono-spec text-[9px] opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: accent.primary }}
                  >
                    OPEN
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
