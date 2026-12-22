# 04 — Typography Reveals, Sparkling Neon Headlines & Animated Counters

Editorial masked word animations, interactive multicolor neon headlines with sparkling star particles, and smooth viewport-triggered stat counters.

---

## Included Files

### 1. `SplitText.tsx`
Word-by-word masked reveal triggered once via `IntersectionObserver` (`rootMargin: '120px 0px'` so deep scroll loads always reveal cleanly):
- Animates `translateY(65% -> 0)`, `opacity(0 -> 1)`, and `blur(4px -> 0px)` inside `overflow-hidden` wrappers with configurable `delay` and `stagger`.
- Cleanly falls back to static `<Tag>` text when `useReducedMotion()` is active.

```tsx
<SplitText
  text="Built systems, verified architectures."
  wordClassName="neon-text-shimmer bg-gradient-to-r from-cyan-300 via-blue-400 to-pink-400 bg-clip-text text-transparent"
/>
```

### 2. `NeonHeadline.tsx` (`SparklingNeonWrap`)
NightShift-inspired neon typography enhancer:
- Surrounds any heading with ambient twinkling 4-point SVG stars (`neon-sparkle-star` CSS keyframe with custom `--sx`, `--sy`, `--dur` motion vectors).
- Spawns interactive radial burst sparkles (`onMouseEnter` & `onClick`) animated with `motion/react`.
- Combine with `.neon-stroke-pink`, `.neon-stroke-cyan`, `.neon-stroke-emerald`, `.neon-stroke-amber`, `.neon-flicker`, or `.neon-text-shimmer` from `00-core-hooks-and-styles/styles/motion-tokens.css`.

### 3. `AnimatedCounter.tsx`
One-shot viewport-triggered numeric counter (`easeOutExpo` curve via `requestAnimationFrame`):
- Supports `decimals` (e.g. `8.09`), `prefix` (`#`), and `suffix` (`+`, `/1.5k`) without formatting 4-digit years with commas.
- Immediately shows the final exact number when `prefers-reduced-motion` is enabled.
