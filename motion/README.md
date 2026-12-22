# Soham Gaikwad — Complete Motion, 3D, Shader & Interaction Vault (`motion/`)

Self-contained archive of **every animation, WebGL2 shader, HTML5 Canvas effect, GSAP ScrollTrigger choreography, Motion transition, CSS keyframe, SVG vector emblem, hook, and showcase visual asset** built for Soham Gaikwad's AI/ML & Systems Portfolio (`v2.0.0`).

Designed as a modular reuse library: every subfolder holds the working TSX/CSS/SVG/image files alongside its own dedicated `README.md` explaining dependencies, props, copy-paste usage, reduced-motion behavior, and licenses.

---

## Directory Map

| Folder | Motion Family | Key Modules | Dedicated README |
| :--- | :--- | :--- | :--- |
| `00-core-hooks-and-styles/` | Media hooks, CSS keyframes, Neon strokes, SG SVG mark | `useMediaPreferences.ts`, `motion-tokens.css`, `SGLogoMark.tsx`, `BrandIcons.tsx` | [README.md](./00-core-hooks-and-styles/README.md) |
| `01-intro-and-curtains/` | Boot intro, Logo cut reveal, Clip curtains, Curved bridges | `CinematicIntro.tsx`, `CurtainReveal.tsx`, `SectionWaveBridge.tsx` | [README.md](./01-intro-and-curtains/README.md) |
| `02-scroll-choreography/` | Smooth scroll, Parallax stages, L-to-R / R-to-L tracks, Spines | `LenisGsapSetup.tsx`, `ScrollProgress.tsx`, `ScrollFlowTracks.tsx`, `StickyScrollPhaseStage.tsx`, `TimelineAlternatingPattern.tsx` | [README.md](./02-scroll-choreography/README.md) |
| `03-gsap-proximity-and-interactions/` | Pointer distance scaling, Magnetic CTAs, 3D tilt, AR cursor | `ProximityScaleGrid.tsx`, `MagneticButton.tsx`, `SpotlightCard.tsx`, `JarvisCursorHUD.tsx` | [README.md](./03-gsap-proximity-and-interactions/README.md) |
| `04-typography-and-counters/` | Masked word reveal, Neon sparkling titles, Stat counters | `SplitText.tsx`, `NeonHeadline.tsx`, `AnimatedCounter.tsx` | [README.md](./04-typography-and-counters/README.md) |
| `05-webgl-shaders-and-canvas/` | WebGL2 procedural shaders & 60 FPS Canvas particle skies | `NeonRainCanvas.tsx`, `AnchorWaveCanvas.tsx`, `ConnectedNodesCanvas.tsx`, `SectionWebGLBackdrop.tsx`, `shaders/*` | [README.md](./05-webgl-shaders-and-canvas/README.md) |
| `06-3d-cards-decks-and-telemetry/` | Holo flip card, Fanned deck, 3D Cube, Equalizer, CAD tracer | `EngineerPassCard.tsx`, `FannedDeckCarousel.tsx`, `HoloCubeAndTelemetry.tsx`, `ArchitectureDiagram.tsx` | [README.md](./06-3d-cards-decks-and-telemetry/README.md) |
| `07-showcase-assets/` | Rapid intro frames, SG emblem SVGs, OG card, sample portrait | `favicon.svg`, `og-preview.svg`, `me.jpeg`, certificates & rank proof | [README.md](./07-showcase-assets/README.md) |

---

## Core Tech Stack & Zero-Cost Dependencies

Install these open-source packages in any React + TypeScript + Tailwind CSS project to reuse everything here without paid APIs or subscriptions:

```bash
npm install motion gsap lenis lucide-react
```

- **`motion`** (`^15.x`) — Spring physics, `AnimatePresence`, `useScroll`, `useTransform`, drag gestures.
- **`gsap`** (`^3.x`) — `ScrollTrigger` scrubbed horizontal tracks, vertical timeline spine draw, `Math.hypot` + `mapRange` Proximity Scale Grids, native grid stagger click ripples.
- **`lenis`** (`^1.3.x`) — Silky smooth wheel scrolling synced to `gsap.ticker`.
- **WebGL2 + HTML5 2D Canvas** — Pure zero-dependency procedural shaders (`LineSpiral`, `NeonGlyphs`, `GhostFibers`) and particle engines (`NeonRainCanvas`, `AnchorWaveCanvas`, `ConnectedNodesCanvas`).

---

## Licensing Summary

| Source / Author | Files | License & Notes |
| :--- | :--- | :--- |
| Custom Engineering (Portfolio original) | All components in `00`–`04`, `06`, Canvas waves/rain, SVG marks | Original portfolio code; free to reuse cleanly across personal projects. |
| React Bits (`https://reactbits.dev`) | `05-webgl-shaders-and-canvas/shaders/{LineSpiral,NeonGlyphs,GhostFibers}.tsx` | **MIT + Commons Clause License Condition v1.0** (Copyright (c) 2026 David Haz). Permitted inside apps/websites; **do not redistribute as a standalone UI library**. Keep attribution headers intact. |
| GSAP (`https://gsap.com`) | `ProximityScaleGrid`, `ScrollFlowTracks`, `TimelineAlternatingPattern`, `LenisGsapSetup` | GSAP standard no-charge license for permitted sites/apps; check GSAP terms before commercial resale templates. |

---

## Global Reduced-Motion & Performance Contract

Every module honors OS accessibility preferences (`prefers-reduced-motion: reduce`) via `useReducedMotion()`, pauses or unmounts offscreen `<canvas>` / WebGL2 scenes via `IntersectionObserver`, and wraps `<App />` in `<MotionConfig reducedMotion="user">`.
