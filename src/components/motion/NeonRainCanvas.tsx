import { useEffect, useRef } from 'react';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  width: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

const RAIN_COLORS = [
  '6, 182, 212',    // vibrant cyan (visible on dark & white)
  '236, 72, 153',   // hot neon magenta-pink
  '139, 92, 246',   // vivid violet
  '59, 130, 246',   // electric blue
  '16, 185, 129',   // neon emerald
];

export function NeonRainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isMobile = useIsMobile(768);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let windDrift = 0.24; // ~13.5 deg diagonal slant matching NightShift aesthetic

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const dropCount = isMobile ? 55 : 115;
    const drops: RainDrop[] = Array.from({ length: dropCount }, (_, i) => ({
      x: Math.random() * (width + 200) - 100,
      y: Math.random() * height,
      len: 15 + Math.random() * 28,
      speed: 4.5 + Math.random() * 6.5,
      alpha: 0.22 + Math.random() * 0.44,
      width: i % 4 === 0 ? 1.75 : 1.15,
      color: RAIN_COLORS[i % RAIN_COLORS.length],
    }));

    const sparks: Spark[] = [];

    const onPointerMove = (e: MouseEvent) => {
      const nx = e.clientX / Math.max(1, width) - 0.5;
      windDrift = 0.22 + nx * 0.18;
    };

    window.addEventListener('resize', resize, { passive: true });
    if (!isMobile) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    const render = () => {
      if (document.visibilityState === 'hidden') {
        rafId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        const dx = d.len * windDrift;
        const dy = d.len;

        const grad = ctx.createLinearGradient(d.x, d.y, d.x + dx, d.y + dy);
        grad.addColorStop(0, `rgba(${d.color}, 0)`);
        grad.addColorStop(0.65, `rgba(${d.color}, ${d.alpha * 0.65})`);
        grad.addColorStop(1, `rgba(${d.color}, ${d.alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + dx, d.y + dy);
        ctx.stroke();

        d.x += d.speed * windDrift;
        d.y += d.speed;

        if (d.y > height + 40 || d.x > width + 140) {
          // Occasional micro neon splash spark
          if (sparks.length < 28 && Math.random() < 0.16) {
            sparks.push({
              x: Math.min(width - 10, Math.max(10, d.x)),
              y: height - 6 - Math.random() * 60,
              vx: (Math.random() - 0.5) * 1.4,
              vy: -0.6 - Math.random() * 1.4,
              life: 0,
              maxLife: 22 + Math.random() * 16,
              color: d.color,
            });
          }
          d.x = Math.random() * (width + 240) - 160;
          d.y = -20 - Math.random() * 80;
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;
        const alpha = Math.max(0, 1 - s.life / s.maxLife) * 0.75;
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, [isMobile, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2]"
    />
  );
}
