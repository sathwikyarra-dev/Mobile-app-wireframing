import type { WireframeScreenId } from './uxCaseStudy';

export interface HeuristicCheck {
  code: string;
  name: string;
  status: 'pass' | 'warn';
  score: number;
  note: string;
}

export interface ScreenAudit {
  screenId: WireframeScreenId;
  overall: number;
  grade: 'A+' | 'A' | 'A-' | 'B+';
  accessibility: string;
  cognitiveLoad: 'Low' | 'Moderate';
  checks: HeuristicCheck[];
}

export const SCREEN_HEURISTIC_AUDITS: Record<WireframeScreenId, ScreenAudit> = {
  S1: {
    screenId: 'S1',
    overall: 96,
    grade: 'A+',
    accessibility: 'WCAG AA · 100% Pass',
    cognitiveLoad: 'Low',
    checks: [
      { code: 'H1', name: 'Visibility of System Status', status: 'pass', score: 95, note: 'Pagination dots clarify onboarding depth (1 of 3).' },
      { code: 'H3', name: 'User Control & Freedom', status: 'pass', score: 100, note: 'Explicit Skip action frees returning learners in 1 tap.' },
      { code: 'H8', name: 'Aesthetic & Minimalist Design', status: 'pass', score: 96, note: 'Single headline, concise pitch, zero clutter above fold.' },
      { code: 'H4', name: 'Consistency & Standards', status: 'pass', score: 94, note: 'Primary CTA anchored at bottom thumb arc (52px tall).' },
    ],
  },
  S2: {
    screenId: 'S2',
    overall: 94,
    grade: 'A',
    accessibility: 'WCAG AA · 100% Pass',
    cognitiveLoad: 'Low',
    checks: [
      { code: 'H1', name: 'Visibility of System Status', status: 'pass', score: 98, note: 'Clear linear step bar shows 1/2 completion.' },
      { code: 'H6', name: 'Recognition Rather Than Recall', status: 'pass', score: 95, note: 'Visual goal cards replace blank text inputs.' },
      { code: 'H7', name: 'Flexibility & Efficiency', status: 'pass', score: 92, note: '25m smart default saves setup effort for novices.' },
      { code: 'H2', name: 'Match w/ Real World', status: 'warn', score: 86, note: 'Add micro-hint indicating multi-select is allowed.' },
    ],
  },
  S3: {
    screenId: 'S3',
    overall: 97,
    grade: 'A+',
    accessibility: 'WCAG AA · 100% Pass',
    cognitiveLoad: 'Low',
    checks: [
      { code: 'H7', name: 'Flexibility & Efficiency', status: 'pass', score: 100, note: 'Inline ▶ Focus button removes 2 navigation hops.' },
      { code: 'H1', name: 'Visibility of System Status', status: 'pass', score: 96, note: 'Daily % bar and streak respond immediately on toggle.' },
      { code: 'H5', name: 'Error Prevention', status: 'pass', score: 95, note: '44×44 hit zones isolate check vs. play actions.' },
      { code: 'H8', name: 'Aesthetic & Minimalist Design', status: 'pass', score: 96, note: 'Capped visible queue reduces backlog anxiety.' },
    ],
  },
  S4: {
    screenId: 'S4',
    overall: 91,
    grade: 'A-',
    accessibility: 'WCAG AA · 96% Pass',
    cognitiveLoad: 'Low',
    checks: [
      { code: 'H3', name: 'User Control & Freedom', status: 'pass', score: 95, note: 'Bottom-sheet overlay supports ✕, Cancel, or tap-outside.' },
      { code: 'H5', name: 'Error Prevention', status: 'pass', score: 94, note: 'Weighted 2/3 Save button prevents accidental dismissal.' },
      { code: 'H6', name: 'Recognition Rather Than Recall', status: 'pass', score: 92, note: 'Category and duration chips eliminate manual typing.' },
      { code: 'H7', name: 'Flexibility & Efficiency', status: 'warn', score: 84, note: 'Consider quick time presets (Morning / Evening).' },
    ],
  },
  S5: {
    screenId: 'S5',
    overall: 99,
    grade: 'A+',
    accessibility: 'WCAG AAA · 100% Pass',
    cognitiveLoad: 'Low',
    checks: [
      { code: 'H8', name: 'Aesthetic & Minimalist Design', status: 'pass', score: 100, note: 'Zero feeds or distractions during deep focus blocks.' },
      { code: 'H5', name: 'Error Prevention', status: 'pass', score: 99, note: 'Muted Reset separated clearly from 72px central Play/Pause.' },
      { code: 'H1', name: 'Visibility of System Status', status: 'pass', score: 98, note: 'Tabular monospace digits + radial progress arc.' },
      { code: 'H4', name: 'Consistency & Standards', status: 'pass', score: 98, note: 'Standard media pause/play glyph + round indicator dots.' },
    ],
  },
  S6: {
    screenId: 'S6',
    overall: 89,
    grade: 'B+',
    accessibility: 'WCAG AA · 95% Pass',
    cognitiveLoad: 'Moderate',
    checks: [
      { code: 'H6', name: 'Recognition Rather Than Recall', status: 'pass', score: 92, note: 'Session dots surface busy vs. light days effortlessly.' },
      { code: 'H1', name: 'Visibility of System Status', status: 'pass', score: 90, note: 'Active day ring + left-rail timestamps align clearly.' },
      { code: 'H8', name: 'Aesthetic & Minimalist Design', status: 'warn', score: 84, note: 'Differentiate completed vs. upcoming card contrast slightly more.' },
      { code: 'H7', name: 'Flexibility & Efficiency', status: 'pass', score: 90, note: 'Dashed + Schedule Block CTA lives right below agenda.' },
    ],
  },
  S7: {
    screenId: 'S7',
    overall: 90,
    grade: 'A-',
    accessibility: 'WCAG AA · 96% Pass',
    cognitiveLoad: 'Moderate',
    checks: [
      { code: 'H2', name: 'Match w/ Real World', status: 'pass', score: 94, note: 'Forgiving weekly consistency % matches realistic study weeks.' },
      { code: 'H1', name: 'Visibility of System Status', status: 'pass', score: 92, note: 'Per-habit breakdown bars pinpoint weak subjects fast.' },
      { code: 'H8', name: 'Aesthetic & Minimalist Design', status: 'warn', score: 82, note: 'Add explicit "90m goal" label directly on the dashed line.' },
      { code: 'H3', name: 'User Control & Freedom', status: 'pass', score: 93, note: 'Clean Week / Month segmented switcher.' },
    ],
  },
  S8: {
    screenId: 'S8',
    overall: 93,
    grade: 'A',
    accessibility: 'WCAG AA · 100% Pass',
    cognitiveLoad: 'Low',
    checks: [
      { code: 'H3', name: 'User Control & Freedom', status: 'pass', score: 98, note: 'Explicit Quiet Hours toggle empowers calm notification control.' },
      { code: 'H4', name: 'Consistency & Standards', status: 'pass', score: 94, note: 'Grouped iOS-style preference lists are universally familiar.' },
      { code: 'H9', name: 'Help Users Recognize Errors', status: 'pass', score: 90, note: 'Clear inline subtitle labels beneath every setting.' },
      { code: 'H7', name: 'Flexibility & Efficiency', status: 'pass', score: 91, note: 'Direct Replay Onboarding & default sprint target controls.' },
    ],
  },
};

export interface ABExperiment {
  id: string;
  title: string;
  metricLabel: string;
  variantA: {
    name: string;
    description: string;
    metricValue: string;
    friction: string;
  };
  variantB: {
    name: string;
    description: string;
    metricValue: string;
    delta: string;
    winNote: string;
  };
}

export const AB_EXPERIMENTS: ABExperiment[] = [
  {
    id: 'exp-onboard',
    title: 'Onboarding Gate Strategy',
    metricLabel: 'Day-1 Activation Rate',
    variantA: {
      name: 'Variant A · Account Wall',
      description: 'Mandatory email sign-up + 6-field preference survey before viewing Today.',
      metricValue: '32%',
      friction: '68% dropped off before seeing a single habit card.',
    },
    variantB: {
      name: 'Variant B · Skip-Ready 2-Step',
      description: 'Instant value preview, visual goal chips, smart 25m default, and Skip escape.',
      metricValue: '84%',
      delta: '+52% activation',
      winNote: 'Average time-to-first-dashboard dropped from 74s to 18s.',
    },
  },
  {
    id: 'exp-card',
    title: 'Habit Card → Timer Bridge',
    metricLabel: 'Focus Session Start Rate',
    variantA: {
      name: 'Variant A · Nested Timer Tab',
      description: 'Checklists only on Today; Pomodoro timer hidden inside a separate Tools tab.',
      metricValue: '41%',
      friction: 'Users switched out to external phone timers mid-session.',
    },
    variantB: {
      name: 'Variant B · Inline ▶ Trigger',
      description: 'Direct Play icon on every habit card launching pre-loaded focus sprint.',
      metricValue: '96%',
      delta: '+55% starts',
      winNote: 'Cut navigation overhead from 3 taps down to 1 single tap (3s avg).',
    },
  },
  {
    id: 'exp-streak',
    title: 'Progress Framing Model',
    metricLabel: 'Week-2 Retention',
    variantA: {
      name: 'Variant A · Binary Daily Streak',
      description: 'Large fragile streak number resetting straight to 0 after one missed day.',
      metricValue: '38%',
      friction: '59% abandoned the app after losing a streak during exams.',
    },
    variantB: {
      name: 'Variant B · Weekly Consistency %',
      description: 'Highlights “78% this week” beside streak with quiet evening recovery nudges.',
      metricValue: '79%',
      delta: '+41% retention',
      winNote: 'Learners re-engaged gracefully even after busy midterm days.',
    },
  },
];

export interface PriorityBubble {
  id: string;
  label: string;
  impact: number; // 10..95 (y)
  effort: number; // 10..95 (x)
  quadrant: 'Quick Win' | 'Big Bet' | 'Fill-In' | 'Defer';
  detail: string;
}

export const IMPACT_EFFORT_ITEMS: PriorityBubble[] = [
  { id: 'ie1', label: 'Inline ▶ Focus', impact: 92, effort: 24, quadrant: 'Quick Win', detail: 'Highest ROI — cut 2 taps and lifted timer start rate to 96%.' },
  { id: 'ie2', label: '44×44 Hit Pads', impact: 78, effort: 18, quadrant: 'Quick Win', detail: 'Eliminated checkbox mis-taps on S3 Today Dashboard.' },
  { id: 'ie3', label: '90m Goal Label', impact: 66, effort: 15, quadrant: 'Quick Win', detail: 'Tiny annotation directly on S7 dashed chart benchmark.' },
  { id: 'ie4', label: 'AI Sprint Sizer', impact: 86, effort: 74, quadrant: 'Big Bet', detail: 'Auto-recommends 15/25/45m sprints from past completion logs.' },
  { id: 'ie5', label: 'Calendar Sync', impact: 72, effort: 82, quadrant: 'Big Bet', detail: 'Two-way Google / Apple Calendar conflict detection.' },
  { id: 'ie6', label: 'Ambient Audio', impact: 44, effort: 34, quadrant: 'Fill-In', detail: 'Built-in offline Web Audio brown noise generator on S5.' },
  { id: 'ie7', label: 'Social Leaderboards', impact: 22, effort: 78, quadrant: 'Defer', detail: 'Explicitly deferred — users requested calm, distraction-free focus.' },
];

export interface AccentPreset {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  glow: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'cyber', name: 'Cyber Cyan', primary: '#22d3ee', secondary: '#818cf8', glow: 'rgba(34,211,238,0.22)' },
  { id: 'emerald', name: 'Linear Emerald', primary: '#34d399', secondary: '#22d3ee', glow: 'rgba(52,211,153,0.22)' },
  { id: 'violet', name: 'Studio Violet', primary: '#a78bfa', secondary: '#f472b6', glow: 'rgba(167,139,250,0.24)' },
  { id: 'amber', name: 'Blueprint Amber', primary: '#fbbf24', secondary: '#fb7185', glow: 'rgba(251,191,36,0.22)' },
];
