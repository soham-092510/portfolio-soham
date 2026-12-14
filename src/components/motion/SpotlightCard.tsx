import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  onClick?: () => void;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(34, 211, 238, 0.16)',
  tilt = true,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ x: 0, y: 0, rx: 0, ry: 0, active: false });
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2; // -1..1
    const ny = (y / rect.height - 0.5) * 2; // -1..1
    setState({
      x,
      y,
      rx: tilt ? -ny * 4.5 : 0,
      ry: tilt ? nx * 5.5 : 0,
      active: true,
    });
  };

  const handleLeave = () =>
    setState((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={
        reduced
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${state.rx}deg) rotateY(${state.ry}deg)`,
              transition: state.active
                ? 'transform 90ms ease-out'
                : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${state.x}px ${state.y}px, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
