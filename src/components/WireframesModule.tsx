import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Grid2X2,
  Smartphone,
  Columns2,
  ZoomIn,
  ZoomOut,
  Ruler,
  MousePointerClick,
  PenTool,
  Flame,
  MessageSquarePlus,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { WIREFRAME_SCREENS, type WireframeScreenId } from '../data/uxCaseStudy';
import { SCREEN_HEURISTIC_AUDITS } from '../data/studioV3Data';
import {
  MobileScreenRenderer,
  type WireframeMode,
  type ProtoHabit,
} from './WireframeScreens';
import { StudioWireframeFormsWidget } from './ThreeUIAdapters';
import { HeatmapOverlay } from './HeatmapOverlay';
import {
  CommentPinLayer,
  CommentThreadList,
  type CritiqueComment,
} from './CommentPins';

export type WorkbenchViewMode = 'lofi' | 'redline' | 'prototype' | 'heatmap';
type CanvasLayout = 'single' | 'split' | 'grid';

const INITIAL_HABITS: ProtoHabit[] = [
  { id: 'p1', title: 'DSA Practice — Trees', category: 'Coding', duration: 25, time: '19:00', done: false },
  { id: 'p2', title: 'System Design Notes', category: 'Exam', duration: 45, time: '20:15', done: false },
  { id: 'p3', title: 'Read 20 pages', category: 'Reading', duration: 25, time: '21:30', done: true },
  { id: 'p4', title: 'Morning Stretch', category: 'Health', duration: 15, time: '08:00', done: true },
];

const V1_ROUGH_NOTES: Record<WireframeScreenId, string[]> = {
  S1: ['Required email + password wall before previewing value', 'Stock-style hero banner pushed primary CTA below fold', 'No Skip option for returning learners'],
  S2: ['9-field dropdown onboarding survey', 'No pre-selected sprint length default', 'Tiny 18px checkbox targets'],
  S3: ['Red overdue badge banner caused anxiety', 'Timer buried 3 taps inside Tools tab', 'Tight 8px spacing caused checkbox mis-taps'],
  S4: ['Full-page navigation lost Today context', '6 mandatory fields before saving habit', 'Cancel and Save had identical button width'],
  S5: ['Reset button placed next to Pause at same size', 'Non-tabular timer font jittered every second', 'No inline DND or ambient audio cue'],
  S6: ['Dense text labels cramped calendar cells', 'No clear evening time-rail alignment', 'No empty-state schedule button'],
  S7: ['Binary streak-only hero metric caused churn', 'No horizontal goal benchmark line on chart', 'Complex multi-date filter dropdown'],
  S8: ['Hourly push reminders enabled by default', 'No quiet hours overnight protection', 'No CSV export / data portability option'],
};

export function WireframesModule({
  theme,
  selectedScreenId,
  onSelectScreen,
  viewMode,
  onChangeViewMode,
  commentMode,
  onToggleCommentMode,
  comments,
  onAddComment,
  onToggleCommentResolved,
  onDeleteComment,
  onNotify,
}: {
  theme: 'dark' | 'light';
  selectedScreenId: WireframeScreenId;
  onSelectScreen: (id: WireframeScreenId) => void;
  viewMode: WorkbenchViewMode;
  onChangeViewMode: (m: WorkbenchViewMode) => void;
  commentMode: boolean;
  onToggleCommentMode: () => void;
  comments: CritiqueComment[];
  onAddComment: (c: Omit<CritiqueComment, 'id' | 'createdAt' | 'resolved'>) => void;
  onToggleCommentResolved: (id: string) => void;
  onDeleteComment: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [canvasView, setCanvasView] = useState<CanvasLayout>('single');
  const [devicePreset, setDevicePreset] = useState<'iphone' | 'pixel' | 'se'>('iphone');
  const [zoom, setZoom] = useState(1);
  const [activePin, setActivePin] = useState<number>(1);
  const [inspectorTab, setInspectorTab] = useState<'specs' | 'audit' | 'comments'>('specs');
  const [selectedCommentId, setSelectedCommentId] = useState<string | null>(null);
  const [pendingPin, setPendingPin] = useState<{ x: number; y: number } | null>(null);
  const [draftAuthor, setDraftAuthor] = useState('Design Reviewer');
  const [draftText, setDraftText] = useState('');
  const [habits, setHabits] = useState<ProtoHabit[]>(INITIAL_HABITS);
  const [activeFocusTitle, setActiveFocusTitle] = useState('DSA Practice — Trees');
  const [journeyPath, setJourneyPath] = useState<WireframeScreenId[]>([selectedScreenId]);

  const deviceDims =
    devicePreset === 'pixel'
      ? { label: 'Pixel 8', spec: '412 × 915', w: 320, h: 644 }
      : devicePreset === 'se'
        ? { label: 'Compact SE', spec: '375 × 667', w: 292, h: 520 }
        : { label: 'iPhone 15 Pro', spec: '390 × 844', w: 304, h: 616 };

  const screen = WIREFRAME_SCREENS.find((s) => s.id === selectedScreenId) ?? WIREFRAME_SCREENS[0];
  const audit = SCREEN_HEURISTIC_AUDITS[screen.id];
  const screenComments = comments.filter((c) => c.screenId === screen.id);
  const rendererMode: WireframeMode =
    viewMode === 'prototype' ? 'prototype' : viewMode === 'redline' ? 'spec' : 'lofi';

  // Power keyboard shortcuts inside Workbench: ArrowLeft/ArrowRight, 1-4 modes, G grid
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const idx = WIREFRAME_SCREENS.findIndex((s) => s.id === selectedScreenId);
      if (e.key === 'ArrowRight') {
        const next = WIREFRAME_SCREENS[(idx + 1) % WIREFRAME_SCREENS.length].id;
        onSelectScreen(next);
        setActivePin(1);
      } else if (e.key === 'ArrowLeft') {
        const prev = WIREFRAME_SCREENS[(idx - 1 + WIREFRAME_SCREENS.length) % WIREFRAME_SCREENS.length].id;
        onSelectScreen(prev);
        setActivePin(1);
      } else if (e.key === '1') onChangeViewMode('lofi');
      else if (e.key === '2') onChangeViewMode('redline');
      else if (e.key === '3') onChangeViewMode('prototype');
      else if (e.key === '4') onChangeViewMode('heatmap');
      else if (e.key.toLowerCase() === 'g') {
        setCanvasView((v) => (v === 'grid' ? 'single' : 'grid'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedScreenId, onSelectScreen, onChangeViewMode]);

  const navigateScreen = (id: WireframeScreenId, trackJourney = false) => {
    onSelectScreen(id);
    setActivePin(1);
    setPendingPin(null);
    if (trackJourney) {
      setJourneyPath((prev) => (prev[prev.length - 1] === id ? prev : [...prev.slice(-5), id]));
    }
  };

  const handleAddHabit = (h: Omit<ProtoHabit, 'id' | 'done'>) => {
    setHabits((prev) => [{ ...h, id: 'p' + Date.now(), done: false }, ...prev]);
    onNotify(`Saved "${h.title}" to Today`);
  };

  const handleToggleHabit = (id: string) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h)));
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingPin || !draftText.trim()) return;
    onAddComment({
      screenId: screen.id,
      x: pendingPin.x,
      y: pendingPin.y,
      author: draftAuthor.trim() || 'Reviewer',
      text: draftText.trim(),
      isUserAdded: true,
    });
    setDraftText('');
    setPendingPin(null);
    setInspectorTab('comments');
    onNotify(`Pinned critique comment on ${screen.id}`);
  };

  const modeButtons: { id: WorkbenchViewMode; label: string; icon: typeof PenTool }[] = [
    { id: 'lofi', label: 'Lo-Fi Blueprint', icon: PenTool },
    { id: 'redline', label: 'X-Ray Redlines', icon: Ruler },
    { id: 'prototype', label: 'Prototype', icon: MousePointerClick },
    { id: 'heatmap', label: 'Heatmap', icon: Flame },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono-spec text-xs uppercase tracking-[0.18em] text-cyan-400">
            Module 04 · Wireframe Workbench 2.0
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            Low-Fidelity Wireframe Studio
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
            Inspect all 8 frames across <strong>Lo-Fi</strong>, <strong>X-Ray Redlines</strong>{' '}
            (with 44×44 tap-target badges), <strong>Interactive Prototype</strong>, and{' '}
            <strong>Usability Heatmap</strong> — or press <kbd className="font-mono-spec px-1.5 py-0.5 rounded border border-[var(--studio-border-strong)] text-[11px]">C</kbd> to drop Figma-style critique pins.
          </p>
        </div>

        {/* Viewport Switcher */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl border self-start"
          style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}
        >
          {[
            { id: 'single' as const, label: 'Device', icon: Smartphone },
            { id: 'split' as const, label: 'Before / After', icon: Columns2 },
            { id: 'grid' as const, label: '8-Screen Grid', icon: Grid2X2 },
          ].map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setCanvasView(v.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                canvasView === v.id
                  ? 'bg-cyan-400/20 text-cyan-400'
                  : 'text-[var(--studio-muted)] hover:text-[var(--studio-ink)]'
              }`}
            >
              <v.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mode Switcher Toolbar */}
      <div
        className="studio-card spotlight-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3"
        data-spec-box
      >
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl border"
          style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
        >
          {modeButtons.map((m) => {
            const active = viewMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChangeViewMode(m.id)}
                className={`relative inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  active ? 'text-zinc-950' : 'text-[var(--studio-muted)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="wf-mode-thumb-v2"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className={`absolute inset-0 rounded-lg shadow ${
                      m.id === 'heatmap'
                        ? 'bg-gradient-to-r from-amber-400 to-rose-400'
                        : 'bg-gradient-to-r from-cyan-400 to-indigo-400'
                    }`}
                  />
                )}
                <m.icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-spec text-[11px]">
          <button
            type="button"
            onClick={() => {
              onToggleCommentMode();
              setInspectorTab('comments');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
              commentMode
                ? 'border-indigo-400 bg-indigo-500/20 text-indigo-300'
                : 'border-[var(--studio-border-strong)] text-[var(--studio-muted)] hover:border-indigo-400/60'
            }`}
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            Comment (C)
            {screenComments.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-indigo-500/30 text-[10px]">
                {screenComments.length}
              </span>
            )}
          </button>

          {canvasView !== 'grid' && (
            <div className="flex items-center gap-1 border rounded-lg p-0.5" style={{ borderColor: 'var(--studio-border)' }}>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(1)))}
                className="p-1 cursor-pointer"
                title="Zoom Out (50% min)"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(1)))}
                className="p-1 cursor-pointer"
                title="Zoom In (150% max)"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Prototype Journey Breadcrumb Tracker */}
      {viewMode === 'prototype' && (
        <div
          className="rounded-xl border px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono-spec text-[11px]"
          style={{ background: 'var(--studio-surface)', borderColor: 'rgba(34,211,238,0.35)' }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-cyan-400 font-bold mr-1">JOURNEY:</span>
            {journeyPath.map((id, i) => (
              <span key={`${id}-${i}`} className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => navigateScreen(id)}
                  className={`px-2 py-0.5 rounded-md cursor-pointer ${
                    i === journeyPath.length - 1
                      ? 'bg-cyan-400 text-zinc-950 font-bold'
                      : 'bg-white/10 text-[var(--studio-muted)]'
                  }`}
                >
                  {id}
                </button>
                {i < journeyPath.length - 1 && <span className="text-[var(--studio-subtle)]">→</span>}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setJourneyPath([screen.id])}
            className="text-[10px] text-[var(--studio-subtle)] hover:text-cyan-400 cursor-pointer"
          >
            Clear path
          </button>
        </div>
      )}

      {/* VIEW: SINGLE DEVICE */}
      {canvasView === 'single' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left Screen Rail */}
          <div className="lg:col-span-3 studio-card rounded-2xl p-3 space-y-1">
            <div className="px-2 pb-2 font-mono-spec text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--studio-subtle)' }}>
              Frames (S1–S8)
            </div>
            {WIREFRAME_SCREENS.map((s) => {
              const active = s.id === screen.id;
              const cCount = comments.filter((c) => c.screenId === s.id && !c.resolved).length;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => navigateScreen(s.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-cyan-400/15 border border-cyan-400/60 text-cyan-400'
                      : 'border border-transparent hover:bg-white/5 text-[var(--studio-muted)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span className="font-mono-spec text-[10px] opacity-75">{s.id}</span>
                    <span className="truncate">{s.shortTitle}</span>
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    {cCount > 0 && (
                      <span className="px-1.5 py-0.2 rounded-full bg-indigo-500/25 text-indigo-300 font-mono-spec text-[9px]">
                        {cCount}
                      </span>
                    )}
                    {active && <ChevronRight className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}

            <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--studio-border)' }}>
              <div className="px-1 pb-2 font-mono-spec text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--studio-subtle)' }}>
                ThreeUI · Mesh Form Engine
              </div>
              <div className="h-32 rounded-xl overflow-hidden border" style={{ borderColor: 'var(--studio-border)' }}>
                <StudioWireframeFormsWidget mode={theme} />
              </div>
            </div>
          </div>

          {/* Center Interactive Mobile Frame */}
          <div className="lg:col-span-5 studio-card blueprint-grid-fine rounded-2xl p-6 flex flex-col items-center justify-center min-h-[720px] overflow-auto">
            {/* Multi-Device Viewport Switcher */}
            <div className="mb-3 inline-flex items-center gap-1 p-1 rounded-xl border font-mono-spec text-[10px]" style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}>
              {([
                ['iphone', 'iPhone 15 · 390×844'],
                ['pixel', 'Pixel 8 · 412×915'],
                ['se', 'SE · 375×667'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDevicePreset(id)}
                  className={`px-2 py-1 rounded-lg cursor-pointer transition-colors ${
                    devicePreset === id
                      ? 'bg-cyan-400/20 text-cyan-400 font-bold'
                      : 'text-[var(--studio-subtle)] hover:text-[var(--studio-ink)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mb-3 font-mono-spec text-[10px] flex flex-wrap items-center justify-center gap-2" style={{ color: 'var(--studio-subtle)' }}>
              <span className="text-cyan-400 font-bold">{screen.id}</span>
              <span>{screen.title}</span>
              <span>·</span>
              <span className="uppercase">{viewMode}</span>
              <span className="px-2 py-0.5 rounded-full bg-cyan-400/15 text-cyan-400 font-bold">
                UX {audit.overall}/100 ({audit.grade})
              </span>
              {viewMode === 'redline' && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-400/40 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> 44×44 PASS
                </span>
              )}
            </div>

            <div
              className="relative transition-all duration-200"
              style={{
                width: deviceDims.w,
                height: deviceDims.h,
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              {/* Redline spacing callouts outside device */}
              {viewMode === 'redline' && (
                <>
                  <div className="hidden sm:flex absolute -left-10 top-1/2 -translate-y-1/2 -rotate-90 font-mono-spec text-[9px] text-cyan-400 whitespace-nowrap">
                    844 px LOGICAL
                  </div>
                  <div className="hidden sm:flex absolute -top-5 left-1/2 -translate-x-1/2 font-mono-spec text-[9px] text-cyan-400 whitespace-nowrap">
                    390 px · 4-COL · 20px MARGIN
                  </div>
                  <div className="hidden sm:flex absolute -right-11 top-1/3 font-mono-spec text-[9px] text-indigo-400 whitespace-nowrap">
                    gap: 16px
                  </div>
                </>
              )}

              <div className="w-full h-full rounded-[34px] border-[8px] border-zinc-900 shadow-[0_28px_60px_rgba(0,0,0,0.45)] overflow-hidden bg-white relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={screen.id}
                    initial={viewMode === 'prototype' ? { opacity: 0, x: 24 } : { opacity: 0.9 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={viewMode === 'prototype' ? { opacity: 0, x: -24 } : { opacity: 0.9 }}
                    transition={{ duration: 0.18 }}
                    className="w-full h-full"
                  >
                    <MobileScreenRenderer
                      screenId={screen.id}
                      mode={rendererMode}
                      habits={habits}
                      onToggleHabit={handleToggleHabit}
                      onAddHabit={handleAddHabit}
                      onNavigate={(id) => navigateScreen(id, viewMode === 'prototype')}
                      onStartFocus={(h) => {
                        setActiveFocusTitle(h.title);
                        navigateScreen('S5', viewMode === 'prototype');
                      }}
                      activeHabitTitle={activeFocusTitle}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* X-Ray 8pt Grid & Redline Overlay */}
                {viewMode === 'redline' && (
                  <div className="absolute inset-0 pointer-events-none z-10">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, rgba(34,211,238,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.12) 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                      }}
                    />
                    <div className="absolute inset-y-0 left-[5.1%] w-[1px] bg-rose-400/70" />
                    <div className="absolute inset-y-0 right-[5.1%] w-[1px] bg-rose-400/70" />
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-zinc-950/85 text-cyan-300 font-mono-spec text-[8px]">
                      8pt GRID · 20px / 16px / 24px
                    </div>
                  </div>
                )}

                {/* Heatmap Overlay */}
                {viewMode === 'heatmap' && <HeatmapOverlay screenId={screen.id} />}

                {/* Redline Spec Pins */}
                {viewMode === 'redline' &&
                  screen.pins.map((pin) => {
                    const isActive = activePin === pin.number;
                    return (
                      <button
                        key={pin.number}
                        type="button"
                        onClick={() => {
                          setActivePin(pin.number);
                          setInspectorTab('specs');
                        }}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full font-mono-spec text-[10px] font-bold flex items-center justify-center shadow-lg transition-transform cursor-pointer z-20 ${
                          isActive
                            ? 'bg-cyan-400 text-zinc-950 scale-125 ring-4 ring-cyan-400/30'
                            : 'bg-zinc-950 text-cyan-400 border border-cyan-400'
                        }`}
                      >
                        {pin.number}
                      </button>
                    );
                  })}

                {/* Figma-Style Live Comment Pin Layer */}
                {(commentMode || screenComments.length > 0) && viewMode !== 'prototype' && (
                  <CommentPinLayer
                    comments={screenComments}
                    selectedCommentId={selectedCommentId}
                    onSelectComment={(id) => {
                      setSelectedCommentId(id);
                      setInspectorTab('comments');
                    }}
                    commentMode={commentMode}
                    onDropPin={(x, y) => {
                      setPendingPin({ x, y });
                      setInspectorTab('comments');
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Inspector: Specs vs Critique Comments */}
          <div className="lg:col-span-4 studio-card spotlight-card rounded-2xl p-5 space-y-4" data-spec-box>
            <div className="border-b pb-3" style={{ borderColor: 'var(--studio-border)' }}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-cyan-400">
                  Inspector · {screen.id}
                </span>
                <div className="inline-flex p-0.5 rounded-lg border" style={{ borderColor: 'var(--studio-border)' }}>
                  <button
                    type="button"
                    onClick={() => setInspectorTab('specs')}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                      inspectorTab === 'specs' ? 'bg-cyan-400/20 text-cyan-400' : 'text-[var(--studio-subtle)]'
                    }`}
                  >
                    Specs
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectorTab('audit')}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                      inspectorTab === 'audit' ? 'bg-emerald-500/20 text-emerald-400' : 'text-[var(--studio-subtle)]'
                    }`}
                  >
                    Audit {audit.overall}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInspectorTab('comments')}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                      inspectorTab === 'comments' ? 'bg-indigo-500/25 text-indigo-300' : 'text-[var(--studio-subtle)]'
                    }`}
                  >
                    Pins ({screenComments.length})
                  </button>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold mt-2">{screen.title}</h3>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                {screen.purpose}
              </p>
            </div>

            {inspectorTab === 'specs' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl p-2.5 border" style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}>
                    <div className="font-mono-spec text-[9px]" style={{ color: 'var(--studio-subtle)' }}>FRAME</div>
                    <div className="font-mono-spec text-[11px] font-semibold mt-0.5">{screen.frameSize}</div>
                  </div>
                  <div className="rounded-xl p-2.5 border" style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}>
                    <div className="font-mono-spec text-[9px]" style={{ color: 'var(--studio-subtle)' }}>PRIMARY FLOW</div>
                    <div className="font-mono-spec text-[11px] font-semibold mt-0.5 text-cyan-400">{screen.primaryAction}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono-spec text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--studio-subtle)' }}>
                    UX Annotations &amp; Tap Targets
                  </div>
                  {screen.pins.map((pin) => {
                    const isActive = activePin === pin.number;
                    return (
                      <button
                        key={pin.number}
                        type="button"
                        onClick={() => {
                          setActivePin(pin.number);
                          onChangeViewMode('redline');
                        }}
                        className={`w-full text-left p-3 rounded-xl border cursor-pointer transition-colors ${
                          isActive
                            ? 'border-cyan-400/70 bg-cyan-400/10'
                            : 'border-[var(--studio-border)] bg-[var(--studio-surface-2)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold">
                            <span className="w-5 h-5 rounded-full bg-cyan-400 text-zinc-950 font-mono-spec text-[10px] grid place-items-center">
                              {pin.number}
                            </span>
                            {pin.title}
                          </span>
                          <span className="font-mono-spec text-[9px] text-cyan-400">
                            {pin.tapTarget || pin.token}
                          </span>
                        </div>
                        <p className="text-[11px] mt-1.5 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                          {pin.rationale}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <div className="font-mono-spec text-[10px] uppercase tracking-[0.14em] mb-2" style={{ color: 'var(--studio-subtle)' }}>
                    Reusable Components
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {screen.components.map((c) => (
                      <span
                        key={c}
                        className="font-mono-spec text-[10px] px-2 py-1 rounded-md border"
                        style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : inspectorTab === 'audit' ? (
              <div className="space-y-3">
                <div
                  className="rounded-xl p-3.5 border flex items-center justify-between"
                  style={{ background: 'var(--studio-surface-2)', borderColor: 'rgba(52,211,153,0.4)' }}
                >
                  <div>
                    <div className="font-mono-spec text-[9px] text-emerald-400 uppercase tracking-[0.14em]">
                      Nielsen Heuristic Score
                    </div>
                    <div className="font-display text-3xl font-bold mt-0.5">
                      {audit.overall} <span className="text-sm font-mono-spec text-emerald-400">/ 100 · {audit.grade}</span>
                    </div>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-emerald-400" />
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono-spec text-[10px]">
                  <div className="rounded-xl p-2.5 border" style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}>
                    <div className="text-[9px]" style={{ color: 'var(--studio-subtle)' }}>ACCESSIBILITY</div>
                    <div className="font-semibold text-emerald-400 mt-0.5">{audit.accessibility}</div>
                  </div>
                  <div className="rounded-xl p-2.5 border" style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}>
                    <div className="text-[9px]" style={{ color: 'var(--studio-subtle)' }}>COGNITIVE LOAD</div>
                    <div className="font-semibold text-cyan-400 mt-0.5">{audit.cognitiveLoad}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {audit.checks.map((ch) => (
                    <div
                      key={ch.code}
                      className="rounded-xl p-3 border"
                      style={{
                        background: 'var(--studio-surface-2)',
                        borderColor: ch.status === 'pass' ? 'var(--studio-border)' : 'rgba(251,191,36,0.45)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                          {ch.status === 'pass' ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          )}
                          <span>{ch.code} · {ch.name}</span>
                        </span>
                        <span className={`font-mono-spec text-[10px] font-bold ${ch.status === 'pass' ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {ch.score}
                        </span>
                      </div>
                      <p className="text-[11px] mt-1 leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
                        {ch.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingPin && (
                  <form
                    onSubmit={handleSubmitComment}
                    className="rounded-xl p-3 border border-indigo-400 bg-indigo-500/10 space-y-2"
                  >
                    <div className="font-mono-spec text-[10px] font-bold text-indigo-300">
                      NEW PIN @ ({Math.round(pendingPin.x)}%, {Math.round(pendingPin.y)}%)
                    </div>
                    <input
                      value={draftAuthor}
                      onChange={(e) => setDraftAuthor(e.target.value)}
                      placeholder="Your name / role"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/25 border border-white/15 text-xs outline-none"
                    />
                    <textarea
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      rows={2}
                      required
                      placeholder="Write UX critique or iteration idea…"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-black/25 border border-white/15 text-xs outline-none resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setPendingPin(null)}
                        className="flex-1 py-1.5 rounded-lg border border-white/15 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-1.5 rounded-lg bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                      >
                        Post Pin
                      </button>
                    </div>
                  </form>
                )}

                <CommentThreadList
                  comments={screenComments}
                  selectedCommentId={selectedCommentId}
                  onSelectComment={setSelectedCommentId}
                  onToggleResolved={onToggleCommentResolved}
                  onDelete={onDeleteComment}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW: SPLIT BEFORE / AFTER ITERATION */}
      {canvasView === 'split' && (
        <div className="studio-card blueprint-grid-fine rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-cyan-400">
                Iteration Comparison · {screen.id} {screen.title}
              </span>
              <h3 className="font-display text-lg font-bold mt-0.5">
                v1 Rough Concept vs. v2 Refined Architecture
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {WIREFRAME_SCREENS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => navigateScreen(s.id)}
                  className={`font-mono-spec text-[10px] px-2.5 py-1 rounded-lg border cursor-pointer ${
                    s.id === screen.id
                      ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400'
                      : 'border-[var(--studio-border)] text-[var(--studio-subtle)]'
                  }`}
                >
                  {s.id}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* v1 Rough Wireframe */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-spec text-[10px] px-2.5 py-1 rounded-full bg-rose-400/15 text-rose-400 border border-rose-400/35">
                  BEFORE · v1 ROUGH SKETCH
                </span>
                <span className="font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
                  3 Friction Issues
                </span>
              </div>
              <div className="rounded-2xl border border-rose-400/25 bg-rose-500/[0.04] p-5 space-y-4">
                <div className="w-[240px] h-[340px] mx-auto rounded-[24px] border-2 border-dashed border-rose-400/40 bg-zinc-900/60 p-4 flex flex-col gap-3 opacity-80">
                  <div className="h-4 w-2/3 rounded bg-white/15" />
                  <div className="h-10 rounded bg-rose-400/20 border border-rose-400/40 flex items-center justify-center font-mono-spec text-[9px] text-rose-300">
                    BLOCKING / CLUTTERED AREA
                  </div>
                  <div className="space-y-2 flex-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-8 rounded border border-dashed border-white/20 flex items-center px-2 gap-2">
                        <div className="w-3 h-3 rounded-sm bg-white/15" />
                        <div className="h-2 flex-1 rounded bg-white/10" />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-8 rounded bg-white/15" />
                    <div className="h-8 rounded bg-white/15" />
                  </div>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {V1_ROUGH_NOTES[screen.id].map((n) => (
                    <li key={n} className="flex gap-2" style={{ color: 'var(--studio-muted)' }}>
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* v2 Refined Wireframe */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-spec text-[10px] px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-400 border border-emerald-400/35">
                  AFTER · v2 REFINED ({screen.id})
                </span>
                <span className="font-mono-spec text-[10px] text-emerald-400">
                  Validated Spec
                </span>
              </div>
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.04] p-5 space-y-4">
                <div className="w-[240px] h-[470px] mx-auto rounded-[28px] border-[6px] border-zinc-900 overflow-hidden bg-white shadow-2xl pointer-events-none">
                  <MobileScreenRenderer
                    screenId={screen.id}
                    mode="spec"
                    habits={habits}
                    onToggleHabit={() => {}}
                    onAddHabit={() => {}}
                    onNavigate={() => {}}
                    onStartFocus={() => {}}
                    activeHabitTitle={activeFocusTitle}
                  />
                </div>
                <ul className="space-y-1.5 text-xs">
                  {screen.pins.map((p) => (
                    <li key={p.number} className="flex gap-2">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>
                        <strong>{p.title}:</strong>{' '}
                        <span style={{ color: 'var(--studio-muted)' }}>{p.rationale}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 8-SCREEN BIRD'S-EYE GRID */}
      {canvasView === 'grid' && (
        <div className="studio-card blueprint-grid rounded-2xl p-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WIREFRAME_SCREENS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  navigateScreen(s.id);
                  setCanvasView('single');
                }}
                className="group text-left flex flex-col gap-2 cursor-pointer"
              >
                <div className="flex items-center justify-between px-1">
                  <span className="font-mono-spec text-xs font-bold text-cyan-400">{s.id}</span>
                  <span className="text-xs font-semibold truncate">{s.shortTitle}</span>
                </div>
                <div className="relative rounded-[24px] border-4 border-zinc-900 overflow-hidden shadow-xl bg-white aspect-[390/760] transition-transform group-hover:-translate-y-1.5 group-hover:ring-2 group-hover:ring-cyan-400">
                  <div className="w-full h-full pointer-events-none">
                    <MobileScreenRenderer
                      screenId={s.id}
                      mode={viewMode === 'redline' ? 'spec' : 'lofi'}
                      habits={habits}
                      onToggleHabit={() => {}}
                      onAddHabit={() => {}}
                      onNavigate={() => {}}
                      onStartFocus={() => {}}
                      activeHabitTitle={activeFocusTitle}
                    />
                  </div>
                  {viewMode === 'heatmap' && <HeatmapOverlay screenId={s.id} />}
                </div>
                <span className="text-[11px] px-1 truncate" style={{ color: 'var(--studio-subtle)' }}>
                  {s.primaryAction}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
