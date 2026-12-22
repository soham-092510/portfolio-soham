import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';

const LazyLineSpiral = lazy(() => import('./LineSpiral'));
const LazyNeonGlyphs = lazy(() => import('./NeonGlyphs'));
const LazyGhostFibers = lazy(() => import('./GhostFibers'));

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export type BackdropVariant = 'line-spiral' | 'neon-glyphs' | 'ghost-fibers';

export function SectionWebGLBackdrop({
  variant,
  className = '',
}: {
  variant: BackdropVariant;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [activeInView, setActiveInView] = useState(false);
  const isMobile = useIsMobile(768);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = hostRef.current;
    if (!el || isMobile || reduced) return;

    const mountObs = new IntersectionObserver(
      ([entry]) => setNearViewport(entry.isIntersecting),
      { rootMargin: '220px 0px', threshold: 0.01 }
    );
    const activeObs = new IntersectionObserver(
      ([entry]) => setActiveInView(entry.isIntersecting),
      { threshold: 0.02 }
    );

    mountObs.observe(el);
    activeObs.observe(el);

    return () => {
      mountObs.disconnect();
      activeObs.disconnect();
    };
  }, [isMobile, reduced]);

  const fadeMaskStyle = {
    WebkitMaskImage:
      'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
    maskImage:
      'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
  };

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={fadeMaskStyle}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden mix-blend-screen ${className}`}
    >
      {/* Lightweight ambient gradient fallback for mobile / reduced-motion / initial paint */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background:
            variant === 'line-spiral'
              ? 'radial-gradient(circle at 30% 40%, rgba(34,211,238,0.16), transparent 55%), radial-gradient(circle at 75% 65%, rgba(255,62,165,0.14), transparent 55%)'
              : variant === 'neon-glyphs'
              ? 'radial-gradient(circle at 70% 30%, rgba(52,211,153,0.16), transparent 55%), radial-gradient(circle at 25% 70%, rgba(168,85,247,0.16), transparent 55%)'
              : 'radial-gradient(circle at 50% 35%, rgba(251,191,36,0.14), transparent 55%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.15), transparent 55%)',
        }}
      />

      {!isMobile && !reduced && nearViewport && (
        <WebGLErrorBoundary>
          <Suspense fallback={null}>
            {variant === 'line-spiral' && (
              <LazyLineSpiral
                colors={['#22d3ee', '#ff3ea5', '#8b5cf6']}
                lines={22}
                layers={3}
                twist={1.15}
                speed={0.55}
                streaks={0.7}
                glow={0.85}
                brightness={0.8}
                opacity={0.55}
                mouseInteraction
                mouseStrength={0.65}
                clickBurst
                paused={!activeInView}
                dpr={1.25}
              />
            )}

            {variant === 'neon-glyphs' && (
              <LazyNeonGlyphs
                colors={['#34d399', '#22d3ee', '#ff3ea5', '#a855f7']}
                characters="01AI#ML<>PY{}[]TS+*"
                density={0.62}
                speed={0.55}
                trails={0.55}
                glow={0.85}
                aberration={0.45}
                brightness={0.78}
                opacity={0.52}
                mouseInteraction
                burstOnClick
                paused={!activeInView}
                dpr={1.25}
              />
            )}

            {variant === 'ghost-fibers' && (
              <LazyGhostFibers
                glowColor="#22d3ee"
                lineColor="#ff3ea5"
                secondaryColor="#fbbf24"
                gradient="along"
                speed={0.65}
                layers={3}
                threads={28}
                particles={0.65}
                sparkle={0.85}
                glow={0.85}
                brightness={0.72}
                vignette={0.65}
                mouseInteraction
                hoverEffect="focus"
                pulseOnClick
                paused={!activeInView}
                dpr={1.25}
                className="opacity-65"
              />
            )}
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
