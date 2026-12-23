import { useId } from 'react';
import { motion } from 'framer-motion';

export function WireCraftLogo({
  size = 32,
  animated = false,
  wordmark = false,
  className = '',
}: {
  size?: number;
  animated?: boolean;
  wordmark?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `wc-logo-grad-${uid}`;
  const glowId = `wc-logo-glow-${uid}`;

  const mark = (
    <motion.div
      whileHover={{ rotate: 6, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      style={{ width: size, height: size }}
      className="relative shrink-0 group"
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className="w-full h-full overflow-visible"
        aria-label="WireCraft Studio Logo"
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle radial ambient glow */}
        <circle cx="32" cy="32" r="28" fill={`url(#${glowId})`} opacity={animated ? 0.9 : 0.45} />

        {/* Chamfered outer container */}
        <motion.path
          d="M16 3 H48 L61 16 V48 L48 61 H16 L3 48 V16 Z"
          fill="rgba(9,9,11,0.9)"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeOpacity="0.65"
          initial={animated ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Isometric Wireframe Cube */}
        <motion.path
          d="M32 11 L51 22 V42 L32 53 L13 42 V22 Z"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.75"
          strokeLinejoin="round"
          initial={animated ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: animated ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Isometric inner axes */}
        <motion.path
          d="M32 11 V32 M32 32 L51 22 M32 32 L13 22 M32 32 V53"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.3"
          strokeOpacity="0.62"
          initial={animated ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, delay: animated ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Internal mobile frame proportion line */}
        <motion.rect
          x="25"
          y="21"
          width="14"
          height="22"
          rx="3"
          fill="none"
          stroke="#f4f4f5"
          strokeWidth="1.2"
          strokeOpacity="0.9"
          initial={animated ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 0.92 }}
          transition={{ duration: 0.6, delay: animated ? 0.48 : 0 }}
        />
        <line x1="29" y1="39.5" x2="35" y2="39.5" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" />

        {/* Bezier Anchor Nodes at Vertices */}
        {[
          [32, 11, '#22d3ee'],
          [51, 22, '#38bdf8'],
          [13, 22, '#38bdf8'],
          [51, 42, '#818cf8'],
          [13, 42, '#818cf8'],
          [32, 53, '#6366f1'],
        ].map(([cx, cy, color], idx) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx as number}
            cy={cy as number}
            r="2.3"
            fill={color as string}
            className="transition-transform group-hover:scale-125"
            initial={animated ? { scale: 0, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: animated ? 0.55 + idx * 0.05 : 0 }}
          />
        ))}
      </svg>
    </motion.div>
  );

  if (!wordmark) return <div className={className}>{mark}</div>;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      <div className="flex items-center gap-1.5 leading-none">
        <span className="font-display font-bold text-sm sm:text-[15px] tracking-[-0.03em]">
          WireCraft
        </span>
        <span className="hidden md:inline-block font-mono-spec text-[9px] font-semibold tracking-[0.12em] px-1.5 py-0.5 rounded border border-cyan-400/35 bg-cyan-400/10 text-cyan-400">
          STUDIO v3
        </span>
      </div>
    </div>
  );
}
