import { Check, MessageSquare, Trash2, RotateCcw } from 'lucide-react';
import type { WireframeScreenId } from '../data/uxCaseStudy';

export interface CritiqueComment {
  id: string;
  screenId: WireframeScreenId;
  x: number; // %
  y: number; // %
  author: string;
  text: string;
  resolved: boolean;
  createdAt: string;
  isUserAdded?: boolean;
}

export const COMMENTS_STORAGE_KEY = 'wirecraft_critique_comments_v2';

export function loadCritiqueComments(): CritiqueComment[] {
  try {
    const raw = localStorage.getItem(COMMENTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [
    {
      id: 'c-s3-1',
      screenId: 'S3',
      x: 80,
      y: 44,
      author: 'Mentor Review',
      text: 'Inline play button reduced task T3 from 5s down to 3s. Keep 44×44 touch area clear.',
      resolved: false,
      createdAt: 'Initial Audit',
    },
    {
      id: 'c-s5-1',
      screenId: 'S5',
      x: 24,
      y: 70,
      author: 'Usability Tester P04',
      text: 'Moving Reset left with muted fill eliminated accidental early-session resets.',
      resolved: true,
      createdAt: 'Round 1 Fix',
    },
    {
      id: 'c-s7-1',
      screenId: 'S7',
      x: 72,
      y: 42,
      author: 'Mentor Review',
      text: 'Consider adding a tiny "90m" pill right on the dashed goal line for faster first glance.',
      resolved: false,
      createdAt: 'Open Idea',
    },
  ];
}

export function saveCritiqueComments(comments: CritiqueComment[]) {
  try {
    localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
  } catch {
    // ignore
  }
}

export function CommentPinLayer({
  comments,
  selectedCommentId,
  onSelectComment,
  commentMode,
  onDropPin,
}: {
  comments: CritiqueComment[];
  selectedCommentId: string | null;
  onSelectComment: (id: string) => void;
  commentMode: boolean;
  onDropPin: (x: number, y: number) => void;
}) {
  return (
    <div
      className={`absolute inset-0 z-20 ${
        commentMode ? 'cursor-crosshair bg-indigo-500/5' : 'pointer-events-none'
      }`}
      onClick={(e) => {
        if (!commentMode) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(10, Math.min(90, ((e.clientY - rect.top) / rect.height) * 100));
        onDropPin(x, y);
      }}
    >
      {commentMode && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-indigo-500 text-white font-mono-spec text-[9px] font-bold shadow-lg pointer-events-none whitespace-nowrap">
          CLICK FRAME TO DROP COMMENT PIN
        </div>
      )}

      {comments.map((c, idx) => {
        const active = c.id === selectedCommentId;
        return (
          <button
            key={c.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectComment(c.id);
            }}
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
            className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full rounded-bl-sm font-mono-spec text-[10px] font-bold flex items-center justify-center shadow-lg transition-transform cursor-pointer ${
              c.resolved
                ? 'bg-emerald-500 text-zinc-950 opacity-75'
                : active
                  ? 'bg-indigo-500 text-white scale-125 ring-4 ring-indigo-500/35'
                  : 'bg-zinc-950 text-indigo-300 border border-indigo-400'
            }`}
            title={`${c.author}: ${c.text}`}
          >
            {c.resolved ? <Check className="w-3 h-3" /> : idx + 1}
          </button>
        );
      })}
    </div>
  );
}

export function CommentThreadList({
  comments,
  selectedCommentId,
  onSelectComment,
  onToggleResolved,
  onDelete,
}: {
  comments: CritiqueComment[];
  selectedCommentId: string | null;
  onSelectComment: (id: string) => void;
  onToggleResolved: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  if (comments.length === 0) {
    return (
      <div
        className="rounded-xl p-3 border border-dashed text-center text-[11px]"
        style={{ borderColor: 'var(--studio-border-strong)', color: 'var(--studio-subtle)' }}
      >
        <MessageSquare className="w-4 h-4 mx-auto mb-1 opacity-60" />
        No critique pins on this screen yet. Toggle <strong>Comment Mode (C)</strong> and click anywhere on the wireframe.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {comments.map((c, idx) => {
        const active = c.id === selectedCommentId;
        return (
          <div
            key={c.id}
            onClick={() => onSelectComment(c.id)}
            className={`rounded-xl p-3 border transition-colors cursor-pointer ${
              active
                ? 'border-indigo-400 bg-indigo-500/10'
                : 'border-[var(--studio-border)] bg-[var(--studio-surface-2)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-5 h-5 rounded-full font-mono-spec text-[9px] font-bold grid place-items-center shrink-0 ${
                    c.resolved ? 'bg-emerald-500 text-zinc-950' : 'bg-indigo-500 text-white'
                  }`}
                >
                  {c.resolved ? '✓' : idx + 1}
                </span>
                <span className="text-[11px] font-bold truncate">{c.author}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleResolved(c.id);
                  }}
                  title={c.resolved ? 'Reopen thread' : 'Mark resolved'}
                  className={`p-1 rounded-md border text-[9px] cursor-pointer ${
                    c.resolved
                      ? 'border-emerald-400/50 text-emerald-400'
                      : 'border-[var(--studio-border)] text-[var(--studio-subtle)] hover:text-emerald-400'
                  }`}
                >
                  {c.resolved ? <RotateCcw className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                </button>
                {c.isUserAdded && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(c.id);
                    }}
                    title="Delete comment"
                    className="p-1 rounded-md border border-[var(--studio-border)] text-[var(--studio-subtle)] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
            <p
              className={`text-[11px] mt-1.5 leading-relaxed ${
                c.resolved ? 'line-through opacity-60' : ''
              }`}
              style={{ color: 'var(--studio-muted)' }}
            >
              {c.text}
            </p>
            <div className="font-mono-spec text-[9px] mt-1.5" style={{ color: 'var(--studio-subtle)' }}>
              {c.createdAt} · ({Math.round(c.x)}%, {Math.round(c.y)}%)
            </div>
          </div>
        );
      })}
    </div>
  );
}
