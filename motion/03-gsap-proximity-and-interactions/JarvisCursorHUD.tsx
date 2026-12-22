import { useEffect, useRef } from 'react';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';

export function JarvisCursorHUD() {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const isMobile = useIsMobile(900);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (isMobile || reduced) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let rafId = 0;
    let isInteractive = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      );

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        dotRef.current.style.opacity = '1';
      }
      if (coordsRef.current) {
        coordsRef.current.textContent = `${Math.round(mouseX)}:${Math.round(mouseY)}`;
      }
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (outerRef.current) outerRef.current.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (outerRef.current && mouseX > -100) {
        outerRef.current.style.opacity = '1';
        outerRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${
          isInteractive ? 1.45 : 1
        })`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isMobile, reduced]);

  if (isMobile || reduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Lagging AR Targeting Ring */}
      <div
        ref={outerRef}
        className="fixed -top-5 -left-5 h-10 w-10 rounded-full border border-cyan-400/45 opacity-0 transition-transform duration-150 ease-out"
        style={{
          boxShadow: '0 0 18px rgba(34, 211, 238, 0.18)',
        }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-px -translate-x-1/2 bg-cyan-300/70" />
        <span className="absolute -bottom-1 left-1/2 h-2 w-px -translate-x-1/2 bg-cyan-300/70" />
        <span
          ref={coordsRef}
          className="absolute top-11 left-1/2 -translate-x-1/2 font-mono text-[8px] tracking-widest text-cyan-300/60"
        />
      </div>

      {/* Crisp Core Pointer */}
      <div
        ref={dotRef}
        className="fixed -top-1 -left-1 h-2 w-2 rounded-full bg-cyan-300 opacity-0 shadow-[0_0_8px_#22d3ee]"
      />
    </div>
  );
}
