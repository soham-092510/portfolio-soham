# 00 — Core Hooks, CSS Tokens & Custom SVG Brand Marks

Foundational hooks, keyframe utilities, neon glow tubes, tactile 3D keycap styles, and vector brand marks required by the other `motion/` modules.

---

## Included Files

### 1. `hooks/useMediaPreferences.ts`
- **`useReducedMotion()`**: Subscribes to `(prefers-reduced-motion: reduce)`. Used by every animation module to cleanly disable parallax, WebGL shaders, loop particles, and rapid flashes.
- **`useIsMobile(breakpoint = 768)`**: Reactive viewport width listener for mobile-adapted layouts, touch guards, and lower canvas particle budgets.

### 2. `styles/motion-tokens.css` & `styles/full-index.css`
Import `motion-tokens.css` into your main CSS entrypoint (`index.css` / `globals.css`) for:
- **Neon Tube Text**: `.neon-stroke-pink`, `.neon-stroke-cyan`, `.neon-stroke-violet`, `.neon-stroke-emerald`, `.neon-stroke-amber`
- **Animated Multicolor Shimmer & Flicker**: `.neon-text-shimmer`, `.neon-flicker`
- **Sparkle Particle Keyframe**: `.neon-sparkle-star` (consumed by `NeonHeadline.tsx`)
- **Tactile 3D Mechanical Keycaps**: `.keycap-3d`, `.keycap-3d.is-active`
- **SVG Architecture & Circuit Pulses**: `.arch-edge-animated` (dashed edge flow) and `.cpu-pulse` (`offset-distance` path travel)
- **AR HUD Spin & Scanlines**: `.holo-scanline`, `.ar-spin-slow`, `.ar-spin-reverse`
- **Reduced Motion Override**: `@media (prefers-reduced-motion: reduce)` safeguard

> `full-index.css` contains the entire Tailwind v4 + font + scrollbar theme sheet from the live portfolio for reference.

### 3. `components/SGLogoMark.tsx` & `components/BrandIcons.tsx`
- **`SGLogoMark`**: Custom geometric vector monogram (`S` in neon pink gradient + `G` in cyan/violet gradient + subtle razor-cut glint line matching `CinematicIntro`). Uses React `useId()` so multiple instances never collide on gradient IDs.
- **`BrandIcons`**: Crisp inline SVG social icons (`GitHubIcon`, `LinkedInIcon`).

---

## Quick Reuse Recipe

```tsx
import '@import "./styles/motion-tokens.css"'; // or import in main.tsx
import { SGLogoMark } from './components/SGLogoMark';
import { useReducedMotion, useIsMobile } from './hooks/useMediaPreferences';

export function HeaderLogo() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile(640);
  return <SGLogoMark size={isMobile ? 22 : 26} />;
}
```
