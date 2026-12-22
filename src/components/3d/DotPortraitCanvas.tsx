import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface PortraitDot {
  ox: number; // normalized -1..1
  oy: number;
  oz: number; // depth from luminance
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
}

export function DotPortraitCanvas({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFallbackMode(true);
      return;
    }

    let alive = true;
    let rafId = 0;
    let dots: PortraitDot[] = [];
    let pointer = { x: 0, y: 0, active: false };
    let rotY = 0;
    let rotX = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onerror = () => {
      if (alive) setFallbackMode(true);
    };

    img.onload = () => {
      if (!alive) return;
      const sampleSize = 54;
      const off = document.createElement('canvas');
      off.width = sampleSize;
      off.height = sampleSize;
      const octx = off.getContext('2d');
      if (!octx) {
        setFallbackMode(true);
        return;
      }

      // Cover-crop top-centered portrait
      const minDim = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - minDim) / 2;
      const sy = Math.max(0, (img.naturalHeight - minDim) * 0.15);
      octx.drawImage(img, sx, sy, minDim, minDim, 0, 0, sampleSize, sampleSize);

      const data = octx.getImageData(0, 0, sampleSize, sampleSize).data;
      const built: PortraitDot[] = [];

      for (let py = 0; py < sampleSize; py++) {
        for (let px = 0; px < sampleSize; px++) {
          const nx = (px / (sampleSize - 1)) * 2 - 1;
          const ny = (py / (sampleSize - 1)) * 2 - 1;
          // Circular aperture mask
          const dist = Math.hypot(nx, ny);
          if (dist > 0.96) continue;

          const i = (py * sampleSize + px) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          if (lum < 0.08 && dist > 0.72) continue;

          // Dual-tone cyberpunk coloring: warm orange/pink on left-top highlights, electric cyan/violet on cool side
          const warmWeight = Math.max(0, 0.55 - nx * 0.55 - ny * 0.25);
          let color = '#22d3ee';
          if (lum > 0.72) {
            color = warmWeight > 0.45 ? '#fb923c' : '#e0f2fe';
          } else if (warmWeight > 0.5) {
            color = '#ff3ea5';
          } else if (lum < 0.35) {
            color = '#8b5cf6';
          }

          const oz = (lum - 0.35) * 0.36;
          built.push({
            ox: nx,
            oy: ny,
            oz,
            x: nx,
            y: ny,
            vx: 0,
            vy: 0,
            size: 0.9 + lum * 1.9,
            color,
            alpha: (0.35 + lum * 0.65) * (1 - Math.max(0, (dist - 0.72) / 0.26)),
            phase: (px * 0.37 + py * 0.53) % (Math.PI * 2),
          });
        }
      }
      dots = built;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = canvas.clientWidth || 240;
      const h = canvas.clientHeight || 240;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      const inside = x >= -1.15 && x <= 1.15 && y >= -1.15 && y <= 1.15;
      pointer = { x, y, active: inside };
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;
    const render = () => {
      if (!alive) return;
      const w = canvas.clientWidth || 240;
      const h = canvas.clientHeight || 240;
      const half = Math.min(w, h) * 0.47;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      if (dots.length > 0) {
        t += 0.025;
        const targetRotY = pointer.active ? pointer.x * 0.38 : Math.sin(t * 0.65) * 0.14;
        const targetRotX = pointer.active ? -pointer.y * 0.28 : Math.cos(t * 0.5) * 0.08;
        rotY += (targetRotY - rotY) * 0.08;
        rotX += (targetRotX - rotX) * 0.08;

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          if (!reduced && pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 0.09 && distSq > 0.0001) {
              const force = (0.3 - Math.sqrt(distSq)) * 0.14;
              d.vx += (dx / Math.sqrt(distSq)) * force;
              d.vy += (dy / Math.sqrt(distSq)) * force;
            }
          }

          // Spring back to origin
          d.vx += (d.ox - d.x) * 0.12;
          d.vy += (d.oy - d.y) * 0.12;
          d.vx *= 0.8;
          d.vy *= 0.8;
          d.x += d.vx;
          d.y += d.vy;

          // 3D rotation projection
          const x1 = d.x * cosY - d.oz * sinY;
          const z1 = d.x * sinY + d.oz * cosY;
          const y2 = d.y * cosX - z1 * sinX;
          const z2 = d.y * sinX + z1 * cosX;

          const perspective = 2.4 / (2.4 - z2);
          const sx = cx + x1 * half * perspective;
          const sy = cy + y2 * half * perspective;
          const shimmer = reduced ? 1 : 0.82 + 0.18 * Math.sin(t * 2.2 + d.phase);
          const r = d.size * perspective * (w / 240);

          ctx.globalAlpha = Math.max(0, Math.min(1, d.alpha * shimmer));
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.55, r), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [src, reduced]);

  if (fallbackMode) {
    return (
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`${alt} rendered as interactive 3D particle dot portrait`}
      className={`h-full w-full ${className}`}
    />
  );
}
