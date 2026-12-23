import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Layers,
  Smartphone,
  ScanEye,
  Flame,
  Sun,
  Moon,
  PlayCircle,
  MessageSquarePlus,
  CornerDownLeft,
  Palette,
} from 'lucide-react';
import { WIREFRAME_SCREENS, type WireframeScreenId } from '../data/uxCaseStudy';
import { ACCENT_PRESETS, type AccentPreset } from '../data/studioV3Data';
import { STUDIO_TABS, type StudioTab } from './StudioNav';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof Search;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  xray,
  heatmap,
  commentMode,
  onSelectTab,
  onSelectScreen,
  onSelectAccent,
  onToggleXray,
  onToggleHeatmap,
  onToggleComments,
  onToggleTheme,
  onReplayIntro,
}: {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  xray: boolean;
  heatmap: boolean;
  commentMode: boolean;
  onSelectTab: (tab: StudioTab) => void;
  onSelectScreen: (id: WireframeScreenId) => void;
  onSelectAccent: (p: AccentPreset) => void;
  onToggleXray: () => void;
  onToggleHeatmap: () => void;
  onToggleComments: () => void;
  onToggleTheme: () => void;
  onReplayIntro: () => void;
}) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const modActions: CommandAction[] = STUDIO_TABS.map((t) => ({
      id: `mod-${t.id}`,
      group: 'Workspace Modules',
      label: `${t.code} · ${t.label}`,
      hint: 'Navigate',
      icon: Layers,
      run: () => onSelectTab(t.id),
    }));

    const screenActions: CommandAction[] = WIREFRAME_SCREENS.map((s) => ({
      id: `scr-${s.id}`,
      group: 'Wireframe Screens (S1–S8)',
      label: `${s.id} — ${s.title}`,
      hint: s.shortTitle,
      icon: Smartphone,
      run: () => onSelectScreen(s.id),
    }));

    const accents: CommandAction[] = ACCENT_PRESETS.map((p) => ({
      id: `acc-${p.id}`,
      group: 'Live Accent Tokens',
      label: `Apply ${p.name} Theme`,
      hint: p.primary,
      icon: Palette,
      run: () => onSelectAccent(p),
    }));

    const controls: CommandAction[] = [
      {
        id: 'act-xray',
        group: 'Studio Controls',
        label: `${xray ? 'Disable' : 'Enable'} X-Ray Spec Outlines`,
        hint: 'Overlay',
        icon: ScanEye,
        run: onToggleXray,
      },
      {
        id: 'act-heatmap',
        group: 'Studio Controls',
        label: `${heatmap ? 'Hide' : 'Show'} Usability Heatmap`,
        hint: '4',
        icon: Flame,
        run: onToggleHeatmap,
      },
      {
        id: 'act-comment',
        group: 'Studio Controls',
        label: `${commentMode ? 'Exit' : 'Enter'} Critique Comment Mode`,
        hint: 'C',
        icon: MessageSquarePlus,
        run: onToggleComments,
      },
      {
        id: 'act-theme',
        group: 'Studio Controls',
        label: `Switch to ${theme === 'dark' ? 'Light Blueprint' : 'Obsidian Dark'} Mode`,
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: onToggleTheme,
      },
      {
        id: 'act-intro',
        group: 'Studio Controls',
        label: 'Replay 3-Second Launch Intro',
        hint: '00:03',
        icon: PlayCircle,
        run: onReplayIntro,
      },
    ];

    return [...controls, ...accents, ...modActions, ...screenActions];
  }, [
    theme,
    xray,
    heatmap,
    commentMode,
    onSelectTab,
    onSelectScreen,
    onSelectAccent,
    onToggleXray,
    onToggleHeatmap,
    onToggleComments,
    onToggleTheme,
    onReplayIntro,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => (c + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => (c - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter' && filtered[cursor]) {
        e.preventDefault();
        filtered[cursor].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, cursor, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandAction; idx: number }[]>();
    filtered.forEach((item, idx) => {
      const arr = map.get(item.group) ?? [];
      arr.push({ item, idx });
      map.set(item.group, arr);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4 no-print"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            style={{
              background:
                theme === 'dark' ? 'rgba(15, 15, 20, 0.95)' : 'rgba(255, 255, 255, 0.97)',
              borderColor: 'var(--studio-border-strong)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: 'var(--studio-border)' }}
            >
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                placeholder="Jump to module, screen (S1–S8), accent token, or toggle heatmap…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--studio-subtle)]"
              />
              <kbd className="font-mono-spec text-[10px] px-1.5 py-0.5 rounded border border-[var(--studio-border-strong)] text-[var(--studio-subtle)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2 space-y-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--studio-subtle)]">
                  No matching commands for “{query}”
                </div>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group}>
                    <div className="px-2.5 py-1 font-mono-spec text-[9px] uppercase tracking-[0.16em] text-[var(--studio-subtle)]">
                      {group}
                    </div>
                    {entries.map(({ item, idx }) => {
                      const active = idx === cursor;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setCursor(idx)}
                          onClick={() => {
                            item.run();
                            onClose();
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-medium cursor-pointer transition-colors ${
                            active
                              ? 'bg-cyan-400/15 text-cyan-400'
                              : 'text-[var(--studio-ink)] hover:bg-white/5'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <item.icon className="w-4 h-4 shrink-0 opacity-80" />
                            <span className="truncate">{item.label}</span>
                          </span>
                          <span className="flex items-center gap-2 shrink-0">
                            {item.hint && (
                              <span className="font-mono-spec text-[10px] text-[var(--studio-subtle)]">
                                {item.hint}
                              </span>
                            )}
                            {active && <CornerDownLeft className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div
              className="px-4 py-2 border-t flex items-center justify-between font-mono-spec text-[10px]"
              style={{
                borderColor: 'var(--studio-border)',
                color: 'var(--studio-subtle)',
              }}
            >
              <span>↑ ↓ Navigate · ↵ Execute · ← → Frames · 1–4 Modes</span>
              <span>WireCraft v3.0</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
