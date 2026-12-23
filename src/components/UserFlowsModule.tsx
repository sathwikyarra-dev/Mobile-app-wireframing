import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MousePointerClick,
  Move,
  Clock,
  Layers,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  USER_FLOWS,
  WIREFRAME_SCREENS,
  type FlowId,
  type FlowNode,
  type WireframeScreenId,
} from '../data/uxCaseStudy';
import { MobileScreenRenderer } from './WireframeScreens';

function nodeStyle(type: FlowNode['type']) {
  switch (type) {
    case 'entry':
      return {
        border: 'rgba(52, 211, 153, 0.72)',
        bg: 'rgba(16, 185, 129, 0.14)',
        tag: 'ENTRY',
        tagColor: '#34d399',
      };
    case 'decision':
      return {
        border: 'rgba(251, 191, 36, 0.78)',
        bg: 'rgba(245, 158, 11, 0.14)',
        tag: 'DECISION',
        tagColor: '#fbbf24',
      };
    case 'end':
      return {
        border: 'rgba(129, 140, 248, 0.78)',
        bg: 'rgba(99, 102, 241, 0.16)',
        tag: 'END',
        tagColor: '#818cf8',
      };
    default:
      return {
        border: 'rgba(34, 211, 238, 0.65)',
        bg: 'var(--studio-surface)',
        tag: 'SCREEN',
        tagColor: '#22d3ee',
      };
  }
}

function isEdgePath(label?: string) {
  if (!label) return false;
  return /skip|shift|tune|check|edge|later/i.test(label);
}

const PREVIEW_HABITS = [
  { id: 'pv1', title: 'DSA Practice — Trees', category: 'Coding', duration: 25, time: '19:00', done: false },
  { id: 'pv2', title: 'System Design Notes', category: 'Exam', duration: 45, time: '20:15', done: false },
  { id: 'pv3', title: 'Read 20 pages', category: 'Reading', duration: 25, time: '21:30', done: true },
];

export function UserFlowsModule({
  onJumpToScreen,
}: {
  onJumpToScreen: (screenId: WireframeScreenId) => void;
}) {
  const [flowId, setFlowId] = useState<FlowId>('onboarding');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drawerScreenId, setDrawerScreenId] = useState<WireframeScreenId | null>(null);
  const dragRef = useRef<{ active: boolean; sx: number; sy: number; ox: number; oy: number }>({
    active: false,
    sx: 0,
    sy: 0,
    ox: 0,
    oy: 0,
  });

  const flow = USER_FLOWS.find((f) => f.id === flowId) ?? USER_FLOWS[0];
  const drawerScreen = drawerScreenId
    ? WIREFRAME_SCREENS.find((s) => s.id === drawerScreenId) ?? null
    : null;

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="font-mono-spec text-xs uppercase tracking-[0.18em] text-cyan-400">
            Module 03 · Flow-to-Wireframe Live Studio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
            Interactive User Flows
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--studio-muted)' }}>
            Drag to pan, zoom to inspect, or click any <strong>Screen node</strong> to open a live
            Quick Inspector Drawer without losing your place.
          </p>
        </div>

        <div className="flex gap-2 font-mono-spec text-[11px]">
          <div
            className="px-3 py-1.5 rounded-xl border inline-flex items-center gap-1.5"
            style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}
          >
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            AVG: {flow.avgTime}
          </div>
          <div
            className="px-3 py-1.5 rounded-xl border inline-flex items-center gap-1.5"
            style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            {flow.tapCount}
          </div>
        </div>
      </div>

      {/* Selector + Path Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {USER_FLOWS.map((f) => {
            const active = f.id === flowId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFlowId(f.id);
                  handleReset();
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                  active
                    ? 'bg-cyan-400/15 border-cyan-400 text-cyan-400'
                    : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-muted)] hover:border-[var(--studio-border-strong)]'
                }`}
              >
                {f.title}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono-spec text-[10px]" style={{ color: 'var(--studio-subtle)' }}>
          <span className="inline-flex items-center gap-1.5"><i className="w-4 h-0.5 bg-cyan-400 inline-block" />HAPPY PATH</span>
          <span className="inline-flex items-center gap-1.5"><i className="w-4 h-0.5 bg-amber-400 inline-block" />EDGE / RECOVERY</span>
        </div>
      </div>

      {/* Interactive Pan/Zoom FigJam Canvas */}
      <div
        data-spec-box
        className="relative studio-card spotlight-card blueprint-grid-fine rounded-2xl overflow-hidden select-none"
        style={{ height: 450 }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          dragRef.current = { active: true, sx: e.clientX, sy: e.clientY, ox: pan.x, oy: pan.y };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          setPan({
            x: dragRef.current.ox + (e.clientX - dragRef.current.sx),
            y: dragRef.current.oy + (e.clientY - dragRef.current.sy),
          });
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      >
        {/* Top bar */}
        <div
          className="absolute top-3 left-3 z-20 px-3 py-1.5 rounded-xl border backdrop-blur-md text-xs flex items-center gap-2"
          style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}
        >
          <Move className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline" style={{ color: 'var(--studio-muted)' }}>
            {flow.summary}
          </span>
          <span className="sm:hidden" style={{ color: 'var(--studio-muted)' }}>
            Drag canvas
          </span>
        </div>

        {/* Zoom Controls */}
        <div
          className="absolute top-3 right-3 z-20 flex items-center gap-1 p-1 rounded-xl border backdrop-blur-md"
          style={{ background: 'var(--studio-surface)', borderColor: 'var(--studio-border)' }}
        >
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.12).toFixed(2)))}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono-spec text-[10px] w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.12).toFixed(2)))}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scalable Node Graph */}
        <div className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden">
          <div
            style={{
              width: 1160,
              height: 400,
              position: 'relative',
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
          >
            <svg width="1160" height="400" className="absolute inset-0 pointer-events-none">
              <defs>
                <marker id="wc-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#22d3ee" />
                </marker>
                <marker id="wc-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
                </marker>
              </defs>
              {flow.edges.map((edge, idx) => {
                const a = flow.nodes.find((n) => n.id === edge.from);
                const b = flow.nodes.find((n) => n.id === edge.to);
                if (!a || !b) return null;
                const edgeKind = isEdgePath(edge.label);
                const stroke = edgeKind ? '#fbbf24' : '#22d3ee';
                const marker = edgeKind ? 'url(#wc-arrow-amber)' : 'url(#wc-arrow-cyan)';
                const vertical = Math.abs(a.x - b.x) < 20;
                const d = vertical
                  ? `M ${a.x} ${a.y + 34} L ${b.x} ${b.y - 34}`
                  : `M ${a.x + 68} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x - 68} ${b.y}`;
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2 - (vertical ? 0 : 12);
                const pid = `pulse-path-${flowId}-${idx}`;

                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`}>
                    <path id={pid} d={d} fill="none" stroke={stroke} strokeOpacity="0.2" strokeWidth="2.5" />
                    <path
                      d={d}
                      fill="none"
                      stroke={stroke}
                      strokeWidth="1.6"
                      markerEnd={marker}
                      className="flow-connector-animated"
                    />
                    {/* Luminous traveling signal pulse */}
                    <circle r="3.5" fill={stroke} opacity="0.95">
                      <animateMotion
                        dur={`${2.2 + (idx % 3) * 0.45}s`}
                        repeatCount="indefinite"
                        begin={`${idx * 0.28}s`}
                      >
                        <mpath href={`#${pid}`} />
                      </animateMotion>
                    </circle>
                    {edge.label && (
                      <g transform={`translate(${mx + (vertical ? 34 : 0)}, ${my})`}>
                        <rect
                          x="-36"
                          y="-9"
                          width="72"
                          height="18"
                          rx="6"
                          fill="var(--studio-surface)"
                          stroke="var(--studio-border-strong)"
                        />
                        <text
                          x="0"
                          y="3"
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="600"
                          fill={stroke}
                          className="font-mono-spec"
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {flow.nodes.map((n) => {
              const st = nodeStyle(n.type);
              const isClickable = Boolean(n.screenId);
              const isSelected = n.screenId && n.screenId === drawerScreenId;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    if (n.screenId) setDrawerScreenId(n.screenId);
                  }}
                  style={{
                    position: 'absolute',
                    left: n.x,
                    top: n.y,
                    transform: 'translate(-50%, -50%)',
                    width: n.type === 'decision' ? 130 : 140,
                    borderColor: isSelected ? '#22d3ee' : st.border,
                    background: st.bg,
                  }}
                  className={`rounded-2xl border px-3 py-2.5 text-center shadow-lg transition-transform ${
                    isClickable ? 'hover:scale-105 cursor-pointer' : 'cursor-default'
                  } ${isSelected ? 'ring-4 ring-cyan-400/25' : ''}`}
                >
                  <div className="flex items-center justify-center gap-1 font-mono-spec text-[9px] font-bold mb-1" style={{ color: st.tagColor }}>
                    {n.type === 'decision' && <span className="inline-block w-2 h-2 rotate-45 bg-amber-400 mr-0.5" />}
                    {st.tag}
                    {isClickable && <MousePointerClick className="w-3 h-3 ml-0.5" />}
                  </div>
                  <div className="font-display text-xs font-bold leading-tight">{n.label}</div>
                  <div className="text-[10px] mt-0.5" style={{ color: 'var(--studio-subtle)' }}>
                    {n.sublabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom-Right Mini-Map */}
        <div
          className="hidden sm:block absolute bottom-3 right-3 z-20 rounded-xl border p-2 backdrop-blur-md shadow-xl"
          style={{
            width: 170,
            background: 'rgba(9, 9, 11, 0.82)',
            borderColor: 'var(--studio-border-strong)',
          }}
        >
          <div className="flex items-center justify-between font-mono-spec text-[8px] text-zinc-400 mb-1">
            <span>MINI-MAP</span>
            <span>{Math.round(zoom * 100)}%</span>
          </div>
          <svg viewBox="0 0 1160 400" className="w-full h-12 rounded bg-white/[0.03]">
            {flow.edges.map((e, i) => {
              const a = flow.nodes.find((n) => n.id === e.from);
              const b = flow.nodes.find((n) => n.id === e.to);
              if (!a || !b) return null;
              return (
                <line
                  key={i}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isEdgePath(e.label) ? '#fbbf24' : '#22d3ee'}
                  strokeWidth="8"
                  strokeOpacity="0.45"
                />
              );
            })}
            {flow.nodes.map((n) => (
              <rect
                key={n.id}
                x={n.x - 45}
                y={n.y - 26}
                width="90"
                height="52"
                rx="12"
                fill={
                  n.screenId && n.screenId === drawerScreenId
                    ? '#22d3ee'
                    : n.type === 'decision'
                      ? '#fbbf24'
                      : n.type === 'entry'
                        ? '#34d399'
                        : '#818cf8'
                }
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Slide-Over Quick Inspector Drawer */}
      <AnimatePresence>
        {drawerScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerScreenId(null)}
            className="fixed inset-0 z-[85] bg-black/50 backdrop-blur-xs flex justify-end no-print"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm h-full border-l p-5 flex flex-col gap-4 overflow-y-auto shadow-2xl"
              style={{
                background: 'var(--studio-surface)',
                borderColor: 'var(--studio-border-strong)',
              }}
            >
              <div className="flex items-start justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--studio-border)' }}>
                <div>
                  <span className="font-mono-spec text-[10px] text-cyan-400 uppercase tracking-[0.16em]">
                    Quick Inspector · {drawerScreen.id}
                  </span>
                  <h3 className="font-display text-lg font-bold mt-0.5">{drawerScreen.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerScreenId(null)}
                  className="p-1.5 rounded-lg border cursor-pointer"
                  style={{ borderColor: 'var(--studio-border)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Live Lo-Fi Wireframe Preview */}
              <div className="mx-auto w-[230px] h-[460px] rounded-[28px] border-[6px] border-zinc-900 overflow-hidden shadow-2xl bg-white pointer-events-none shrink-0">
                <MobileScreenRenderer
                  screenId={drawerScreen.id}
                  mode="lofi"
                  habits={PREVIEW_HABITS}
                  onToggleHabit={() => {}}
                  onAddHabit={() => {}}
                  onNavigate={() => {}}
                  onStartFocus={() => {}}
                  activeHabitTitle="DSA Practice — Trees"
                />
              </div>

              <div className="space-y-2">
                <div className="font-mono-spec text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--studio-subtle)' }}>
                  Key UX Annotations
                </div>
                {drawerScreen.pins.map((pin) => (
                  <div
                    key={pin.number}
                    className="rounded-xl p-2.5 border text-xs"
                    style={{ background: 'var(--studio-surface-2)', borderColor: 'var(--studio-border)' }}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span>{pin.number}. {pin.title}</span>
                      <span className="font-mono-spec text-[9px] text-cyan-400">{pin.token}</span>
                    </div>
                    <p className="text-[11px] mt-1 leading-snug" style={{ color: 'var(--studio-muted)' }}>
                      {pin.rationale}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  const id = drawerScreen.id;
                  setDrawerScreenId(null);
                  onJumpToScreen(id);
                }}
                className="mt-auto glass-shader-btn w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 text-zinc-950 font-semibold text-xs cursor-pointer"
              >
                Jump to Workbench ({drawerScreen.id})
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
