import { useState, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface SparkleSpec {
  id: number;
  left: string;
  top: string;
  sx: string;
  sy: string;
  dur: string;
  delay: string;
  color: string;
  size: number;
}

const AMBIENT_SPARKLES: SparkleSpec[] = [
  { id: 1, left: '6%', top: '12%', sx: '-12px', sy: '-16px', dur: '2.4s', delay: '0s', color: '#22d3ee', size: 12 },
  { id: 2, left: '24%', top: '-8%', sx: '10px', sy: '-20px', dur: '2.9s', delay: '0.4s', color: '#ff3ea5', size: 10 },
  { id: 3, left: '46%', top: '86%', sx: '14px', sy: '14px', dur: '2.6s', delay: '0.9s', color: '#c084fc', size: 11 },
  { id: 4, left: '68%', top: '-4%', sx: '-10px', sy: '-18px', dur: '2.3s', delay: '1.2s', color: '#fbbf24', size: 13 },
  { id: 5, left: '84%', top: '26%', sx: '16px', sy: '-12px', dur: '2.8s', delay: '0.7s', color: '#34d399', size: 10 },
  { id: 6, left: '94%', top: '76%', sx: '14px', sy: '12px', dur: '2.5s', delay: '1.5s', color: '#22d3ee', size: 12 },
  { id: 7, left: '14%', top: '88%', sx: '-14px', sy: '16px', dur: '3.1s', delay: '1.8s', color: '#ff3ea5', size: 9 },
  { id: 8, left: '58%', top: '18%', sx: '12px', sy: '-14px', dur: '2.2s', delay: '2.1s', color: '#38bdf8', size: 10 },
];

interface BurstSpark {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

const BURST_COLORS = ['#22d3ee', '#ff3ea5', '#c084fc', '#fbbf24', '#34d399'];

export function SparklingNeonWrap({
  children,
  className = '',
  intense = false,
}: {
  children: React.ReactNode;
  className?: string;
  intense?: boolean;
}) {
  const reduced = useReducedMotion();
  const [bursts, setBursts] = useState<BurstSpark[]>([]);

  const triggerBurst = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = e.clientX - rect.left;
    const oy = e.clientY - rect.top;
    const now = Date.now();
    const added: BurstSpark[] = Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
      const dist = 22 + Math.random() * 28;
      return {
        id: now + i + Math.random(),
        x: ox,
        y: oy,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        color: BURST_COLORS[(i + Math.floor(Math.random() * 3)) % BURST_COLORS.length],
      };
    });
    setBursts((prev) => [...prev.slice(-14), ...added]);
  };

  return (
    <div
      onMouseEnter={triggerBurst}
      onClick={triggerBurst}
      className={`relative inline-block ${className}`}
    >
      {children}

      {/* Continuous twinkling 4-point star sparkles around headline */}
      {!reduced &&
        AMBIENT_SPARKLES.slice(0, intense ? 8 : 5).map((sp) => (
          <svg
            key={sp.id}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="neon-sparkle-star pointer-events-none absolute"
            style={
              {
                left: sp.left,
                top: sp.top,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                animationDelay: sp.delay,
                '--sx': sp.sx,
                '--sy': sp.sy,
                '--dur': sp.dur,
                filter: `drop-shadow(0 0 6px ${sp.color})`,
              } as CSSProperties
            }
          >
            <path
              d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
              fill={sp.color}
            />
          </svg>
        ))}

      {/* Interactive pointer-triggered sparkle bursts */}
      <AnimatePresence>
        {!reduced &&
          bursts.map((b) => (
            <motion.svg
              key={b.id}
              viewBox="0 0 24 24"
              aria-hidden="true"
              initial={{ x: b.x, y: b.y, scale: 0.3, opacity: 1 }}
              animate={{ x: b.x + b.dx, y: b.y + b.dy, scale: [0.4, 1.15, 0], opacity: [1, 0.95, 0], rotate: 95 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: 'easeOut' }}
              onAnimationComplete={() =>
                setBursts((prev) => prev.filter((item) => item.id !== b.id))
              }
              className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5"
              style={{ filter: `drop-shadow(0 0 8px ${b.color})` }}
            >
              <path
                d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                fill={b.color}
              />
            </motion.svg>
          ))}
      </AnimatePresence>
    </div>
  );
}
