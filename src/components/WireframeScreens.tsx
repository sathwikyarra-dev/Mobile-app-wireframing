import { useState, useEffect } from 'react';
import { Play, Pause, Plus, Check, ChevronLeft, X, RotateCcw } from 'lucide-react';
import type { WireframeScreenId } from '../data/uxCaseStudy';

export type WireframeMode = 'lofi' | 'spec' | 'prototype';

export interface ProtoHabit {
  id: string;
  title: string;
  category: string;
  duration: number;
  time: string;
  done: boolean;
}

export function MobileScreenRenderer({
  screenId,
  mode,
  habits,
  onToggleHabit,
  onAddHabit,
  onNavigate,
  onStartFocus,
  activeHabitTitle,
}: {
  screenId: WireframeScreenId;
  mode: WireframeMode;
  habits: ProtoHabit[];
  onToggleHabit: (id: string) => void;
  onAddHabit: (h: Omit<ProtoHabit, 'id' | 'done'>) => void;
  onNavigate: (id: WireframeScreenId) => void;
  onStartFocus: (h: ProtoHabit) => void;
  activeHabitTitle: string;
}) {
  const isProto = mode === 'prototype';
  const [selectedGoals, setSelectedGoals] = useState<string[]>(['Exam Prep', 'Coding']);
  const [sessionMin, setSessionMin] = useState(25);
  const [reminderOn, setReminderOn] = useState(true);
  const [quietOn, setQuietOn] = useState(true);
  const [statsRange, setStatsRange] = useState<'week' | 'month'>('week');
  const [selectedDay, setSelectedDay] = useState(22);

  // Habit modal form state
  const [newTitle, setNewTitle] = useState('Read 20 pages of UX book');
  const [newCat, setNewCat] = useState('Reading');
  const [newDur, setNewDur] = useState(25);
  const [newRepeat, setNewRepeat] = useState('Daily');

  // Focus timer state
  const [remSec, setRemSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || screenId !== 'S5') return;
    const id = setInterval(() => setRemSec((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [running, screenId]);

  const boxClass = isProto
    ? 'bg-zinc-100 border border-zinc-300 text-zinc-900'
    : 'bg-zinc-100 border border-zinc-400/70 text-zinc-800';
  const primaryBtn = isProto
    ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white'
    : 'bg-zinc-900 text-white';

  const navItems: { id: WireframeScreenId; label: string; shape: 'sq' | 'cal' | 'dot' | 'bar' | 'usr' }[] = [
    { id: 'S3', label: 'Today', shape: 'sq' },
    { id: 'S6', label: 'Calendar', shape: 'cal' },
    { id: 'S5', label: 'Focus', shape: 'dot' },
    { id: 'S7', label: 'Stats', shape: 'bar' },
    { id: 'S8', label: 'Profile', shape: 'usr' },
  ];

  const renderBottomNav = (activeId: WireframeScreenId) => (
    <div className="h-[58px] px-2 bg-zinc-100 border-t border-zinc-300 grid grid-cols-5 items-center shrink-0">
      {navItems.map((it) => {
        const active = it.id === activeId;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => isProto && onNavigate(it.id)}
            className={`flex flex-col items-center justify-center gap-1 ${
              isProto ? 'cursor-pointer' : 'cursor-default'
            } ${active ? 'text-zinc-950 font-bold' : 'text-zinc-500'}`}
          >
            <span
              className={`w-4 h-4 block border ${
                it.shape === 'dot' || it.shape === 'usr' ? 'rounded-full' : 'rounded-[4px]'
              } ${
                active
                  ? isProto
                    ? 'bg-cyan-600 border-cyan-600'
                    : 'bg-zinc-900 border-zinc-900'
                  : 'border-zinc-500'
              }`}
            />
            <span className="text-[9px] leading-none">{it.label}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="w-full h-full bg-white text-zinc-900 flex flex-col font-sans select-none">
      {/* Status Bar */}
      <div className="h-7 px-5 flex items-center justify-between text-[10px] font-bold text-zinc-900 shrink-0">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <span className="w-1 h-1.5 bg-zinc-900 rounded-[1px]" />
          <span className="w-1 h-2 bg-zinc-900 rounded-[1px]" />
          <span className="w-1 h-2.5 bg-zinc-900 rounded-[1px]" />
          <span className="ml-1 w-4 h-2 rounded-[2px] border border-zinc-900 p-[1px] flex items-center">
            <span className="w-3/4 h-full bg-zinc-900 rounded-[1px]" />
          </span>
        </div>
      </div>

      {/* Screen Body */}
      <div className="flex-1 overflow-y-auto px-4 pb-3 flex flex-col relative">
        {screenId === 'S1' && (
          <div className="flex-1 flex flex-col justify-between py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-lg font-bold text-[11px] grid place-items-center ${primaryBtn}`}>
                  FF
                </div>
                <span className="text-sm font-bold">FocusFlow</span>
              </div>
              <button
                type="button"
                onClick={() => isProto && onNavigate('S3')}
                className="text-[11px] font-semibold text-zinc-500 cursor-pointer"
              >
                Skip
              </button>
            </div>

            {/* Hero X Placeholder */}
            <div className="relative h-56 my-3 rounded-2xl bg-zinc-100 border border-zinc-300 overflow-hidden flex items-center justify-center">
              {!isProto ? (
                <>
                  <svg className="absolute inset-0 w-full h-full stroke-zinc-300" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="0" y1="0" x2="100" y2="100" strokeWidth="0.6" />
                    <line x1="100" y1="0" x2="0" y2="100" strokeWidth="0.6" />
                  </svg>
                  <span className="relative px-3 py-1.5 rounded-full bg-white border border-zinc-300 text-[10px] font-mono font-semibold text-zinc-500">
                    [ ILLUSTRATION ]
                  </span>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-24 h-24 rounded-full border-[8px] border-zinc-200 border-t-cyan-600 border-r-indigo-600 grid place-items-center font-mono text-base font-bold">
                    25:00
                  </div>
                  <div className="flex gap-1.5 text-[9px] font-semibold text-zinc-600">
                    <span className="px-2 py-0.5 rounded-full bg-white border border-zinc-300">Plan</span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-zinc-300">Focus</span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-zinc-300">Stats</span>
                  </div>
                </div>
              )}
            </div>

            <div className="text-center space-y-1.5 px-2">
              <h4 className="text-lg font-bold leading-tight">Plan calmly.<br />Focus consistently.</h4>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Build daily study habits, launch a focus timer in one tap, and track weekly consistency.
              </p>
              <div className="flex justify-center gap-1.5 pt-2">
                <span className="w-5 h-1.5 rounded-full bg-zinc-900" />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
              </div>
            </div>

            <div className="space-y-2 pt-3">
              <button
                type="button"
                onClick={() => isProto && onNavigate('S2')}
                className={`w-full py-3 rounded-xl text-xs font-bold cursor-pointer ${primaryBtn}`}
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={() => isProto && onNavigate('S3')}
                className="w-full py-2.5 rounded-xl text-[11px] font-semibold border border-zinc-900 text-zinc-900 cursor-pointer"
              >
                I already have an account
              </button>
            </div>
          </div>
        )}

        {screenId === 'S2' && (
          <div className="flex-1 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <button type="button" onClick={() => isProto && onNavigate('S1')} className="cursor-pointer">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex-1 h-1.5 rounded-full bg-zinc-200 overflow-hidden">
                  <div className="w-1/2 h-full bg-zinc-900 rounded-full" />
                </div>
                <span className="text-[10px] font-bold text-zinc-500">1 / 2</span>
              </div>

              <h4 className="text-base font-bold">What are you focusing on?</h4>
              <p className="text-[11px] text-zinc-500 mt-0.5">Pick up to 3 starter goals.</p>

              <div className="grid grid-cols-2 gap-2 mt-3">
                {[
                  ['Exam Prep', 'Notes & revision'],
                  ['Coding', 'Problem solving'],
                  ['Reading', 'Books & essays'],
                  ['Health', 'Stretch & walk'],
                ].map(([title, sub]) => {
                  const sel = selectedGoals.includes(title);
                  return (
                    <button
                      key={title}
                      type="button"
                      onClick={() =>
                        isProto &&
                        setSelectedGoals((prev) =>
                          prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title],
                        )
                      }
                      className={`p-2.5 rounded-xl border text-left transition-colors ${
                        isProto ? 'cursor-pointer' : 'cursor-default'
                      } ${sel ? 'bg-zinc-200 border-zinc-900 border-2' : 'bg-zinc-100 border-zinc-300'}`}
                    >
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center mb-2 text-[9px] ${
                          sel ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-400'
                        }`}
                      >
                        {sel ? '✓' : ''}
                      </div>
                      <div className="text-[11px] font-bold">{title}</div>
                      <div className="text-[9px] text-zinc-500">{sub}</div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-bold mb-1.5">Default sprint length</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[15, 25, 45, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => isProto && setSessionMin(m)}
                      className={`py-2 rounded-lg text-[10px] font-bold cursor-pointer ${
                        sessionMin === m ? primaryBtn : boxClass
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <div className={`mt-3 p-2.5 rounded-xl flex items-center justify-between ${boxClass}`}>
                <div>
                  <div className="text-[11px] font-bold">Daily gentle nudge</div>
                  <div className="text-[9px] text-zinc-500">Every day at 7:00 PM</div>
                </div>
                <button
                  type="button"
                  onClick={() => isProto && setReminderOn((v) => !v)}
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                    reminderOn ? 'bg-zinc-900 flex justify-end' : 'bg-zinc-300 flex justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white block" />
                </button>
              </div>
            </div>

            <div className="pt-3 space-y-1.5">
              <button
                type="button"
                onClick={() => isProto && onNavigate('S3')}
                className={`w-full py-3 rounded-xl text-xs font-bold cursor-pointer ${primaryBtn}`}
              >
                Continue to Today
              </button>
              <button
                type="button"
                onClick={() => isProto && onNavigate('S3')}
                className="w-full text-[10px] font-semibold text-zinc-500 cursor-pointer"
              >
                I’ll set this up later
              </button>
            </div>
          </div>
        )}

        {screenId === 'S3' && (
          <div className="flex-1 flex flex-col gap-2.5 py-1 relative">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] text-zinc-500">Tuesday, 22 Dec</div>
                <h4 className="text-base font-bold leading-tight">Today’s Focus</h4>
              </div>
              <button
                type="button"
                onClick={() => isProto && onNavigate('S8')}
                className="w-8 h-8 rounded-full bg-zinc-200 border border-zinc-400 text-[10px] font-bold cursor-pointer"
              >
                AR
              </button>
            </div>

            {/* Progress Card */}
            <div className={`p-3 rounded-xl ${boxClass}`}>
              <div className="flex justify-between text-[11px] font-bold mb-1.5">
                <span>Daily Goal</span>
                <span>
                  {habits.filter((h) => h.done).length} of {habits.length} done
                </span>
              </div>
              <div className="h-2 rounded-full bg-zinc-300 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    isProto ? 'bg-gradient-to-r from-cyan-600 to-indigo-600' : 'bg-zinc-900'
                  }`}
                  style={{
                    width: `${habits.length ? Math.round((habits.filter((h) => h.done).length / habits.length) * 100) : 0}%`,
                  }}
                />
              </div>
              <div className="text-[9px] text-zinc-500 mt-1.5">78% weekly consistency · 6d streak</div>
            </div>

            {/* Week strip */}
            <div className="grid grid-cols-7 gap-1">
              {[
                ['M', 21],
                ['T', 22],
                ['W', 23],
                ['T', 24],
                ['F', 25],
                ['S', 26],
                ['S', 27],
              ].map(([d, n]) => (
                <div
                  key={`${d}-${n}`}
                  className={`py-1 rounded-lg text-center ${
                    n === 22 ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600'
                  }`}
                >
                  <div className="text-[8px] opacity-75">{d}</div>
                  <div className="text-[10px] font-bold">{n}</div>
                </div>
              ))}
            </div>

            {/* Habit list */}
            <div className="space-y-1.5 flex-1">
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide">
                Focus Queue
              </div>
              {habits.slice(0, 4).map((h) => (
                <div
                  key={h.id}
                  className={`p-2 rounded-xl border flex items-center gap-2 ${
                    h.done ? 'bg-zinc-100 border-zinc-200' : 'bg-white border-zinc-400'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => isProto && onToggleHabit(h.id)}
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                      h.done ? 'bg-zinc-900 border-zinc-900 text-white' : 'border-zinc-800 bg-white'
                    }`}
                  >
                    {h.done && <Check className="w-3 h-3" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className={`text-[11px] font-bold truncate ${h.done ? 'line-through text-zinc-400' : ''}`}>
                      {h.title}
                    </div>
                    <div className="text-[9px] text-zinc-500">
                      {h.category} · {h.duration}m · {h.time}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (isProto) {
                        setRemSec(h.duration * 60);
                        onStartFocus(h);
                      }
                    }}
                    className={`w-7 h-7 rounded-full grid place-items-center shrink-0 cursor-pointer ${
                      h.done ? 'bg-zinc-200 text-zinc-500' : primaryBtn
                    }`}
                    title="Start Focus Timer"
                  >
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* FAB */}
            <button
              type="button"
              onClick={() => isProto && onNavigate('S4')}
              className={`absolute right-1 bottom-2 w-10 h-10 rounded-full shadow-lg grid place-items-center cursor-pointer ${primaryBtn}`}
              title="Add Habit"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}

        {screenId === 'S4' && (
          <div className="flex-1 -mx-4 px-4 bg-zinc-300/80 flex flex-col justify-end pt-10">
            <div className="bg-white rounded-t-3xl p-4 space-y-2.5 shadow-xl border-t border-zinc-300">
              <div className="w-10 h-1 rounded-full bg-zinc-300 mx-auto" />
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
                <h4 className="text-sm font-bold">New Habit / Task</h4>
                <button type="button" onClick={() => isProto && onNavigate('S3')} className="p-1 rounded-full bg-zinc-100 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <label className="text-[10px] font-bold block mb-1">Habit Title *</label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  readOnly={!isProto}
                  className={`w-full px-2.5 py-2 rounded-lg text-[11px] outline-none ${boxClass}`}
                />
              </div>

              <div>
                <label className="text-[10px] font-bold block mb-1">Category</label>
                <div className="grid grid-cols-4 gap-1">
                  {['Coding', 'Reading', 'Exam', 'Health'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => isProto && setNewCat(c)}
                      className={`py-1.5 rounded-lg text-[9px] font-bold cursor-pointer ${
                        newCat === c ? primaryBtn : boxClass
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold block mb-1">Repeat</label>
                <div className="grid grid-cols-3 gap-1">
                  {['Daily', 'Weekdays', 'Custom'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => isProto && setNewRepeat(r)}
                      className={`py-1.5 rounded-lg text-[9px] font-bold cursor-pointer ${
                        newRepeat === r ? primaryBtn : boxClass
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold block mb-1">Focus Duration</label>
                <div className="grid grid-cols-4 gap-1">
                  {[15, 25, 45, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => isProto && setNewDur(m)}
                      className={`py-1.5 rounded-lg text-[9px] font-bold cursor-pointer ${
                        newDur === m ? primaryBtn : boxClass
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <div className={`p-2 rounded-lg flex items-center justify-between ${boxClass}`}>
                <span className="text-[10px] font-semibold">Remind at 8:30 PM</span>
                <span className="w-8 h-4 rounded-full bg-zinc-900 p-0.5 flex justify-end">
                  <span className="w-3 h-3 rounded-full bg-white" />
                </span>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => isProto && onNavigate('S3')}
                  className="px-4 py-2.5 rounded-xl border border-zinc-300 text-[11px] font-bold text-zinc-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (isProto) {
                      onAddHabit({
                        title: newTitle.trim() || 'Study Sprint',
                        category: newCat,
                        duration: newDur,
                        time: '20:30',
                      });
                      onNavigate('S3');
                    }
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-[11px] font-bold cursor-pointer ${primaryBtn}`}
                >
                  Save Habit
                </button>
              </div>
            </div>
          </div>
        )}

        {screenId === 'S5' && (
          <div className="flex-1 flex flex-col items-center justify-between py-2">
            <div className="w-full flex items-center justify-between">
              <button type="button" onClick={() => isProto && onNavigate('S3')} className="cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold">Focus Session</span>
              <span className="w-4" />
            </div>

            <span className={`px-3 py-1 rounded-full text-[10px] font-semibold ${boxClass}`}>
              {activeHabitTitle}
            </span>

            <div className="relative flex items-center justify-center my-2">
              <svg width="176" height="176" viewBox="0 0 176 176">
                <circle cx="88" cy="88" r="72" fill="#f4f4f5" stroke="#d4d4d8" strokeWidth="10" />
                <circle
                  cx="88"
                  cy="88"
                  r="72"
                  fill="none"
                  stroke={isProto ? '#0891b2' : '#18181b'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  transform="rotate(-90 88 88)"
                  strokeDasharray={2 * Math.PI * 72}
                  strokeDashoffset={2 * Math.PI * 72 * (1 - remSec / (25 * 60))}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-3xl font-bold tabular-nums">
                  {String(Math.floor(remSec / 60)).padStart(2, '0')}:
                  {String(remSec % 60).padStart(2, '0')}
                </span>
                <span className="text-[9px] font-bold text-zinc-500 mt-0.5">OF 25:00 MIN</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-medium text-zinc-500">Round 2 of 4</span>
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-zinc-900" />
                <span className="w-2 h-2 rounded-full bg-zinc-900" />
                <span className="w-2 h-2 rounded-full border border-zinc-400" />
                <span className="w-2 h-2 rounded-full border border-zinc-400" />
              </div>
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => {
                  if (isProto) {
                    setRunning(false);
                    setRemSec(25 * 60);
                  }
                }}
                className={`w-10 h-10 rounded-full grid place-items-center cursor-pointer ${boxClass}`}
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => isProto && setRunning((r) => !r)}
                className={`w-14 h-14 rounded-full grid place-items-center shadow-lg cursor-pointer ${primaryBtn}`}
              >
                {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (isProto) {
                    setRunning(false);
                    onNavigate('S3');
                  }
                }}
                className={`px-2.5 h-10 rounded-full text-[10px] font-bold cursor-pointer ${boxClass}`}
              >
                Done
              </button>
            </div>

            <div className="w-full grid grid-cols-2 gap-2">
              <div className={`p-2 rounded-lg text-[9px] ${boxClass}`}>
                <div className="font-bold">Ambient Sound</div>
                <div className="text-zinc-500">Brown noise · Off</div>
              </div>
              <div className="p-2 rounded-lg text-[9px] bg-zinc-200 border border-zinc-900">
                <div className="font-bold">Silence Pings</div>
                <div className="text-zinc-600">DND Active</div>
              </div>
            </div>
          </div>
        )}

        {screenId === 'S6' && (
          <div className="flex-1 flex flex-col gap-2.5 py-1">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold">Schedule</h4>
              <button
                type="button"
                onClick={() => isProto && onNavigate('S4')}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${primaryBtn}`}
              >
                + Add
              </button>
            </div>

            <div className={`p-2.5 rounded-xl ${boxClass}`}>
              <div className="text-[11px] font-bold mb-2">December 2026</div>
              <div className="grid grid-cols-7 gap-1 text-center text-[8px] font-bold text-zinc-500 mb-1">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`}>{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
                  const sel = day === selectedDay;
                  const dot = [4, 8, 12, 16, 21, 22, 24, 26].includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => isProto && setSelectedDay(day)}
                      className={`py-1 rounded-md text-[9px] font-semibold flex flex-col items-center cursor-pointer ${
                        sel ? 'bg-zinc-900 text-white' : 'text-zinc-700'
                      }`}
                    >
                      {day}
                      {dot && <span className={`w-1 h-1 rounded-full ${sel ? 'bg-white' : 'bg-zinc-500'}`} />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-[10px] font-bold text-zinc-500">Agenda · Dec {selectedDay}</div>
            <div className="space-y-1.5">
              {[
                ['08:00', 'Morning Stretch', '15m · Completed'],
                ['19:00', 'DSA Practice — Trees', '25m · Focus'],
                ['20:15', 'System Design Notes', '45m · Exam'],
              ].map(([t, title, meta], i) => (
                <div key={title} className="flex gap-2 items-center">
                  <span className="text-[9px] font-mono text-zinc-500 w-9">{t}</span>
                  <div className={`flex-1 p-2 rounded-lg border-l-4 ${i === 1 ? 'border-l-zinc-900 bg-white border border-zinc-300' : 'border-l-zinc-400 bg-zinc-100'}`}>
                    <div className="text-[10px] font-bold">{title}</div>
                    <div className="text-[9px] text-zinc-500">{meta}</div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => isProto && onNavigate('S4')}
              className="mt-auto py-2 rounded-xl border border-dashed border-zinc-500 text-[10px] font-semibold text-zinc-600 cursor-pointer"
            >
              + Schedule Study Block
            </button>
          </div>
        )}

        {screenId === 'S7' && (
          <div className="flex-1 flex flex-col gap-2.5 py-1">
            <h4 className="text-base font-bold">Progress</h4>

            <div className="p-0.5 rounded-lg bg-zinc-200 grid grid-cols-2">
              {(['week', 'month'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => isProto && setStatsRange(r)}
                  className={`py-1.5 rounded-md text-[10px] font-bold cursor-pointer ${
                    statsRange === r ? 'bg-zinc-900 text-white' : 'text-zinc-600'
                  }`}
                >
                  {r === 'week' ? 'This Week' : 'This Month'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                [statsRange === 'week' ? '9.5h' : '38h', 'Focus'],
                [statsRange === 'week' ? '78%' : '82%', 'Consistent'],
                ['6d', 'Streak'],
              ].map(([val, lbl]) => (
                <div key={lbl} className={`p-2 rounded-xl ${boxClass}`}>
                  <div className="text-sm font-bold font-mono">{val}</div>
                  <div className="text-[9px] text-zinc-500">{lbl}</div>
                </div>
              ))}
            </div>

            <div className="p-2.5 rounded-xl bg-white border border-zinc-300">
              <div className="flex justify-between text-[10px] font-bold mb-2">
                <span>Daily Focus Minutes</span>
                <span className="text-zinc-500">Goal 90m</span>
              </div>
              <div className="h-24 flex items-end justify-between gap-1.5 border-b border-zinc-200 pb-1 relative">
                <div className="absolute inset-x-0 top-6 border-t border-dashed border-zinc-400" />
                {[42, 88, 65, 28, 76, 54, 48].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                    <div
                      className={`w-full rounded-t ${
                        i === 1 ? (isProto ? 'bg-cyan-600' : 'bg-zinc-900') : 'bg-zinc-400'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 text-center text-[8px] font-bold text-zinc-500 pt-1">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`}>{d}</span>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              {[
                ['DSA Practice', 86],
                ['System Design', 64],
                ['Read 20 pages', 92],
              ].map(([name, pct]) => (
                <div key={name as string} className={`p-2 rounded-lg ${boxClass}`}>
                  <div className="flex justify-between text-[10px] font-bold mb-1">
                    <span>{name}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-300 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isProto ? 'bg-cyan-600' : 'bg-zinc-900'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {screenId === 'S8' && (
          <div className="flex-1 flex flex-col gap-2.5 py-1">
            <h4 className="text-base font-bold">Profile</h4>

            <div className={`p-3 rounded-xl flex items-center gap-2.5 ${boxClass}`}>
              <div className="w-10 h-10 rounded-full bg-zinc-300 border border-zinc-500 grid place-items-center text-xs font-bold">
                AR
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold">Ananya Rao</div>
                <div className="text-[9px] text-zinc-500">CS Final Year · 90 min / day</div>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-zinc-200 text-[8px] font-bold">
                  6-day streak
                </span>
              </div>
            </div>

            <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wide mt-1">
              Study Preferences
            </div>
            <div className="rounded-xl border border-zinc-300 divide-y divide-zinc-200 bg-white">
              <div className="px-3 py-2 flex justify-between text-[11px]">
                <span className="font-medium">Default Focus Timer</span>
                <span className="text-zinc-500">25 min ›</span>
              </div>
              <div className="px-3 py-2 flex justify-between text-[11px]">
                <span className="font-medium">Daily Focus Target</span>
                <span className="text-zinc-500">90 min ›</span>
              </div>
            </div>

            <div className="text-[9px] font-bold text-zinc-500 uppercase tracking-wide mt-1">
              Reminders &amp; Quiet Hours
            </div>
            <div className="rounded-xl border border-zinc-300 divide-y divide-zinc-200 bg-white">
              <div className="px-3 py-2 flex justify-between items-center text-[11px]">
                <div>
                  <div className="font-medium">Gentle Daily Nudge</div>
                  <div className="text-[9px] text-zinc-500">7:00 PM check-in</div>
                </div>
                <button
                  type="button"
                  onClick={() => isProto && setReminderOn((v) => !v)}
                  className={`w-8 h-4 rounded-full p-0.5 cursor-pointer ${
                    reminderOn ? 'bg-zinc-900 flex justify-end' : 'bg-zinc-300 flex justify-start'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-white" />
                </button>
              </div>
              <div className="px-3 py-2 flex justify-between items-center text-[11px]">
                <div>
                  <div className="font-medium">Quiet Hours</div>
                  <div className="text-[9px] text-zinc-500">10:30 PM – 7:00 AM</div>
                </div>
                <button
                  type="button"
                  onClick={() => isProto && setQuietOn((v) => !v)}
                  className={`w-8 h-4 rounded-full p-0.5 cursor-pointer ${
                    quietOn ? 'bg-zinc-900 flex justify-end' : 'bg-zinc-300 flex justify-start'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-white" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-300 divide-y divide-zinc-200 bg-white mt-1">
              <div className="px-3 py-2 flex justify-between text-[11px]">
                <span className="font-medium">Export Study History (CSV)</span>
                <span className="text-zinc-500">›</span>
              </div>
              <button
                type="button"
                onClick={() => isProto && onNavigate('S1')}
                className="w-full px-3 py-2 flex justify-between text-[11px] text-zinc-600 cursor-pointer"
              >
                <span className="font-semibold">Replay Onboarding</span>
                <span className="text-zinc-400">↺</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation on top-level tabs */}
      {['S3', 'S5', 'S6', 'S7', 'S8'].includes(screenId) && renderBottomNav(screenId)}
    </div>
  );
}
