# 01 — Intro Choreography, Clip Curtains & Curved Section Bridges

First-impression cinematic sequences and smooth transitions between full-width sections.

---

## Included Files

### 1. `CinematicIntro.tsx`
4-stage timed fullscreen opening choreography (`~2.35s` total, skippable anytime via `Skip Intro →`):
1. **Stage 1 (`grid`)**: Scramble letter-grid decoding (`SOHAM · GAIKWAD / AI · ML · SYSTEMS`).
2. **Stage 2 (`rapid`)**: Rapid-fire shutter image reel (`RAPID_IMAGES`) with preloaded `new Image()` cache so zero flicker occurs.
3. **Stage 3 (`cut`)**: Neon razor horizontal slash followed by the **`SG`** monogram slicing diagonally apart (`clipPath: inset(0 0 50% 0)` + `inset(50% 0 0 0)`).
4. **Stage 4 (`curtain`)**: Split upper & lower midnight-navy curtains parting smoothly while a live `000%–100%` boot counter finishes.

**Required CSS**: `.neon-stroke-pink`, `.neon-stroke-cyan` from `00-core-hooks-and-styles/styles/motion-tokens.css`.  
**Props**:
- `active: boolean`
- `onComplete: () => void`

### 2. `CurtainReveal.tsx`
Viewport-triggered clip-path + vertical reveal wrapper. Once the entrance animation finishes (`onAnimationComplete`), `settled` switches to render a plain `<div>` with no lingering `transform` or `clipPath` (preventing `position: fixed` or `sticky` breaking inside child sections).

**Props**: `children`, `className?: string`, `delay?: number`.

### 3. `SectionWaveBridge.tsx`
Scroll-linked vector curve + glowing accent trace linking two sections with different background hex values. Uses `useScroll` + `useTransform` on the SVG container for smooth horizontal wave drift while scrolling.

**Props**:
- `topColor: string` (hex color of preceding section)
- `bottomColor: string` (hex color of following section)
- `accentColor?: string` (stroke tint, default `#22d3ee`)
- `flip?: boolean` (mirrors the wave direction)

---

## Pair With Root Portfolio Zoom
In `App.tsx`, `<motion.main>` animates from `scale: 0.93, opacity: 0.65` to `scale: 1, opacity: 1` as `CinematicIntro` finishes, clearing `transform: 'none'` once settled so sticky sections keep working cleanly.
