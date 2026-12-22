import { useId } from 'react';

interface SGLogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * Geometric "SG" brand emblem matching the CinematicIntro razor-cut neon pink (S) + electric cyan (G) signature.
 */
export function SGLogoMark({ size = 24, className = '' }: SGLogoMarkProps) {
  const uid = useId().replace(/:/g, '');
  const sGradId = `sg-pink-${uid}`;
  const gGradId = `sg-cyan-${uid}`;
  const cutGradId = `sg-cut-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={sGradId} x1="12" y1="16" x2="31" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="55%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={gGradId} x1="33" y1="16" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="60%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <linearGradient id={cutGradId} x1="6" y1="34" x2="58" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Crisp uppercase "S" */}
      <path
        d="M28.5 20.5H19.5C16.2 20.5 14 22.7 14 25.8C14 28.9 16.2 31 19.8 31.6L24.2 32.3C27.5 32.9 29.2 35.1 29.2 38.2C29.2 41.5 26.8 43.5 23.2 43.5H13.8"
        stroke={`url(#${sGradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crisp uppercase "G" with unmistakable right crossbar */}
      <path
        d="M49.5 24C47.9 21.6 45.4 20.5 42.3 20.5C36.8 20.5 33.8 24.4 33.8 32C33.8 39.6 36.8 43.5 42.3 43.5C46.8 43.5 49.8 40.8 49.8 36.6V32.4H41.8"
        stroke={`url(#${gGradId})`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Signature razor-cut energy glint */}
      <line
        x1="8"
        y1="33.5"
        x2="56"
        y2="30.5"
        stroke={`url(#${cutGradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
