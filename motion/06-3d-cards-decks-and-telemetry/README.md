# 06 — 3D Cards, Fanned Carousels, Telemetry Widgets & CAD Architecture Tracer

Interactive tactile widgets that visualize engineering depth and turn static data into hands-on components.

---

## Included Files

### 1. `EngineerPassCard.tsx`
Arca-inspired dimensional credential pass:
- **Mouse-tracked 3D Tilt** (`rotateX`, `rotateY`) paired with a radial holographic foil sheen.
- **180° Spring Flip (`preserve-3d` / `backfaceVisibility: 'hidden'`)** between the front summary pass (with `AnimatedCounter` stats & peel-corner CV link) and the back coursework card (`overflow-y-auto` safe on narrow `320px` screens).

### 2. `FannedDeckCarousel.tsx`
Protein-Bars-inspired circular fanned card stack:
- Drag-to-swipe center card (`motion.div drag="x"` + `onDragEnd`) with auto-advance playback, circular modulo depth positioning (`offset * ±240px` desktop / `±165px` mobile), `rotate: offset * 6deg`, and spring transitions.

### 3. `HoloCubeAndTelemetry.tsx`
Three standalone micro-widgets extracted from the About command grid:
- **`HoloCube3D`**: 6-face pure CSS `preserve-3d` rotating wireframe holographic cube.
- **`PulseEqualizer`**: 5-channel smooth height-animated equalizer bars.
- **`CpuCircuitTelemetry`**: SVG circuit trace diagram with travelling glowing pulse nodes driven by CSS `offsetPath` (`cpu-pulse` keyframe).

### 4. `ArchitectureDiagram.tsx`
Interactive system-blueprint CAD diagramming component:
- Accepts declarative `nodes`, `edges`, `subsystems`, and `traceSteps`.
- Supports **Play / Pause Auto Trace** & **Manual Step Forward** to walk visitors through live pipeline execution stages (`STEP 1/N`) while illuminating active nodes and animating dashed data-flow arrows (`arch-edge-animated` CSS class).
- Includes mobile horizontal pan indicators (`Swipe horizontally →`) inside `overflow-x-auto`.
