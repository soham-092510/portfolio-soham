# 03 — GSAP Proximity Scale Grid & Pointer Micro-Interactions

Cursor-driven physics, Euclidean distance scaling grids (`demos.gsap.com/demo/proximity-scale-grid/`), magnetic CTAs, 3D tilt spotlight cards, and an AR targeting reticle cursor HUD.

---

## Included Files

### 1. `ProximityScaleGrid.tsx`
Two drop-in exports powered by `gsap`:
- **`ProximityScaleMatrix`**: Renders configurable rows × cols of geometric nodes (`dot`, `diamond`, `bar`, `plus`) with 4 neon color palettes (`cyan-pink`, `emerald-cyan`, `amber-violet`, `violet-blue`). Computes live `Math.hypot(dx, dy)` + `gsap.utils.mapRange()` on `rAF`-throttled `pointermove`, and triggers a radial **GSAP native `grid` stagger shockwave** when any node is clicked/tapped.
- **`ProximityGridContainer`**: Wraps ANY real UI grid (skill keycaps, filter pills, stat cards, social tiles, tags). Any descendant carrying `data-proximity-item=""` smoothly scales up (`maxScale`) and lifts (`liftY`) when the pointer approaches. Includes a `pointerType === 'touch'` guard so mobile taps don't stick items in an enlarged hover state.

```tsx
<ProximityGridContainer radius={175} maxScale={1.12} liftY={-5} className="grid grid-cols-4 gap-3">
  {items.map((item) => (
    <button key={item.id} data-proximity-item="">{item.label}</button>
  ))}
</ProximityGridContainer>
```

### 2. `MagneticButton.tsx`
Cursor-attracted wrapper using `motion.div` spring physics (`stiffness: 320, damping: 24, mass: 0.4`). Supports both `<button>` and `<a>` destinations cleanly.

### 3. `SpotlightCard.tsx`
Interactive container combining **perspective 3D tilt** (`rotateX`, `rotateY`) with a radial mouse-following edge/surface spotlight gradient (`radial-gradient(360px circle at Xpx Ypx, ...)`).

### 4. `JarvisCursorHUD.tsx`
Desktop-only (`useIsMobile(900)` + `!reducedMotion`) dual-layer AR targeting cursor with a lagging outer ring, crosshairs, live screen `X:Y` telemetry readout, and automatic `1.45×` expansion over interactive links/buttons.
