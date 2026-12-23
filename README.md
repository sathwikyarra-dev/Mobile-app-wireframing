# WireCraft Studio — Mobile App Wireframing & UX Design Studio (ThreeUI Edition)

A portfolio-grade **React + Vite + Tailwind CSS + Framer Motion + `@designcodeio/threeui`** studio showcasing a complete Mobile App Wireframing & Early-Stage UX Planning workflow for **FocusFlow** (AI-Assisted Habit & Study Planner).

## Quick Start

```bash
npm install
npm run dev     # Start dev server
npm run build   # Type-check & build production bundle
npm run preview # Preview production build
```

## Architecture

- **`src/data/uxCaseStudy.ts`** — Single swappable config containing project metadata, research metrics, quotes, HMW statements, competitive matrix, 3 personas + empathy maps, 3 user flows, 8 wireframe screens + spec pins, 5 Design Thinking stages, and usability benchmarks.
- **`src/components/ThreeUIAdapters.tsx`** — Lazy-loaded, viewport-paused, error-bounded wrappers around real `@designcodeio/threeui` components (`ConstellationField`, `DiagnosticsPanel`, `WireframeForms`, `TopoField`) with `prefers-reduced-motion` fallbacks.
- **`src/components/IntroReveal.tsx`** — 1.45s architectural grid intro reveal.
- **`src/components/StudioNav.tsx`** — Floating Animated Top Dock with dark/light toggle, X-Ray spec outlines toggle, and export shortcut.
- **`src/components/HeroSection.tsx`** — ThreeUI WebGL shader hero + mouse-parallax 3D perspective wireframe ribbon + glass/shader CTAs.
- **`src/components/ResearchModule.tsx`** — Module 01: Bento dashboard, radial gauges, interactive insight filters, quotes, HMW statements, competitive gap matrix, and ThreeUI Diagnostics widget.
- **`src/components/PersonasModule.tsx`** — Module 02: 3 interactive persona cards with flip panel toggling Empathy Map (Says/Thinks/Does/Feels) and Goals vs. Frustrations.
- **`src/components/UserFlowsModule.tsx`** — Module 03: Zoomable, pannable FigJam-style node graph across 3 journeys with animated SVG connectors; clicking any screen node jumps directly to its wireframe in Module 04.
- **`src/components/WireframeScreens.tsx` & `WireframesModule.tsx`** — Module 04: 8 mobile wireframe frames with instant switcher between **Lo-Fi Blueprint**, **Annotated Spec**, and **Clickable Prototype** modes, plus single-device inspector vs. 8-screen Bird's-Eye Grid.
- **`src/components/DesignThinkingModule.tsx`** — Module 05: Interactive 5-stage Design Thinking stepper with before/after feedback pivots, usability benchmarks, and One-Click Export (`.md`, `.json`, Print/PDF).
