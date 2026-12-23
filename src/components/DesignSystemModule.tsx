import { useState } from 'react';
import { Palette, Type, Sliders, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { ACCENT_PRESETS, type AccentPreset } from '../data/studioV3Data';

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function luminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const chan = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

function contrastRatio(hex1: string, hex2: string) {
  const l1 = luminance(hex1);
  const l2 = luminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function DesignSystemModule({
  accent,
  onSelectAccent,
}: {
  accent: AccentPreset;
  onSelectAccent: (p: AccentPreset) => void;
}) {
  const [radius, setRadius] = useState(14);
  const [spaceUnit, setSpaceUnit] = useState(8);
  const [typeScale, setTypeScale] = useState(1.25);
  const [fgColor, setFgColor] = useState('#f4f4f5');
  const [bgColor, setBgColor] = useState('#09090b');

  const ratio = contrastRatio(fgColor, bgColor);
  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7.0;

  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono-spec text-xs uppercase tracking-[0.18em]" style={{ color: accent.primary }}>
          Module 06 · Live Token Engine
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
          Design System &amp; WCAG Lab
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
          Tune the studio’s live accent palette, spacing rhythm, border radius, and typographic
          ratio in real time — and validate foreground/background contrast against WCAG 2.1 AA/AAA.
        </p>
      </div>

      {/* Live Accent Theme Selector */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ACCENT_PRESETS.map((p) => {
          const active = p.id === accent.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectAccent(p)}
              className="studio-card spotlight-card rounded-2xl p-4 text-left cursor-pointer transition-all"
              style={{
                borderColor: active ? p.primary : undefined,
                boxShadow: active ? `0 0 28px ${p.glow}` : undefined,
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex -space-x-1.5">
                  <span className="w-6 h-6 rounded-full border-2 border-zinc-950" style={{ background: p.primary }} />
                  <span className="w-6 h-6 rounded-full border-2 border-zinc-950" style={{ background: p.secondary }} />
                </div>
                <span className="font-mono-spec text-[9px] uppercase" style={{ color: active ? p.primary : 'var(--studio-subtle)' }}>
                  {active ? 'ACTIVE' : 'APPLY'}
                </span>
              </div>
              <div className="font-display font-bold text-sm">{p.name}</div>
              <div className="font-mono-spec text-[10px] mt-1" style={{ color: 'var(--studio-subtle)' }}>
                {p.primary} → {p.secondary}
              </div>
            </button>
          );
        })}
      </div>

      {/* Playground Row: Spacing/Radius + Type Scale + WCAG */}
      <div className="grid lg:grid-cols-12 gap-4">
        {/* Geometry Playground */}
        <div className="lg:col-span-5 studio-card spotlight-card rounded-2xl p-5 space-y-5">
          <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase tracking-[0.14em]" style={{ color: accent.primary }}>
            <Sliders className="w-3.5 h-3.5" />
            Spatial Geometry Controls
          </div>

          <div className="space-y-4">
            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Corner Radius Token</span>
                <span className="font-mono-spec" style={{ color: accent.primary }}>{radius}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={28}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Base Spacing Grid Unit</span>
                <span className="font-mono-spec" style={{ color: accent.primary }}>{spaceUnit}pt</span>
              </div>
              <input
                type="range"
                min={4}
                max={12}
                step={2}
                value={spaceUnit}
                onChange={(e) => setSpaceUnit(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span>Modular Type Ratio</span>
                <span className="font-mono-spec" style={{ color: accent.primary }}>{typeScale.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={1.12}
                max={1.4}
                step={0.02}
                value={typeScale}
                onChange={(e) => setTypeScale(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
          </div>

          {/* Live token preview card */}
          <div
            className="border transition-all"
            style={{
              borderRadius: `${radius}px`,
              padding: `${spaceUnit * 2}px`,
              borderColor: 'var(--studio-border-strong)',
              background: 'var(--studio-surface-2)',
            }}
          >
            <div className="flex items-center justify-between" style={{ gap: `${spaceUnit}px` }}>
              <div>
                <div className="font-display font-bold text-sm">DSA Practice Card</div>
                <div className="text-[11px]" style={{ color: 'var(--studio-subtle)' }}>
                  Spacing {spaceUnit * 2}px · Radius {radius}px
                </div>
              </div>
              <button
                type="button"
                style={{
                  borderRadius: `${Math.max(4, radius - 4)}px`,
                  background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})`,
                }}
                className="px-3 py-1.5 text-zinc-950 font-bold text-[11px]"
              >
                Start ▶
              </button>
            </div>
          </div>
        </div>

        {/* Live Type Scale */}
        <div className="lg:col-span-4 studio-card spotlight-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase tracking-[0.14em]" style={{ color: accent.secondary }}>
            <Type className="w-3.5 h-3.5" />
            Typography Hierarchy
          </div>
          <div className="space-y-3">
            {[
              { name: 'Display / H1', mult: Math.pow(typeScale, 3), family: 'font-display font-bold', sample: 'FocusFlow' },
              { name: 'Heading / H2', mult: Math.pow(typeScale, 2), family: 'font-display font-semibold', sample: 'Today’s Queue' },
              { name: 'Body / Card', mult: Math.pow(typeScale, 0.5), family: 'font-medium', sample: 'Plan calmly & focus.' },
              { name: 'Mono / Token', mult: 0.85, family: 'font-mono-spec', sample: '390×844 · 8pt GRID' },
            ].map((t) => {
              const px = Math.min(44, Math.round(13 * t.mult));
              return (
                <div key={t.name} className="pb-2.5 border-b last:border-b-0" style={{ borderColor: 'var(--studio-border)' }}>
                  <div className="flex justify-between font-mono-spec text-[9px]" style={{ color: 'var(--studio-subtle)' }}>
                    <span>{t.name}</span>
                    <span>{px}px</span>
                  </div>
                  <div className={`${t.family} truncate leading-tight mt-0.5`} style={{ fontSize: `${px}px` }}>
                    {t.sample}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* WCAG 2.1 Live Contrast Checker */}
        <div className="lg:col-span-3 studio-card spotlight-card rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase tracking-[0.14em] text-emerald-400">
              <Palette className="w-3.5 h-3.5" />
              WCAG Contrast Lab
            </div>

            <div
              className="rounded-xl p-4 border text-center"
              style={{ background: bgColor, color: fgColor, borderColor: 'var(--studio-border-strong)' }}
            >
              <div className="font-display text-lg font-bold">Aa Bb 25:00</div>
              <div className="font-mono-spec text-[10px] opacity-80 mt-0.5">Live Sample Text</div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="text-[10px] font-mono-spec block space-y-1">
                <span style={{ color: 'var(--studio-subtle)' }}>TEXT</span>
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="w-full h-8 rounded cursor-pointer bg-transparent"
                />
              </label>
              <label className="text-[10px] font-mono-spec block space-y-1">
                <span style={{ color: 'var(--studio-subtle)' }}>SURFACE</span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full h-8 rounded cursor-pointer bg-transparent"
                />
              </label>
            </div>
          </div>

          <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--studio-border)' }}>
            <div>
              <div className="font-mono-spec text-2xl font-bold">{ratio.toFixed(1)}:1</div>
              <div className="font-mono-spec text-[9px]" style={{ color: 'var(--studio-subtle)' }}>CONTRAST RATIO</div>
            </div>
            <div className="flex flex-col gap-1 items-end">
              <span className={`inline-flex items-center gap-1 font-mono-spec text-[10px] px-2 py-0.5 rounded-full ${passAA ? 'bg-emerald-400/15 text-emerald-400' : 'bg-rose-400/15 text-rose-400'}`}>
                {passAA ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                AA {passAA ? 'PASS' : 'FAIL'}
              </span>
              <span className={`font-mono-spec text-[10px] px-2 py-0.5 rounded-full ${passAAA ? 'bg-emerald-400/15 text-emerald-400' : 'bg-amber-400/15 text-amber-400'}`}>
                AAA {passAAA ? 'PASS' : 'PARTIAL'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Component State Matrix */}
      <div className="studio-card spotlight-card rounded-2xl p-5 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-display font-bold text-base">
            <Sparkles className="w-4 h-4" style={{ color: accent.primary }} />
            Interactive Component State Matrix
          </div>
          <span className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
            LIVE TOKENS APPLIED
          </span>
        </div>

        <table className="w-full min-w-[640px] text-xs">
          <thead>
            <tr className="border-b font-mono-spec text-[10px]" style={{ borderColor: 'var(--studio-border)', color: 'var(--studio-subtle)' }}>
              <th className="text-left py-2 pr-4">COMPONENT</th>
              <th className="text-center py-2 px-3">DEFAULT</th>
              <th className="text-center py-2 px-3">ACTIVE / SELECTED</th>
              <th className="text-center py-2 px-3">DISABLED</th>
              <th className="text-center py-2 px-3">ERROR / WARN</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b" style={{ borderColor: 'var(--studio-border)' }}>
              <td className="py-3.5 pr-4 font-semibold">Primary CTA Button</td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-4 py-1.5 font-bold text-zinc-950" style={{ borderRadius: Math.max(4, radius - 4), background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})` }}>
                  Start Focus
                </span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-4 py-1.5 font-bold text-zinc-950 ring-4" style={{ borderRadius: Math.max(4, radius - 4), background: accent.primary, boxShadow: `0 0 0 4px ${accent.glow}` }}>
                  Active
                </span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-4 py-1.5 font-semibold opacity-35 border" style={{ borderRadius: Math.max(4, radius - 4), borderColor: 'var(--studio-border-strong)' }}>
                  Locked
                </span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-4 py-1.5 font-semibold bg-rose-500/20 text-rose-400 border border-rose-400/40" style={{ borderRadius: Math.max(4, radius - 4) }}>
                  Retry
                </span>
              </td>
            </tr>
            <tr className="border-b" style={{ borderColor: 'var(--studio-border)' }}>
              <td className="py-3.5 pr-4 font-semibold">Input Field</td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block w-28 py-1.5 border text-[11px]" style={{ borderRadius: Math.max(4, radius - 6), borderColor: 'var(--studio-border-strong)', color: 'var(--studio-subtle)' }}>
                  Habit title…
                </span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block w-28 py-1.5 border text-[11px]" style={{ borderRadius: Math.max(4, radius - 6), borderColor: accent.primary, boxShadow: `0 0 0 3px ${accent.glow}` }}>
                  DSA Trees|
                </span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block w-28 py-1.5 border opacity-40 text-[11px]" style={{ borderRadius: Math.max(4, radius - 6), borderColor: 'var(--studio-border)' }}>
                  Read-only
                </span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block w-28 py-1.5 border border-rose-400 text-rose-400 text-[11px]" style={{ borderRadius: Math.max(4, radius - 6) }}>
                  Required *
                </span>
              </td>
            </tr>
            <tr>
              <td className="py-3.5 pr-4 font-semibold">Status Chip</td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-2.5 py-1 rounded-full border font-mono-spec text-[10px]" style={{ borderColor: 'var(--studio-border-strong)' }}>25 min</span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-2.5 py-1 rounded-full font-mono-spec text-[10px] font-bold" style={{ background: accent.glow, color: accent.primary }}>● Focusing</span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-2.5 py-1 rounded-full font-mono-spec text-[10px] opacity-40 bg-white/10">Muted</span>
              </td>
              <td className="py-3.5 px-3 text-center">
                <span className="inline-block px-2.5 py-1 rounded-full font-mono-spec text-[10px] bg-amber-400/15 text-amber-400">Missed</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
