import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

export type ProximityPalette = 'cyan-pink' | 'emerald-cyan' | 'amber-violet' | 'violet-blue';
export type ProximityShape = 'dot' | 'plus' | 'diamond' | 'bar';

const PALETTES: Record<ProximityPalette, string[]> = {
  'cyan-pink': ['#22d3ee', '#38bdf8', '#ec4899', '#a855f7'],
  'emerald-cyan': ['#34d399', '#22d3ee', '#38bdf8', '#a855f7'],
  'amber-violet': ['#fbbf24', '#ec4899', '#22d3ee', '#a855f7'],
  'violet-blue': ['#a855f7', '#3b82f6', '#22d3ee', '#ec4899'],
};

interface ProximityScaleMatrixProps {
  rows?: number;
  cols?: number;
  radius?: number;
  minScale?: number;
  maxScale?: number;
  shape?: ProximityShape;
  palette?: ProximityPalette;
  className?: string;
  label?: string;
  interactive?: boolean;
}

/**
 * GSAP Proximity Scale Grid (inspired by https://demos.gsap.com/demo/proximity-scale-grid/)
 * Scales and illuminates every geometric node dynamically by Euclidean pointer distance (`Math.hypot` + `gsap.utils.mapRange`),
 * and emits a radial GSAP grid stagger pulse when clicked.
 */
export function ProximityScaleMatrix({
  rows = 5,
  cols = 14,
  radius = 125,
  minScale = 0.55,
  maxScale = 2.15,
  shape = 'dot',
  palette = 'cyan-pink',
  className = '',
  label,
  interactive = true,
}: ProximityScaleMatrixProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const colors = PALETTES[palette];
  const total = rows * cols;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduced || !interactive) return;

    const nodes = Array.from(container.querySelectorAll<HTMLElement>('[data-prox-node]'));
    if (!nodes.length) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const updateNodes = () => {
      rafId = 0;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dist = Math.hypot(lastX - cx, lastY - cy);
        const clamped = Math.min(dist, radius);
        const nextScale = gsap.utils.mapRange(0, radius, maxScale, minScale, clamped);
        const nextOpacity = gsap.utils.mapRange(0, radius, 1, 0.28, clamped);

        gsap.to(node, {
          scale: nextScale,
          opacity: nextOpacity,
          duration: 0.26,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateNodes);
      }
    };

    const handlePointerLeave = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      gsap.to(nodes, {
        scale: minScale,
        opacity: 0.36,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const ctx = gsap.context(() => {
      gsap.set(nodes, { scale: minScale, opacity: 0.36 });
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave);
    }, container);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      ctx.revert();
    };
  }, [reduced, interactive, radius, minScale, maxScale, total]);

  const handleCellClick = (index: number) => {
    if (reduced || !interactive) return;
    const container = containerRef.current;
    if (!container) return;
    const nodes = container.querySelectorAll<HTMLElement>('[data-prox-node]');
    gsap.fromTo(
      nodes,
      { scale: minScale },
      {
        scale: maxScale * 1.05,
        opacity: 1,
        duration: 0.22,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        stagger: {
          amount: 0.4,
          from: index,
          grid: [rows, cols],
        },
        overwrite: 'auto',
      }
    );
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${interactive ? 'cursor-crosshair' : ''} ${className}`}
      aria-hidden={!label}
    >
      {label && (
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span className="text-cyan-300 uppercase">{label}</span>
          <span className="text-slate-500 uppercase">Move cursor or click pulse</span>
        </div>
      )}
      <div
        className="grid place-items-center gap-1.5 sm:gap-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: total }).map((_, i) => {
          const color = colors[i % colors.length];
          return (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => handleCellClick(i)}
              aria-label={`Proximity node ${i + 1}`}
              data-prox-node=""
              className="flex h-4 w-4 items-center justify-center rounded-full focus:outline-none sm:h-5 sm:w-5"
              style={{ willChange: 'transform, opacity' }}
            >
              {shape === 'dot' && (
                <span
                  className="block h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}`,
                  }}
                />
              )}
              {shape === 'diamond' && (
                <span
                  className="block h-2 w-2 rotate-45 rounded-[2px]"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}`,
                  }}
                />
              )}
              {shape === 'bar' && (
                <span
                  className="block h-2.5 w-1 rounded-full"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}`,
                  }}
                />
              )}
              {shape === 'plus' && (
                <span
                  className="font-mono text-xs leading-none font-bold"
                  style={{
                    color,
                    textShadow: `0 0 8px ${color}`,
                  }}
                >
                  +
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface ProximityGridContainerProps {
  children: ReactNode;
  className?: string;
  radius?: number;
  maxScale?: number;
  minScale?: number;
  liftY?: number;
  itemSelector?: string;
}

/**
 * Reusable GSAP Proximity Scale Grid container for real UI cards, keycaps, chips, and pills.
 * Elements marked with `[data-proximity-item]` scale organically based on cursor distance (`Math.hypot` + `mapRange`).
 */
export function ProximityGridContainer({
  children,
  className = '',
  radius = 185,
  maxScale = 1.12,
  minScale = 0.98,
  liftY = -4,
  itemSelector = '[data-proximity-item]',
}: ProximityGridContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reduced) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    const getItems = () => Array.from(container.querySelectorAll<HTMLElement>(itemSelector));

    const updateItems = () => {
      rafId = 0;
      const items = getItems();
      for (let i = 0; i < items.length; i++) {
        const el = items[i];
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dist = Math.hypot(lastX - cx, lastY - cy);
        const clamped = Math.min(dist, radius);
        const nextScale = gsap.utils.mapRange(0, radius, maxScale, minScale, clamped);
        const nextY = gsap.utils.mapRange(0, radius, liftY, 0, clamped);
        const proximityRatio = gsap.utils.mapRange(0, radius, 1, 0, clamped);

        gsap.to(el, {
          scale: nextScale,
          y: nextY,
          zIndex: Math.round(proximityRatio * 20),
          duration: 0.28,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateItems);
      }
    };

    const handlePointerLeave = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      const items = getItems();
      gsap.to(items, {
        scale: 1,
        y: 0,
        zIndex: 0,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const ctx = gsap.context(() => {
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave);
    }, container);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      ctx.revert();
    };
  }, [reduced, radius, maxScale, minScale, liftY, itemSelector]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
