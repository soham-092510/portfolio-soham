# 02 — Scroll Choreography & Scrollytelling

Scroll-linked navigation indicators, dual-direction Prolio/GAVS hackathon tracks, sticky 3-phase storytelling, Lenis + GSAP synchronization, and alternating center-spine timelines.

---

## Included Files

### 1. `LenisGsapSetup.tsx` (`useLenisGsap`)
Smooth wheel scrolling via `Lenis` wired directly to `ScrollTrigger.update` and `gsap.ticker`, exposing `scrollTo(id, offset)` and clean pause control while fullscreen modals/intros are open.

### 2. `ScrollProgress.tsx`
Fixed `2px` top reading-progress bar backed by `useScroll` + `useSpring`. Automatically unmounts when `useReducedMotion()` is enabled.

### 3. `ScrollFlowTracks.tsx`
Dual-row horizontal scrub marquee inspired by Prolio and TheGavsHackathon:
- **Row 1**: Moves **Left → Right** (`x: -160 → 90`) on downward scroll.
- **Row 2**: Moves **Right → Left** (`x: 140 → -110`) on downward scroll.
- Uses GSAP `ScrollTrigger` (`scrub: 0.65`), edge gradient masks, and clickable telemetry chips.

### 4. `StickyScrollPhaseStage.tsx`
Sticky 3-phase Hero scrollytelling container (`lg:h-[165vh]` + `lg:sticky lg:top-0 lg:h-screen`) with scroll-progress phase switching (`rAF`-throttled) and desktop ambient glow Y-parallax (`useScroll` + `useTransform`).

### 5. `TimelineAlternatingPattern.tsx`
Interactive timeline engine featuring:
- GSAP `ScrollTrigger` vertical center rail (`scaleY: 0 → 1`, `scrub: 0.4`) on desktop + left-aligned rail on mobile.
- Even cards slide **Left → Center**, odd cards slide **Right → Center** (`±48px` desktop / `±20px` mobile).
- `AnimatePresence` smooth accordion height expansion for milestone highlights.

---

## Important Layout Note
Always use `overflow-x-clip` (never `overflow-x-hidden`) on parent containers of sticky scroll stages, otherwise `position: sticky` stops sticking in modern browsers.
