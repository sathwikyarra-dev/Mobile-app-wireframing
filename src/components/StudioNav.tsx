import { motion } from 'framer-motion';
import { Sun, Moon, ScanEye, Search, PlayCircle } from 'lucide-react';
import { WireCraftLogo } from './WireCraftLogo';
import type { AccentPreset } from '../data/studioV3Data';

export type StudioTab = 'research' | 'personas' | 'flows' | 'wireframes' | 'thinking' | 'tokens';

export const STUDIO_TABS: { id: StudioTab; code: string; label: string }[] = [
  { id: 'research', code: '01', label: 'Research' },
  { id: 'personas', code: '02', label: 'Personas' },
  { id: 'flows', code: '03', label: 'Flows' },
  { id: 'wireframes', code: '04', label: 'Wireframes' },
  { id: 'thinking', code: '05', label: 'Thinking' },
  { id: 'tokens', code: '06', label: 'Tokens' },
];

export function StudioNav({
  activeTab,
  onSelectTab,
  theme,
  accent,
  onToggleTheme,
  xray,
  onToggleXray,
  onOpenPalette,
  onReplayIntro,
}: {
  activeTab: StudioTab;
  onSelectTab: (tab: StudioTab) => void;
  theme: 'dark' | 'light';
  accent: AccentPreset;
  onToggleTheme: () => void;
  xray: boolean;
  onToggleXray: () => void;
  onOpenPalette: () => void;
  onReplayIntro: () => void;
}) {
  return (
    <header className="fixed top-3.5 inset-x-0 z-50 px-3 sm:px-4 flex justify-center pointer-events-none no-print">
      <div
        className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-2xl border backdrop-blur-xl shadow-2xl max-w-full overflow-x-auto"
        style={{
          background:
            theme === 'dark' ? 'rgba(10, 10, 14, 0.86)' : 'rgba(255, 255, 255, 0.9)',
          borderColor: 'var(--studio-border-strong)',
        }}
      >
        {/* Bespoke Brand Logo */}
        <a
          href="#hero"
          className="hidden sm:flex items-center pl-1 pr-3 border-r shrink-0"
          style={{ borderColor: 'var(--studio-border)' }}
        >
          <WireCraftLogo size={28} wordmark />
        </a>

        {/* Animated Top Dock Tabs */}
        <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Workspace Modules">
          {STUDIO_TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTab(t.id)}
                className="relative px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  color: active ? '#09090b' : 'var(--studio-muted)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="dock-active-pill-v3"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl"
                    style={{
                      zIndex: -1,
                      background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})`,
                    }}
                  />
                )}
                <span className="font-mono-spec text-[10px] opacity-70 mr-1 hidden lg:inline">
                  {t.code}
                </span>
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls (No Export Button) */}
        <div
          className="flex items-center gap-1 pl-2 border-l shrink-0"
          style={{ borderColor: 'var(--studio-border)' }}
        >
          <button
            type="button"
            onClick={onOpenPalette}
            title="Command Palette (Cmd+K / Ctrl+K)"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-mono-spec text-[var(--studio-muted)] hover:text-[var(--studio-ink)] cursor-pointer transition-colors"
            style={{ borderColor: 'var(--studio-border)' }}
          >
            <Search className="w-3 h-3" />
            <span>⌘K</span>
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay 3-Second Launch Intro"
            className="p-1.5 rounded-lg text-[var(--studio-muted)] hover:text-cyan-400 cursor-pointer transition-colors"
          >
            <PlayCircle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleXray}
            title="Toggle X-Ray Spec Outlines"
            className="p-1.5 rounded-lg border text-xs transition-colors cursor-pointer"
            style={{
              borderColor: xray ? accent.primary : 'transparent',
              color: xray ? accent.primary : 'var(--studio-muted)',
              background: xray ? accent.glow : 'transparent',
            }}
          >
            <ScanEye className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            className="p-1.5 rounded-lg text-[var(--studio-muted)] hover:text-[var(--studio-ink)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
