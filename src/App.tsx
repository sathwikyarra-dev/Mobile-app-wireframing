import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { LaunchIntro } from './components/LaunchIntro';
import { WireCraftLogo } from './components/WireCraftLogo';
import { StudioNav, type StudioTab } from './components/StudioNav';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { ResearchModule } from './components/ResearchModule';
import { PersonasModule } from './components/PersonasModule';
import { UserFlowsModule } from './components/UserFlowsModule';
import { WireframesModule, type WorkbenchViewMode } from './components/WireframesModule';
import { DesignThinkingModule } from './components/DesignThinkingModule';
import { DesignSystemModule } from './components/DesignSystemModule';
import {
  loadCritiqueComments,
  saveCritiqueComments,
  type CritiqueComment,
} from './components/CommentPins';
import { ACCENT_PRESETS, type AccentPreset } from './data/studioV3Data';
import { PROJECT_CONFIG, type WireframeScreenId } from './data/uxCaseStudy';

const ACCENT_STORAGE_KEY = 'wirecraft_accent_preset_v3';

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [accent, setAccent] = useState<AccentPreset>(() => {
    try {
      const saved = localStorage.getItem(ACCENT_STORAGE_KEY);
      return ACCENT_PRESETS.find((p) => p.id === saved) ?? ACCENT_PRESETS[0];
    } catch {
      return ACCENT_PRESETS[0];
    }
  });
  const [activeTab, setActiveTab] = useState<StudioTab>('research');
  const [xray, setXray] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedScreenId, setSelectedScreenId] = useState<WireframeScreenId>('S3');
  const [wfViewMode, setWfViewMode] = useState<WorkbenchViewMode>('redline');
  const [commentMode, setCommentMode] = useState(false);
  const [comments, setComments] = useState<CritiqueComment[]>(() => loadCritiqueComments());
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Sync live accent token preset into CSS custom properties
  useEffect(() => {
    document.documentElement.style.setProperty('--studio-accent', accent.primary);
    document.documentElement.style.setProperty('--studio-accent-2', accent.secondary);
    document.documentElement.style.setProperty('--studio-glow', accent.glow);
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, accent.id);
    } catch {
      // ignore
    }
  }, [accent]);

  useEffect(() => {
    saveCritiqueComments(comments);
  }, [comments]);

  // Global shortcuts: Cmd/Ctrl+K Command Palette, C Comment Mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (!typing && !e.metaKey && !e.ctrlKey && e.key.toLowerCase() === 'c') {
        setCommentMode((v) => {
          const next = !v;
          setToastMsg(next ? 'Comment Mode Active — Click a wireframe frame to pin' : 'Comment Mode Off');
          window.setTimeout(() => setToastMsg(null), 2200);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Cursor-reactive hairline border spotlight (throttled via rAF)
  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const card = (e.target as HTMLElement | null)?.closest('.spotlight-card') as HTMLElement | null;
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        }
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  const scrollToWorkspace = () => {
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectTab = (tab: StudioTab) => {
    setActiveTab(tab);
    scrollToWorkspace();
  };

  const handleJumpToScreen = (screenId: WireframeScreenId) => {
    setSelectedScreenId(screenId);
    setActiveTab('wireframes');
    scrollToWorkspace();
    notify(`Focused wireframe ${screenId}`);
  };

  const handleSelectAccent = (preset: AccentPreset) => {
    setAccent(preset);
    notify(`Applied ${preset.name} accent token`);
  };

  const handleAddComment = (payload: Omit<CritiqueComment, 'id' | 'createdAt' | 'resolved'>) => {
    setComments((prev) => [
      {
        ...payload,
        id: 'c-' + Date.now(),
        resolved: false,
        createdAt: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      },
      ...prev,
    ]);
  };

  const handleToggleCommentResolved = (id: string) => {
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, resolved: !c.resolved } : c)));
  };

  const handleDeleteComment = (id: string) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
    notify('Removed critique pin');
  };

  return (
    <div
      className={`min-h-screen blueprint-grid ${xray ? 'xray-active' : ''}`}
      style={{ backgroundColor: 'var(--studio-bg)', color: 'var(--studio-ink)' }}
    >
      {/* 3.0s Pre-Launch Video / Procedural Gate */}
      <LaunchIntro open={introOpen} onComplete={() => setIntroOpen(false)} />

      {/* Top Blueprint Scroll Progress Rail */}
      <motion.div
        style={{
          scaleX: smoothProgress,
          transformOrigin: '0% 50%',
          background: `linear-gradient(90deg, ${accent.primary}, ${accent.secondary})`,
        }}
        className="fixed top-0 inset-x-0 h-[2px] z-[95] no-print"
      />

      {/* Floating Animated Top Dock (No Export Button) */}
      <StudioNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        theme={theme}
        accent={accent}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        xray={xray}
        onToggleXray={() => {
          setXray((x) => !x);
          notify(!xray ? 'X-Ray Spec Outlines Enabled' : 'X-Ray Spec Outlines Off');
        }}
        onOpenPalette={() => setPaletteOpen(true)}
        onReplayIntro={() => setIntroOpen(true)}
      />

      {/* Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        xray={xray}
        heatmap={wfViewMode === 'heatmap'}
        commentMode={commentMode}
        onSelectTab={handleSelectTab}
        onSelectScreen={handleJumpToScreen}
        onSelectAccent={handleSelectAccent}
        onToggleXray={() => setXray((x) => !x)}
        onToggleHeatmap={() => {
          setActiveTab('wireframes');
          setWfViewMode((m) => (m === 'heatmap' ? 'redline' : 'heatmap'));
          scrollToWorkspace();
        }}
        onToggleComments={() => {
          setActiveTab('wireframes');
          setCommentMode((v) => !v);
          scrollToWorkspace();
        }}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onReplayIntro={() => setIntroOpen(true)}
      />

      {/* Hero with ThreeUI Constellation Field & 3D Wireframe Ribbon */}
      <HeroSection
        theme={theme}
        accent={accent}
        onLaunchWorkbench={() => handleSelectTab('wireframes')}
        onOpenTokens={() => handleSelectTab('tokens')}
        onToggleXray={() => setXray((x) => !x)}
        xray={xray}
        onPickScreen={handleJumpToScreen}
      />

      <main id="workspace" className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-20 scroll-mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            {activeTab === 'research' && <ResearchModule theme={theme} />}
            {activeTab === 'personas' && <PersonasModule />}
            {activeTab === 'flows' && <UserFlowsModule onJumpToScreen={handleJumpToScreen} />}
            {activeTab === 'wireframes' && (
              <WireframesModule
                theme={theme}
                selectedScreenId={selectedScreenId}
                onSelectScreen={setSelectedScreenId}
                viewMode={wfViewMode}
                onChangeViewMode={setWfViewMode}
                commentMode={commentMode}
                onToggleCommentMode={() => setCommentMode((v) => !v)}
                comments={comments}
                onAddComment={handleAddComment}
                onToggleCommentResolved={handleToggleCommentResolved}
                onDeleteComment={handleDeleteComment}
                onNotify={notify}
              />
            )}
            {activeTab === 'thinking' && <DesignThinkingModule theme={theme} />}
            {activeTab === 'tokens' && (
              <DesignSystemModule accent={accent} onSelectAccent={handleSelectAccent} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className="border-t px-6 py-8 font-mono-spec text-[11px] no-print"
        style={{ borderColor: 'var(--studio-border)', color: 'var(--studio-subtle)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <WireCraftLogo size={24} />
            <span>
              {PROJECT_CONFIG.studioName} v3.0 · {PROJECT_CONFIG.appName} ({PROJECT_CONFIG.internshipDomain})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hover:text-cyan-400 cursor-pointer"
            >
              ⌘K Commands
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => handleSelectTab('tokens')}
              className="hover:text-cyan-400 cursor-pointer"
            >
              Accent: {accent.name}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setIntroOpen(true)}
              className="inline-flex items-center gap-1 hover:text-cyan-400 cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Replay Intro
            </button>
          </div>
        </div>
      </footer>

      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[105] px-4 py-2 rounded-full text-zinc-950 font-mono-spec text-xs font-bold shadow-2xl no-print"
            style={{ background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})` }}
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
