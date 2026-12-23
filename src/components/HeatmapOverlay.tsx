import { useState } from 'react';
import type { WireframeScreenId } from '../data/uxCaseStudy';

export interface HeatZone {
  id: string;
  x: number; // %
  y: number; // %
  radius: number; // px visual blob
  intensity: number; // 0..1
  label: string;
  metric: string;
  note: string;
}

export const SCREEN_HEATMAPS: Record<WireframeScreenId, { taskCode: string; successRate: string; zones: HeatZone[] }> = {
  S1: {
    taskCode: 'T1 · Onboarding',
    successRate: '96%',
    zones: [
      { id: 's1-1', x: 50, y: 80, radius: 110, intensity: 0.96, label: 'Get Started CTA', metric: '84% clicks', note: 'Clear thumb-zone anchor drove instant progression.' },
      { id: 's1-2', x: 86, y: 9, radius: 66, intensity: 0.55, label: 'Skip Shortcut', metric: '12% clicks', note: 'Used mainly by returning testers bypassing setup.' },
      { id: 's1-3', x: 50, y: 89, radius: 74, intensity: 0.32, label: 'Existing Account', metric: '4% clicks', note: 'Minimal distraction away from primary CTA.' },
    ],
  },
  S2: {
    taskCode: 'T1 · Onboarding',
    successRate: '96%',
    zones: [
      { id: 's2-1', x: 30, y: 31, radius: 96, intensity: 0.88, label: 'Exam & Coding Cards', metric: '92% selected', note: 'Top 2 cards received the fastest first tap (1.4s avg).' },
      { id: 's2-2', x: 40, y: 58, radius: 78, intensity: 0.64, label: '25m Default Chip', metric: '68% kept', note: 'Smart default saved 4–6 seconds during setup.' },
      { id: 's2-3', x: 50, y: 86, radius: 108, intensity: 0.94, label: 'Continue CTA', metric: '96% completion', note: 'Only 4% hesitation checking if multi-select works.' },
    ],
  },
  S3: {
    taskCode: 'T3 · Focus Timer',
    successRate: '100%',
    zones: [
      { id: 's3-1', x: 83, y: 45, radius: 88, intensity: 1.0, label: 'Inline ▶ Focus Button', metric: '100% success (3s)', note: 'Zero failed attempts — direct bridge cut 2 extra taps.' },
      { id: 's3-2', x: 86, y: 82, radius: 84, intensity: 0.82, label: '+ Add Habit FAB', metric: '92% task T2', note: 'High discoverability inside right-thumb arc.' },
      { id: 's3-3', x: 14, y: 45, radius: 68, intensity: 0.68, label: 'Habit Checkbox', metric: '3% mis-tap', note: 'Resolved in v2 by widening touch padding to 44×44.' },
    ],
  },
  S4: {
    taskCode: 'T2 · New Habit',
    successRate: '92%',
    zones: [
      { id: 's4-1', x: 50, y: 38, radius: 96, intensity: 0.9, label: 'Title Input Field', metric: '14s avg entry', note: 'Single required field kept capture effortless.' },
      { id: 's4-2', x: 50, y: 69, radius: 74, intensity: 0.52, label: 'Duration Selector', metric: 'Hesitation zone', note: '8% paused deciding between 25m vs 45m sprint.' },
      { id: 's4-3', x: 64, y: 89, radius: 102, intensity: 0.92, label: 'Save Habit Primary', metric: '92% saved', note: 'Weighted 2/3 width avoided accidental Cancel taps.' },
    ],
  },
  S5: {
    taskCode: 'T3 · Focus Timer',
    successRate: '100%',
    zones: [
      { id: 's5-1', x: 50, y: 70, radius: 112, intensity: 1.0, label: 'Center Pause / Play', metric: '100% clarity', note: '72px focal button eliminated control ambiguity.' },
      { id: 's5-2', x: 75, y: 70, radius: 72, intensity: 0.62, label: 'Done Action', metric: 'Auto-logs habit', note: 'Users liked instant check-off feedback on return.' },
      { id: 's5-3', x: 25, y: 70, radius: 56, intensity: 0.25, label: 'Reset (De-emphasized)', metric: '0 accidental taps', note: 'Drop-off fixed after lowering Reset visual weight.' },
    ],
  },
  S6: {
    taskCode: 'T4 · Schedule Review',
    successRate: '88%',
    zones: [
      { id: 's6-1', x: 32, y: 35, radius: 90, intensity: 0.78, label: 'Active Day Dot Grid', metric: '88% scan rate', note: 'Dot indicators surfaced heavy evenings cleanly.' },
      { id: 's6-2', x: 62, y: 61, radius: 82, intensity: 0.64, label: 'Evening Focus Card', metric: 'Quick shift', note: 'Secondary hesitation distinguishing solid vs dashed cards.' },
      { id: 's6-3', x: 50, y: 84, radius: 84, intensity: 0.58, label: '+ Schedule Block', metric: 'Secondary flow', note: 'Easy inline entry point for weekend catch-up.' },
    ],
  },
  S7: {
    taskCode: 'T4 · Spot Weak Day',
    successRate: '88%',
    zones: [
      { id: 's7-1', x: 50, y: 47, radius: 108, intensity: 0.9, label: '7-Day Bar Chart', metric: '9s avg read', note: '12% hesitated reading horizontal dashed goal line.' },
      { id: 's7-2', x: 50, y: 75, radius: 86, intensity: 0.72, label: 'System Design (64%)', metric: 'Top drill-down', note: 'Lowest consistency bar attracted immediate attention.' },
      { id: 's7-3', x: 70, y: 16, radius: 66, intensity: 0.4, label: 'Month Toggle', metric: '34% switched', note: 'Clean scoped filter replaced dense date pickers.' },
    ],
  },
  S8: {
    taskCode: 'Prefs · Quiet Hours',
    successRate: '94%',
    zones: [
      { id: 's8-1', x: 84, y: 55, radius: 82, intensity: 0.86, label: 'Quiet Hours Toggle', metric: '94% appreciated', note: 'Strongest trust driver against notification fatigue.' },
      { id: 's8-2', x: 84, y: 46, radius: 74, intensity: 0.72, label: 'Daily Nudge Window', metric: '7:00 PM peak', note: 'Single evening window preferred over hourly alerts.' },
      { id: 's8-3', x: 50, y: 78, radius: 70, intensity: 0.48, label: 'CSV Export Row', metric: 'Power-user hit', note: 'Zero lock-in valued by exam sprint personas.' },
    ],
  },
};

export function HeatmapOverlay({ screenId }: { screenId: WireframeScreenId }) {
  const [hovered, setHovered] = useState<HeatZone | null>(null);
  const data = SCREEN_HEATMAPS[screenId];

  return (
    <div className="absolute inset-0 z-10 overflow-hidden bg-zinc-950/30">
      {/* Thermal blobs */}
      {data.zones.map((z) => {
        const bg =
          z.intensity >= 0.85
            ? 'radial-gradient(circle, rgba(239,68,68,0.82) 0%, rgba(251,191,36,0.52) 42%, rgba(34,211,238,0.16) 72%, transparent 100%)'
            : z.intensity >= 0.55
              ? 'radial-gradient(circle, rgba(251,191,36,0.75) 0%, rgba(34,211,238,0.38) 55%, transparent 100%)'
              : 'radial-gradient(circle, rgba(34,211,238,0.65) 0%, rgba(99,102,241,0.22) 60%, transparent 100%)';
        return (
          <button
            key={z.id}
            type="button"
            onMouseEnter={() => setHovered(z)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => setHovered((cur) => (cur?.id === z.id ? null : z))}
            style={{
              left: `${z.x}%`,
              top: `${z.y}%`,
              width: z.radius,
              height: z.radius,
              background: bg,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute rounded-full border-0 cursor-crosshair transition-transform hover:scale-110"
            aria-label={`${z.label}: ${z.metric}`}
          />
        );
      })}

      {/* Task summary badge */}
      <div className="absolute top-8 left-2 right-2 flex items-center justify-between px-2.5 py-1 rounded-lg bg-zinc-950/85 border border-white/15 backdrop-blur text-[9px] font-mono text-zinc-100 pointer-events-none">
        <span className="text-amber-300 font-bold">{data.taskCode}</span>
        <span>{data.successRate} SUCCESS</span>
      </div>

      {/* Hover tooltip */}
      {hovered && (
        <div className="absolute bottom-16 left-2 right-2 p-2.5 rounded-xl bg-zinc-950/92 border border-amber-400/60 backdrop-blur-md text-white shadow-xl pointer-events-none">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-bold">
            <span className="text-amber-300">{hovered.label}</span>
            <span className="text-cyan-300">{hovered.metric}</span>
          </div>
          <p className="text-[9px] text-zinc-300 mt-1 leading-snug">{hovered.note}</p>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-2 inset-x-3 h-4 rounded-full bg-zinc-950/80 border border-white/10 flex items-center justify-between px-2 text-[8px] font-mono text-zinc-300 pointer-events-none">
        <span>COLD</span>
        <div className="flex-1 h-1.5 mx-2 rounded-full bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-500" />
        <span>HOT</span>
      </div>
    </div>
  );
}
