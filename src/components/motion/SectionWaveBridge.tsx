import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface SectionWaveBridgeProps {
  topColor: string;
  bottomColor: string;
  accentColor?: string;
  flip?: boolean;
}

/**
 * Scroll-linked curved section-to-section vector bridge inspired by editorial motion shape transitions.
 * Preserves section backgrounds while creating fluid spatial continuity between bands.
 */
export function SectionWaveBridge({
  topColor,
  bottomColor,
  accentColor = '#22d3ee',
  flip = false,
}: SectionWaveBridgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const shiftX = useTransform(scrollYProgress, [0, 1], flip ? [36, -36] : [-36, 36]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative -my-px h-10 w-full overflow-hidden select-none sm:h-14"
      style={{ backgroundColor: topColor }}
    >
      <motion.svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        style={reduced ? undefined : { x: shiftX }}
        className="h-full w-[112%] -ml-[6%] will-change-transform"
      >
        <path
          d={
            flip
              ? 'M0,12 C320,76 620,0 980,48 C1200,76 1340,22 1440,28 L1440,80 L0,80 Z'
              : 'M0,48 C280,4 580,74 920,24 C1180,-12 1330,52 1440,26 L1440,80 L0,80 Z'
          }
          fill={bottomColor}
        />
        <path
          d={
            flip
              ? 'M0,12 C320,76 620,0 980,48 C1200,76 1340,22 1440,28'
              : 'M0,48 C280,4 580,74 920,24 C1180,-12 1330,52 1440,26'
          }
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      </motion.svg>
    </div>
  );
}
