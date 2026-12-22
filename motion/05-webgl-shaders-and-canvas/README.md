# 05 — WebGL2 Shaders & HTML5 2D Canvas Ambient Engines

GPU-accelerated WebGL2 background shaders and 60 FPS Canvas particle simulations engineered with automatic offscreen pausing, mobile graceful degradation, and reduced-motion safety.

---

## Included Files

### 1. HTML5 2D Canvas Systems
- **`NeonRainCanvas.tsx`**: NightShift-inspired multicolor slanted neon rain rendered on a fullscreen fixed `<canvas>` (`pointer-events-none`) visible cleanly across both dark (`#050814`) and light (`CaseStudyModal` / off-white) areas. Includes pointer wind drift parallax (`mousemove`), surface spark splashes, tab-visibility pause, and reduced particle count on mobile (`55` vs `115`).
- **`AnchorWaveCanvas.tsx`**: Anchor-AI cascading depth particle horizon wave (`cols × rows` sine/cosine 3D perspective field) pausing automatically via `IntersectionObserver` when scrolled out of view.
- **`ConnectedNodesCanvas.tsx`**: Lightweight 26-node kinetic constellation mesh connecting nearby vertices dynamically (`Math.hypot < maxLinkDist`), extracted from the Contact section.

### 2. Lazy WebGL2 Backdrops (`SectionWebGLBackdrop.tsx` + `shaders/`)
- **`SectionWebGLBackdrop.tsx`**: Smart orchestrator that:
  1. Lazy-loads shader chunks (`React.lazy` + `Suspense`) only when `nearViewport` (`rootMargin: '220px'`) is `true`.
  2. Pauses shader animation (`paused={!activeInView}`) when offscreen.
  3. Wraps shaders in `WebGLErrorBoundary` + edge gradient masks (`mask-image`).
  4. Renders lightweight CSS radial gradients instead of WebGL on mobile (`<768px`) or `prefers-reduced-motion` so battery and frame rates stay optimal.
- **`shaders/LineSpiral.tsx`**: Multi-layer twisted spiral lines with mipmap bloom & click bursts.
- **`shaders/NeonGlyphs.tsx`**: 3D perspective raining character matrix with chromatic aberration & mouse light.
- **`shaders/GhostFibers.tsx`**: Volumetric depth-of-field flowing fiber tendrils with hover focus/parting.

---

## License Attribution (IMPORTANT)
`shaders/LineSpiral.tsx`, `shaders/NeonGlyphs.tsx`, and `shaders/GhostFibers.tsx` are sourced from **React Bits** (`https://reactbits.dev`) under the **MIT + Commons Clause License Condition v1.0** (Copyright (c) 2026 David Haz).  
- **Allowed**: Using inside your websites, portfolios, and web applications.  
- **Restricted**: Do not redistribute or package them as a standalone component library. Keep original copyright headers intact.
