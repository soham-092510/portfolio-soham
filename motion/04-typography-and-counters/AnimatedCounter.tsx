import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Viewport-triggered number counter (plays once on entry, respects prefers-reduced-motion,
 * preserves exact decimal/prefix/suffix formatting with zero fabricated numbers).
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1100,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(() => (reduced ? value : 0));
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      setDisplayValue(value);
      return;
    }
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    let rafId = 0;

    const startCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth easeOutExpo curve
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setDisplayValue(value * eased);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayValue(value);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '60px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, durationMs, reduced]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : String(Math.round(displayValue));

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
