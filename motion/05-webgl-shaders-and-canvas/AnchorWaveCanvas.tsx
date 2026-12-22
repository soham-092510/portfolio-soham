import { useEffect, useRef } from 'react';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';

export function AnchorWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobile = useIsMobile(768);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let visible = false;
    let width = 0;
    let height = 0;
    let pointerX = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || 420;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    obs.observe(canvas);

    const onMove = (e: MouseEvent) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 1.2;
    };

    window.addEventListener('resize', resize, { passive: true });
    if (!isMobile) window.addEventListener('mousemove', onMove, { passive: true });

    let t = 0;
    const cols = isMobile ? 28 : 54;
    const rows = isMobile ? 10 : 16;

    const render = () => {
      if (visible && document.visibilityState !== 'hidden') {
        t += 0.026;
        ctx.clearRect(0, 0, width, height);

        // Anchor-inspired rippling particle horizon wave
        for (let r = 0; r < rows; r++) {
          const depthRatio = r / (rows - 1);
          const baseY = height * 0.24 + depthRatio * (height * 0.72);
          for (let c = 0; c < cols; c++) {
            const xNorm = c / (cols - 1);
            const x = xNorm * width;
            const wave1 = Math.sin(xNorm * 6.5 + t + r * 0.45 + pointerX) * (8 + depthRatio * 14);
            const wave2 = Math.cos(xNorm * 11 - t * 0.8 + r * 0.3) * 5;
            const y = baseY + wave1 + wave2;

            const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + c * 0.3 + r * 0.5);
            const alpha = (0.12 + depthRatio * 0.42) * (0.55 + 0.45 * pulse);
            const radius = 0.9 + depthRatio * 1.5;

            ctx.fillStyle =
              (c + r) % 7 === 0
                ? `rgba(255, 62, 165, ${alpha * 0.85})`
                : (c + r) % 4 === 0
                ? `rgba(56, 189, 248, ${alpha})`
                : `rgba(34, 211, 238, ${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [isMobile, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[440px] w-full opacity-70"
    />
  );
}
