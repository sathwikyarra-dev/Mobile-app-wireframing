export type InsightCategory =
  | 'All'
  | 'Onboarding Friction'
  | 'Notification Fatigue'
  | 'Progress Visibility'
  | 'Focus Execution';

export type WireframeScreenId =
  | 'S1'
  | 'S2'
  | 'S3'
  | 'S4'
  | 'S5'
  | 'S6'
  | 'S7'
  | 'S8';

export type FlowId = 'onboarding' | 'focus' | 'recovery';

export interface ResearchMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  detail: string;
  category: Exclude<InsightCategory, 'All'>;
  accent: 'cyan' | 'indigo' | 'emerald' | 'amber';
}

export interface ResearchQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: Exclude<InsightCategory, 'All'>;
  severity: 'High' | 'Medium';
}

export interface HmwStatement {
  id: string;
  question: string;
  linkedPain: string;
  category: Exclude<InsightCategory, 'All'>;
  priority: 'P0' | 'P1';
}

export interface CompetitiveRow {
  feature: string;
  focusFlow: boolean | 'partial';
  genericTodo: boolean | 'partial';
  pomodoroApp: boolean | 'partial';
  habitTracker: boolean | 'partial';
}

export interface Persona {
  id: string;
  name: string;
  archetype: string;
  age: number;
  role: string;
  location: string;
  device: string;
  context: string;
  initials: string;
  bio: string;
  accentColor: string;
  primaryMetric: { label: string; value: string };
  goals: string[];
  frustrations: string[];
  empathyMap: {
    says: string[];
    thinks: string[];
    does: string[];
    feels: string[];
  };
  scenario: string;
}

export type FlowNodeType = 'entry' | 'screen' | 'decision' | 'end';

export interface FlowNode {
  id: string;
  label: string;
  sublabel: string;
  type: FlowNodeType;
  x: number;
  y: number;
  screenId?: WireframeScreenId;
}

export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
}

export interface UserFlow {
  id: FlowId;
  title: string;
  summary: string;
  avgTime: string;
  tapCount: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface SpecPin {
  number: number;
  x: number; // %
  y: number; // %
  title: string;
  rationale: string;
  token: string;
  tapTarget?: string;
}

export interface WireframeScreen {
  id: WireframeScreenId;
  code: string;
  title: string;
  shortTitle: string;
  purpose: string;
  userNeed: string;
  frameSize: string;
  gridSpec: string;
  components: string[];
  primaryAction: string;
  nextScreenId?: WireframeScreenId;
  pins: SpecPin[];
}

export interface DesignThinkingStage {
  id: string;
  step: string;
  title: string;
  tagline: string;
  objective: string;
  duration: string;
  artifacts: string[];
  decisions: string[];
  feedbackChanges: {
    label: string;
    before: string;
    after: string;
  }[];
}

export const PROJECT_CONFIG = {
  studioName: 'WireCraft Studio',
  appName: 'FocusFlow',
  appTagline: 'AI-Assisted Habit & Study Planner',
  internshipDomain: 'Thiranex · UI/UX Design Internship',
  cohortLabel: 'Task 01 · Mobile App Wireframing',
  frameBaseline: '390 × 844 px (iOS / Android Logical Baseline)',
  gridBaseline: '4-Column · 20px Margin · 16px Gutter · 8pt Rhythm',
  researchSummary: {
    participants: 24,
    interviews: 8,
    surveyResponses: 16,
    usabilityTasks: 4,
    note: 'Representative early-stage discovery baseline modeled for student & self-learner workflows — editable via src/data/uxCaseStudy.ts.',
  },
  problemStatement:
    'Students and early-career learners need a calm, low-friction way to plan a realistic daily study set and launch focused sessions in a single tap—because existing productivity tools require too much setup, fragment planning from execution, and trigger churn after a single broken streak.',
  goalStatement:
    'Enable first-time users to configure starter goals in under 30 seconds, move directly from habit list to live focus timer in 1 tap, and evaluate progress through forgiving weekly consistency metrics.',
};

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Onboarding Friction',
  'Notification Fatigue',
  'Progress Visibility',
  'Focus Execution',
];

export const RESEARCH_METRICS: ResearchMetric[] = [
  {
    id: 'm1',
    label: 'Abandon apps during setup',
    value: 68,
    suffix: '%',
    detail: 'Quit before day 1 when forced through >4 onboarding screens or account walls.',
    category: 'Onboarding Friction',
    accent: 'cyan',
  },
  {
    id: 'm2',
    label: 'Mute generic reminders',
    value: 74,
    suffix: '%',
    detail: 'Disable all push notifications within 7 days due to repetitive, mistimed nudges.',
    category: 'Notification Fatigue',
    accent: 'indigo',
  },
  {
    id: 'm3',
    label: 'Switch between 2+ apps',
    value: 81,
    suffix: '%',
    detail: 'Keep a separate checklist app and Pomodoro timer because planning is split from focus.',
    category: 'Focus Execution',
    accent: 'emerald',
  },
  {
    id: 'm4',
    label: 'Churn after 1 missed day',
    value: 59,
    suffix: '%',
    detail: 'Report losing motivation completely when a binary daily streak resets to zero.',
    category: 'Progress Visibility',
    accent: 'amber',
  },
];

export const RESEARCH_QUOTES: ResearchQuote[] = [
  {
    id: 'q1',
    quote: 'I just want to land on today’s 3 tasks fast. If an app asks me 9 questions first, I close it.',
    author: 'CS Senior, 21',
    role: 'Interview P03',
    category: 'Onboarding Friction',
    severity: 'High',
  },
  {
    id: 'q2',
    quote: 'My checklist lives in Notes, my timer is another app, and neither knows what I finished today.',
    author: 'Self-Taught Dev, 23',
    role: 'Interview P05',
    category: 'Focus Execution',
    severity: 'High',
  },
  {
    id: 'q3',
    quote: 'When I missed one day during midterms and lost a 14-day streak, I stopped opening the app.',
    author: 'Exam Aspirant, 24',
    role: 'Interview P02',
    category: 'Progress Visibility',
    severity: 'High',
  },
  {
    id: 'q4',
    quote: 'Five reminders saying “Stay productive!” just stress me out while I am already working.',
    author: 'Junior Analyst, 24',
    role: 'Interview P07',
    category: 'Notification Fatigue',
    severity: 'Medium',
  },
  {
    id: 'q5',
    quote: 'Showing 18 overdue items in red makes me avoid the screen entirely until Sunday night.',
    author: 'Engineering Student, 20',
    role: 'Interview P01',
    category: 'Progress Visibility',
    severity: 'Medium',
  },
  {
    id: 'q6',
    quote: 'One quiet evening check-in after 7 PM works way better than hourly pings all afternoon.',
    author: 'UX Bootcamp Learner, 22',
    role: 'Interview P08',
    category: 'Notification Fatigue',
    severity: 'Medium',
  },
];

export const HMW_STATEMENTS: HmwStatement[] = [
  {
    id: 'hmw1',
    question: 'How might we let first-time learners reach a personalized Today dashboard in under 30 seconds?',
    linkedPain: '68% abandon lengthy onboarding flows',
    category: 'Onboarding Friction',
    priority: 'P0',
  },
  {
    id: 'hmw2',
    question: 'How might we collapse planning and focus execution into a single zero-friction tap?',
    linkedPain: '81% juggle checklist + separate timer app',
    category: 'Focus Execution',
    priority: 'P0',
  },
  {
    id: 'hmw3',
    question: 'How might we visualize progress so one missed day never erases a week of real effort?',
    linkedPain: '59% churn after fragile streak resets',
    category: 'Progress Visibility',
    priority: 'P0',
  },
  {
    id: 'hmw4',
    question: 'How might we deliver calm, user-owned check-in windows instead of nagging alerts?',
    linkedPain: '74% mute generic push notifications',
    category: 'Notification Fatigue',
    priority: 'P1',
  },
];

export const COMPETITIVE_MATRIX: CompetitiveRow[] = [
  { feature: 'Under-30s Goal Onboarding', focusFlow: true, genericTodo: 'partial', pomodoroApp: true, habitTracker: false },
  { feature: '1-Tap Habit → Live Timer', focusFlow: true, genericTodo: false, pomodoroApp: 'partial', habitTracker: false },
  { feature: 'Weekly Consistency % (Non-Punitive)', focusFlow: true, genericTodo: false, pomodoroApp: false, habitTracker: 'partial' },
  { feature: 'Quiet Hours & Single Check-In', focusFlow: true, genericTodo: 'partial', pomodoroApp: false, habitTracker: 'partial' },
  { feature: 'AI-Assisted Session Sizing', focusFlow: true, genericTodo: false, pomodoroApp: false, habitTracker: false },
  { feature: 'Time-Blocked Calendar Agenda', focusFlow: true, genericTodo: true, pomodoroApp: false, habitTracker: 'partial' },
];

export const PERSONAS: Persona[] = [
  {
    id: 'ananya',
    name: 'Ananya Rao',
    archetype: 'The Overwhelmed Engineering Student',
    age: 21,
    role: 'Final-Year CS Student',
    location: 'Bengaluru, India',
    device: 'Android · One-handed commuter use',
    context: 'Uses phone between lectures and on the bus home; needs instant clarity over dense menus.',
    initials: 'AR',
    bio: 'Juggles capstone sprints, DSA prep, and placement interviews. Switches constantly between Notion, phone alarms, and paper notes—none stay synchronized past Wednesday.',
    accentColor: '#22d3ee',
    primaryMetric: { label: 'Daily Study Window', value: '90 min' },
    goals: [
      'Complete 2 deep focus blocks every weekday without overplanning.',
      'Build reliable coding and reading routines before final placements.',
      'Spot weak focus days early before exam pressure spikes.',
    ],
    frustrations: [
      'Bloated productivity dashboards with nested folders and paywalls.',
      'Copying tasks manually into a separate Pomodoro timer every session.',
      'Red overdue badges that trigger avoidance instead of action.',
    ],
    empathyMap: {
      says: [
        '“I download habit apps on Sunday and forget them by Wednesday.”',
        '“Show me the 3 things that matter today—nothing else.”',
      ],
      thinks: [
        'Am I falling behind my peers during interview season?',
        'Why does updating my planner take more energy than studying?',
      ],
      does: [
        'Drops quick reminders into WhatsApp self-chat.',
        'Opens social feeds whenever faced with a 15-item backlog.',
      ],
      feels: [
        'Overwhelmed by cluttered interfaces and anxious about wasted hours.',
        'Relieved and motivated after completing one crisp timed block.',
      ],
    },
    scenario:
      'At 6:45 PM on the commute home, Ananya opens FocusFlow, checks off “Read 20 pages”, taps ▶ directly on “DSA Practice — Trees”, and glances at her 78% weekly consistency ring before bed.',
  },
  {
    id: 'kabir',
    name: 'Kabir Mehta',
    archetype: 'The Self-Taught Developer',
    age: 23,
    role: 'Junior Support Engineer → Frontend',
    location: 'Hyderabad, India',
    device: 'iOS + Laptop desk companion',
    context: 'Studies 60–120 minutes after shift hours with frequent interruptions; values quiet focus.',
    initials: 'KM',
    bio: 'Teaches himself React, UI/UX systems, and TypeScript after a rotating day job. Relies heavily on ambient audio, short realistic sprints, and streak recovery without guilt.',
    accentColor: '#818cf8',
    primaryMetric: { label: 'Avg Sprint Length', value: '25 min' },
    goals: [
      'Ship portfolio projects steadily across unpredictable work shifts.',
      'Track total weekly deep-work hours rather than rigid daily perfection.',
      'Keep distraction shields and brown noise inside the same timer view.',
    ],
    frustrations: [
      'Apps that punish missed weekday shifts with broken-streak resets.',
      'No easy way to reschedule a heavy block from Tuesday to Saturday.',
      'Loud notification bursts while already deep in a coding session.',
    ],
    empathyMap: {
      says: [
        '“Consistency over a month matters more to me than a perfect 7-day chain.”',
        '“If I can hit Start Focus in 2 seconds, I actually sit down and code.”',
      ],
      thinks: [
        'Can I keep momentum if my shift runs late tonight?',
        'Did I actually make progress this week compared to last week?',
      ],
      does: [
        'Uses browser timers, sticky notes, and YouTube rain sounds simultaneously.',
        'Reviews weekly GitHub commits and logs study hours every Sunday.',
      ],
      feels: [
        'Determined yet stretched thin on high-fatigue workdays.',
        'Energized when small 25-minute wins visibly accumulate.',
      ],
    },
    scenario:
      'After wrapping a late ticket at 8:10 PM, Kabir opens Schedule, shifts his 45-minute mock API build to Saturday morning, and runs one focused 25-minute React state session with DND enabled.',
  },
  {
    id: 'meera',
    name: 'Meera Nair',
    archetype: 'The Exam-Focused Sprinter',
    age: 24,
    role: 'Graduate Aspirant & Analyst',
    location: 'Kochi, India',
    device: 'Android Tablet + Phone',
    context: 'Time-blocks mock tests and revision cycles across 8-week countdowns with weekly analytics reviews.',
    initials: 'MN',
    bio: 'Prepares for national certification exams while consulting part-time. Wants structured weekly diagnostics, subject-level completion rates, and calm quiet-hour enforcement.',
    accentColor: '#34d399',
    primaryMetric: { label: 'Target Consistency', value: '85% / wk' },
    goals: [
      'Balance reading, mock tests, and active recall inside one visual calendar.',
      'Identify under-studied subjects through crisp weekly breakdown bars.',
      'Protect sleep with automatic quiet hours starting at 10:30 PM.',
    ],
    frustrations: [
      'Habit apps that only show raw totals without per-subject balance.',
      'Tiny tap targets when reviewing study logs tired at night.',
      'Export lock-in with no CSV backup for personal progress sheets.',
    ],
    empathyMap: {
      says: [
        '“I need to see which subject slipped below 70% before mock week.”',
        '“Quiet hours are non-negotiable after 10:30 PM.”',
      ],
      thinks: [
        'Am I over-indexing on easy revision while avoiding hard topics?',
        'How many true deep-focus hours did I log vs. passive reading?',
      ],
      does: [
        'Maintains a spreadsheet tracker alongside two mobile timer apps.',
        'Uses Sunday evenings to rebalance the upcoming week’s blocks.',
      ],
      feels: [
        'Calm and confident when weekly targets are clearly charted.',
        'Frustrated when tools hide essential stats behind clutter.',
      ],
    },
    scenario:
      'Every Sunday night, Meera opens Progress, spots “System Design Notes” sitting at 64%, exports a CSV snapshot, and schedules two 45-minute recovery blocks inside the Calendar tab.',
  },
];

export const USER_FLOWS: UserFlow[] = [
  {
    id: 'onboarding',
    title: '01 · Onboarding & Goal Setup',
    summary: 'Zero-wall entry guiding new learners to a tailored Today dashboard in under 30 seconds.',
    avgTime: '22 sec',
    tapCount: '3–4 taps',
    nodes: [
      { id: 'n1', label: 'App Launch', sublabel: 'First install', type: 'entry', x: 70, y: 170 },
      { id: 'n2', label: 'S1: Splash', sublabel: 'Value prop + Skip', type: 'screen', x: 250, y: 170, screenId: 'S1' },
      { id: 'n3', label: 'Setup Now?', sublabel: 'Skip vs Start', type: 'decision', x: 455, y: 170 },
      { id: 'n4', label: 'S2: Goal Setup', sublabel: 'Pick 1–3 goals + min', type: 'screen', x: 660, y: 100, screenId: 'S2' },
      { id: 'n5', label: 'S3: Today', sublabel: 'Personalized list', type: 'screen', x: 865, y: 170, screenId: 'S3' },
      { id: 'n6', label: 'S4: Add Habit', sublabel: 'Optional quick sheet', type: 'screen', x: 865, y: 315, screenId: 'S4' },
      { id: 'n7', label: 'Activated', sublabel: 'Day-1 ready', type: 'end', x: 1060, y: 170 },
    ],
    edges: [
      { from: 'n1', to: 'n2' },
      { from: 'n2', to: 'n3' },
      { from: 'n3', to: 'n4', label: 'Get Started' },
      { from: 'n3', to: 'n5', label: 'Skip' },
      { from: 'n4', to: 'n5', label: 'Continue' },
      { from: 'n5', to: 'n6', label: '+ FAB' },
      { from: 'n6', to: 'n5', label: 'Save' },
      { from: 'n5', to: 'n7' },
    ],
  },
  {
    id: 'focus',
    title: '02 · Focus Session & Habit Completion',
    summary: 'Core daily loop connecting checklist intent directly to distraction-free timed execution.',
    avgTime: '25 min',
    tapCount: '2 taps',
    nodes: [
      { id: 'f1', label: 'Open App', sublabel: 'Returning user', type: 'entry', x: 70, y: 170 },
      { id: 'f2', label: 'S3: Today', sublabel: 'View 3–5 habits', type: 'screen', x: 250, y: 170, screenId: 'S3' },
      { id: 'f3', label: 'Run Timer?', sublabel: 'Check vs ▶ Play', type: 'decision', x: 455, y: 170 },
      { id: 'f4', label: 'S5: Focus Timer', sublabel: 'Ring + DND + Sound', type: 'screen', x: 660, y: 100, screenId: 'S5' },
      { id: 'f5', label: 'Auto-Log Time', sublabel: 'Check off + toast', type: 'screen', x: 865, y: 170, screenId: 'S3' },
      { id: 'f6', label: 'Session Saved', sublabel: 'Streak updated', type: 'end', x: 1060, y: 170 },
    ],
    edges: [
      { from: 'f1', to: 'f2' },
      { from: 'f2', to: 'f3' },
      { from: 'f3', to: 'f4', label: 'Tap ▶' },
      { from: 'f3', to: 'f5', label: 'Quick Check' },
      { from: 'f4', to: 'f5', label: 'Done / 00:00' },
      { from: 'f5', to: 'f6' },
    ],
  },
  {
    id: 'recovery',
    title: '03 · Streak Recovery & Weekly Review',
    summary: 'Forgiving review loop identifying low-focus days and rebalancing upcoming schedule blocks.',
    avgTime: '90 sec',
    tapCount: '4 taps',
    nodes: [
      { id: 'r1', label: 'Evening Nudge', sublabel: '7:00 PM check-in', type: 'entry', x: 70, y: 170 },
      { id: 'r2', label: 'S7: Progress', sublabel: 'Week / Month KPIs', type: 'screen', x: 250, y: 170, screenId: 'S7' },
      { id: 'r3', label: 'Below 70%?', sublabel: 'Spot weak habit', type: 'decision', x: 455, y: 170 },
      { id: 'r4', label: 'S6: Calendar', sublabel: 'Rebalance day load', type: 'screen', x: 660, y: 100, screenId: 'S6' },
      { id: 'r5', label: 'S8: Settings', sublabel: 'Adjust target/hours', type: 'screen', x: 660, y: 270, screenId: 'S8' },
      { id: 'r6', label: 'Plan Updated', sublabel: 'Steady momentum', type: 'end', x: 960, y: 170 },
    ],
    edges: [
      { from: 'r1', to: 'r2' },
      { from: 'r2', to: 'r3' },
      { from: 'r3', to: 'r4', label: 'Yes · Shift' },
      { from: 'r3', to: 'r5', label: 'Tune Goal' },
      { from: 'r4', to: 'r6', label: 'Save Block' },
      { from: 'r5', to: 'r6', label: 'Saved' },
    ],
  },
];

export const WIREFRAME_SCREENS: WireframeScreen[] = [
  {
    id: 'S1',
    code: '01',
    title: 'Splash & Value Proposition',
    shortTitle: 'Splash',
    purpose: 'Communicate core value in under 5 seconds with zero mandatory sign-up wall.',
    userNeed: 'Low-friction entry so curious learners reach the dashboard immediately.',
    frameSize: '390 × 844 px',
    gridSpec: '4-col · 20px margin · 16px gutter',
    components: ['Brand Mark', 'X-Placeholder Hero', 'Value Headline', 'Pagination Dots', 'Primary CTA', 'Skip Link'],
    primaryAction: 'Get Started → S2',
    nextScreenId: 'S2',
    pins: [
      { number: 1, x: 86, y: 11, title: 'Instant Skip Escape', rationale: 'Lets returning or impatient users bypass onboarding immediately.', token: 'min-h: 44px', tapTarget: '48×44' },
      { number: 2, x: 50, y: 36, title: 'Deferred Hero Media', rationale: 'Classic diagonal X placeholder keeps early critique focused on hierarchy, not art.', token: 'r-16 · 1:1.08' },
      { number: 3, x: 50, y: 81, title: 'Thumb-Zone Primary CTA', rationale: 'Anchored inside the lower 25% comfort zone for effortless one-handed launch.', token: 'h: 52px · r-12', tapTarget: '350×52' },
    ],
  },
  {
    id: 'S2',
    code: '02',
    title: 'Onboarding & Goal Selection',
    shortTitle: 'Goal Setup',
    purpose: 'Capture starter study themes, default sprint duration, and quiet check-in preference.',
    userNeed: 'Complete setup in <30 seconds while still feeling genuinely personalized.',
    frameSize: '390 × 844 px',
    gridSpec: '2-col card grid · 12px gap',
    components: ['Progress Bar (1/2)', 'Goal Select Cards', 'Duration Chips', 'Gentle Reminder Toggle', 'Continue CTA'],
    primaryAction: 'Continue → S3',
    nextScreenId: 'S3',
    pins: [
      { number: 1, x: 50, y: 10, title: 'Explicit Step Indicator', rationale: 'Shows a short 2-step horizon to reduce abandonment anxiety.', token: 'h: 6px · r-full' },
      { number: 2, x: 30, y: 35, title: 'Tactile Multi-Select Grid', rationale: 'Large 2-column cards eliminate tiny checkboxes and typing overhead.', token: 'grid-2 · gap-12', tapTarget: '168×86' },
      { number: 3, x: 50, y: 63, title: 'AI-Assisted Default Sizing', rationale: 'Pre-selects 25 min Pomodoro while allowing 1-tap override.', token: 'gap-8 · h-40' },
    ],
  },
  {
    id: 'S3',
    code: '03',
    title: 'Today’s Focus Dashboard',
    shortTitle: 'Today',
    purpose: 'Surface the top 3–5 daily habits with one-tap completion and instant timer launch.',
    userNeed: 'Eliminate backlog paralysis and bridge planning straight into execution.',
    frameSize: '390 × 844 px',
    gridSpec: 'Stack · 12px vertical rhythm',
    components: ['Date Header', 'Goal Progress Card', '7-Day Strip', 'Habit Cards + ▶', 'Floating + FAB', '5-Tab Bottom Nav'],
    primaryAction: 'Tap ▶ → S5 · Tap + → S4',
    nextScreenId: 'S5',
    pins: [
      { number: 1, x: 50, y: 21, title: 'Calm Completion Summary', rationale: 'Replaces red overdue badges with positive % progress and daily focus minutes.', token: 'p-14 · r-12' },
      { number: 2, x: 84, y: 49, title: '1-Tap Focus Bridge', rationale: 'Play trigger launches the exact habit directly inside the Pomodoro timer.', token: '36×36 circle', tapTarget: '44×44 hit' },
      { number: 3, x: 84, y: 80, title: 'Primary Creation FAB', rationale: 'Floats above the bottom bar in the right-thumb arc for quick habit capture.', token: '52×52 · r-full', tapTarget: '52×52' },
    ],
  },
  {
    id: 'S4',
    code: '04',
    title: 'Habit Creation Modal (Sheet)',
    shortTitle: 'Add Habit',
    purpose: 'Enable creating a scheduled habit in under 15 seconds without leaving Today context.',
    userNeed: 'Speedy capture with smart defaults for category, cadence, and focus length.',
    frameSize: '390 × 844 px (Sheet 82%)',
    gridSpec: 'Bottom sheet overlay · 20px inset',
    components: ['Sheet Grabber', 'Title Input', 'Category Chips', 'Repeat Selector', 'Duration Picker', 'Reminder Toggle'],
    primaryAction: 'Save Habit → S3',
    nextScreenId: 'S3',
    pins: [
      { number: 1, x: 50, y: 22, title: 'Context-Preserving Sheet', rationale: 'Dimmed Today screen remains visible behind the sheet for spatial orientation.', token: 'r-top-24' },
      { number: 2, x: 50, y: 36, title: 'Single Required Field', rationale: 'Only Habit Title is mandatory; every other parameter defaults sensibly.', token: 'h-46 · r-8' },
      { number: 3, x: 64, y: 89, title: 'Weighted Action Footer', rationale: 'Primary Save occupies 2/3 width to prevent accidental Cancel taps.', token: 'flex-2 / flex-1' },
    ],
  },
  {
    id: 'S5',
    code: '05',
    title: 'Active Pomodoro / Focus Timer',
    shortTitle: 'Focus Timer',
    purpose: 'Provide a calm, zero-clutter countdown space with integrated DND and audio cues.',
    userNeed: 'Stay locked on a single study block without switching apps or seeing feeds.',
    frameSize: '390 × 844 px',
    gridSpec: 'Centered single-column focal axis',
    components: ['Task Context Pill', 'Radial Progress Ring', 'Round Dots', 'Reset / Play / Done', 'Sound & DND Cards'],
    primaryAction: 'Finish → S3 (Auto-Checked)',
    nextScreenId: 'S3',
    pins: [
      { number: 1, x: 50, y: 18, title: 'Single-Task Anchor', rationale: 'Displays only the active habit name to cut cognitive switching.', token: 'pill · r-full' },
      { number: 2, x: 50, y: 40, title: 'Tabular Monospace Ring', rationale: 'Fixed-width numerals stop horizontal jitter during live second ticks.', token: '44px mono · 14px arc' },
      { number: 3, x: 50, y: 69, title: 'Clear Control Hierarchy', rationale: 'Oversized central Pause/Play separates safe primary action from Reset.', token: '72×72 primary', tapTarget: '72×72' },
    ],
  },
  {
    id: 'S6',
    code: '06',
    title: 'Calendar & Schedule View',
    shortTitle: 'Calendar',
    purpose: 'Give a birds-eye view of heavy vs. light days and enable quick block rescheduling.',
    userNeed: 'Adapt study plans gracefully around late work shifts or exam weeks.',
    frameSize: '390 × 844 px',
    gridSpec: '7-column calendar + timeline agenda',
    components: ['Month Grid + Dots', 'Selected Date Ring', 'Time-Blocked Agenda', 'Start Shortcut', 'Dashed + Schedule'],
    primaryAction: '+ Schedule → S4',
    nextScreenId: 'S4',
    pins: [
      { number: 1, x: 50, y: 31, title: 'Low-Noise Density Dots', rationale: 'Tiny indicator dots communicate busy days without stuffing tiny labels.', token: '4px dot' },
      { number: 2, x: 50, y: 63, title: 'Left-Rail Time Anchor', rationale: 'Aligned time column makes evening gaps scannable in one glance.', token: 'w-44px rail' },
      { number: 3, x: 50, y: 81, title: 'Dashed Affordance Slot', rationale: 'Empty dashed card invites scheduling directly onto the active day.', token: '1.5px dashed' },
    ],
  },
  {
    id: 'S7',
    code: '07',
    title: 'Progress & Streak Analytics',
    shortTitle: 'Analytics',
    purpose: 'Reward weekly consistency calmly instead of penalizing single missed days.',
    userNeed: 'Spot under-served subjects early and feel steady momentum over weeks.',
    frameSize: '390 × 844 px',
    gridSpec: '3-col KPI bento + bar chart',
    components: ['Week/Month Toggle', '3 KPI Cards', '7-Day Bar Chart', 'Goal Line', 'Subject Breakdown Bars'],
    primaryAction: 'Drill Weak Habit → S6',
    nextScreenId: 'S6',
    pins: [
      { number: 1, x: 50, y: 15, title: 'Scoped Time Toggle', rationale: 'Clean 2-option segmented toggle replaces complex date-range pickers.', token: 'h-38 · r-8' },
      { number: 2, x: 50, y: 27, title: 'Forgiving Consistency KPI', rationale: 'Frames 78% weekly consistency alongside streak so one miss never feels fatal.', token: 'grid-3 · gap-8' },
      { number: 3, x: 50, y: 49, title: 'Dashed Daily Goal Benchmark', rationale: 'Lets learners visually compare every day against their 90m target.', token: 'dashed 4-4' },
    ],
  },
  {
    id: 'S8',
    code: '08',
    title: 'Profile, Reminders & Settings',
    shortTitle: 'Profile',
    purpose: 'Put calm notification control, quiet hours, and data export directly in user hands.',
    userNeed: 'Prevent notification fatigue and retain full ownership of study history.',
    frameSize: '390 × 844 px',
    gridSpec: 'Grouped iOS-style preference lists',
    components: ['Profile Summary Card', 'Timer & Target Prefs', 'Quiet Hours Toggle', 'Daily Nudge Window', 'Export CSV/JSON'],
    primaryAction: 'Export / Manage Controls',
    nextScreenId: 'S1',
    pins: [
      { number: 1, x: 50, y: 21, title: 'Identity & Streak Badge', rationale: 'Compact summary keeps focus target editable without full settings dive.', token: 'r-12 · p-14' },
      { number: 2, x: 82, y: 55, title: 'Quiet Hours Protection', rationale: 'Single toggle silences pings overnight (10:30 PM – 7:00 AM).', token: '42×24 switch', tapTarget: '48×44 hit' },
      { number: 3, x: 50, y: 78, title: 'Zero Lock-In Data Portability', rationale: 'Explicit CSV/JSON export builds trust for exam-tracking power users.', token: 'grouped list' },
    ],
  },
];

export const DESIGN_THINKING_STAGES: DesignThinkingStage[] = [
  {
    id: 'empathize',
    step: '01',
    title: 'Empathize',
    tagline: 'Observe real routines before touching a canvas.',
    objective: 'Uncover why students and self-learners abandon habit apps within the first 7–10 days.',
    duration: 'Days 1–2',
    artifacts: ['8-Question Contextual Interview Guide', '16-Response Quick Survey Synthesis', 'Composite Empathy Maps (3 Personas)'],
    decisions: [
      'Targeted both commuter students and after-hours working learners.',
      'Probed exact abandonment moments rather than asking hypothetical feature wishes.',
      'Identified emotional triggers: setup fatigue, overdue guilt, and notification stress.',
    ],
    feedbackChanges: [
      {
        label: 'Assumption Challenged',
        before: 'Assumed users wanted gamified badges, XP points, and social leaderboards.',
        after: 'Learners overwhelmingly asked for calm clarity, zero ads, and quiet focus.',
      },
    ],
  },
  {
    id: 'define',
    step: '02',
    title: 'Define',
    tagline: 'Convert scattered complaints into sharp problem statements.',
    objective: 'Cluster observations into prioritized themes, HMW questions, and a measurable goal statement.',
    duration: 'Day 3',
    artifacts: ['4-Theme Affinity Matrix', '4 Prioritized HMW Statements', 'Competitive Feature Gap Table'],
    decisions: [
      'Scoped MVP around one core promise: Plan Today → Focus Now → Review Calmly.',
      'Elevated non-punitive weekly consistency % over fragile binary daily streaks.',
      'Defined under-30s onboarding as a hard UX success constraint.',
    ],
    feedbackChanges: [
      {
        label: 'Metric Reframed',
        before: 'Centered the dashboard around a single large “Streak Day Count” hero.',
        after: 'Paired streak with “78% weekly consistency” so one missed day never resets pride.',
      },
    ],
  },
  {
    id: 'ideate',
    step: '03',
    title: 'Ideate',
    tagline: 'Sketch flows and information architecture before pixels.',
    objective: 'Map end-to-end journeys, eliminate redundant hops, and lock a 5-tab mobile architecture.',
    duration: 'Day 4',
    artifacts: ['Sitemap & 5-Tab Bottom Navigation', '3 Branching Node-Based User Flows', 'Crazy-8s Layout Exploration Notes'],
    decisions: [
      'Eliminated the hidden hamburger drawer in favor of 5 always-visible bottom tabs.',
      'Placed the ▶ Start Focus button right inside each Today habit card (-2 taps).',
      'Used a bottom-sheet overlay (S4) for Habit Creation to preserve Today context.',
    ],
    feedbackChanges: [
      {
        label: 'Navigation Trimmed',
        before: 'Original IA placed Timer nested inside a “Tools” tab requiring 3 taps.',
        after: 'Promoted Focus Timer to both center nav tab and inline card ▶ play action.',
      },
    ],
  },
  {
    id: 'prototype',
    step: '04',
    title: 'Prototype',
    tagline: 'Keep fidelity deliberately low to invite honest critique.',
    objective: 'Build 8 structured grayscale wireframes with X-placeholders, spacing tokens, and clickable links.',
    duration: 'Days 5–6',
    artifacts: ['8 Lo-Fi Mobile Wireframes (390×844)', 'Spacing & Tap-Target Spec Pins', 'Clickable Prototype Flow (S1 → S8)'],
    decisions: [
      'Maintained strict grayscale hierarchy so reviewers evaluate flow, not colors.',
      'Enforced ≥44×44 px touch targets on checkboxes, play buttons, and FAB.',
      'Standardized 8pt vertical spacing and 20px side margins across all 8 screens.',
    ],
    feedbackChanges: [
      {
        label: 'Touch Target Hardening',
        before: 'Checkbox and habit title shared a tight 8px gap causing mis-taps.',
        after: 'Expanded hit zone padding and anchored ▶ action cleanly on the far right.',
      },
    ],
  },
  {
    id: 'test',
    step: '05',
    title: 'Test',
    tagline: 'Validate task success early—fixing wires is cheaper than code.',
    objective: 'Observe 4 core think-aloud tasks across representative users and log severity-ranked fixes.',
    duration: 'Day 7',
    artifacts: ['4-Task Think-Aloud Test Script', 'Severity-Ranked Iteration Log', 'Next-Stage Hi-Fi Design Checklist'],
    decisions: [
      'Measured time-to-first-focus and mis-tap recovery on Today and Timer screens.',
      'Added Reset vs. Done separation to prevent accidental early session loss.',
      'Prepared handoff specs so visual design can start directly from validated bones.',
    ],
    feedbackChanges: [
      {
        label: 'Timer Safety Fix',
        before: 'Placed Reset immediately beside Pause with identical visual weight.',
        after: 'Elevated central Pause/Play to 72px primary and moved Reset to low-emphasis left.',
      },
    ],
  },
];

export const USABILITY_BENCHMARKS = [
  { task: 'T1 · Onboarding → Today', success: 96, avgTime: '18s', target: '≤ 30s' },
  { task: 'T2 · Create New Habit', success: 92, avgTime: '14s', target: '≤ 20s' },
  { task: 'T3 · Launch Focus Timer', success: 100, avgTime: '3s', target: '≤ 5s' },
  { task: 'T4 · Spot Weak Day (Stats)', success: 88, avgTime: '9s', target: '≤ 15s' },
];
