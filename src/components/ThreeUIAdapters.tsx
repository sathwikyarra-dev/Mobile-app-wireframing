import React, { useEffect, useRef, useState, Suspense, lazy } from 'react';

const LazyConstellationField = lazy(() =>
  import('@designcodeio/threeui').then((m) => ({ default: m.ConstellationField })),
);
const LazyDiagnosticsPanel = lazy(() =>
  import('@designcodeio/threeui').then((m) => ({ default: m.DiagnosticsPanel })),
);
const LazyWireframeForms = lazy(() =>
  import('@designcodeio/threeui').then((m) => ({ default: m.WireframeForms })),
);
const LazyTopoField = lazy(() =>
  import('@designcodeio/threeui').then((m) => ({ default: m.TopoField })),
);

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

class ThreeErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function ViewportLazyScene({
  children,
  fallback,
  className = '',
}: {
  children: React.ReactNode;
  fallback: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`threeui-mount ${className}`}>
      {reduced || !inView ? (
        fallback
      ) : (
        <ThreeErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>{children}</Suspense>
        </ThreeErrorBoundary>
      )}
    </div>
  );
}

export function HeroShaderCanvas({ mode }: { mode: 'dark' | 'light' }) {
  const fallback = (
    <div
      className="w-full h-full blueprint-grid"
      style={{
        background:
          mode === 'dark'
            ? 'radial-gradient(circle at 50% 35%, rgba(34,211,238,0.12), transparent 55%)'
            : 'radial-gradient(circle at 50% 35%, rgba(8,145,178,0.12), transparent 55%)',
      }}
    />
  );

  return (
    <ViewportLazyScene fallback={fallback} className="w-full h-full">
      <LazyConstellationField
        variant="constellation-field"
        mode={mode}
        speed={0.55}
        opacity={mode === 'dark' ? 0.65 : 0.42}
        className="w-full h-full"
      />
    </ViewportLazyScene>
  );
}

export function StudioDiagnosticsWidget({ mode }: { mode: 'dark' | 'light' }) {
  const fallback = (
    <div className="w-full h-full blueprint-grid-fine flex items-center justify-center font-mono-spec text-xs text-[var(--studio-subtle)]">
      TELEMETRY · 94% TASK SCORE
    </div>
  );
  return (
    <ViewportLazyScene fallback={fallback} className="w-full h-full rounded-xl">
      <LazyDiagnosticsPanel variant="layers" mode={mode} speed={0.7} className="w-full h-full" />
    </ViewportLazyScene>
  );
}

export function StudioWireframeFormsWidget({ mode }: { mode: 'dark' | 'light' }) {
  const fallback = (
    <div className="w-full h-full blueprint-grid-fine flex items-center justify-center font-mono-spec text-[11px] text-[var(--studio-subtle)]">
      THREEUI · WIREFRAME FORM MESH
    </div>
  );
  return (
    <ViewportLazyScene fallback={fallback} className="w-full h-full rounded-xl">
      <LazyWireframeForms mode={mode} speed={0.6} className="w-full h-full" />
    </ViewportLazyScene>
  );
}

export function StudioTopoAccent({ mode }: { mode: 'dark' | 'light' }) {
  const fallback = <div className="w-full h-full blueprint-grid" />;
  return (
    <ViewportLazyScene fallback={fallback} className="w-full h-full">
      <LazyTopoField mode={mode} speed={0.45} opacity={mode === 'dark' ? 0.35 : 0.22} className="w-full h-full" />
    </ViewportLazyScene>
  );
}
