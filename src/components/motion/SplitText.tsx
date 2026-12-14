import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

interface SplitTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  immediate?: boolean;
}

export function SplitText({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.04,
  as = 'span',
  immediate = false,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState(immediate || reduced);
  const words = text.split(' ');
  const Tag = as;

  useEffect(() => {
    if (reduced || immediate) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px' }
    );
    obs.observe(el);

    return () => obs.disconnect();
  }, [immediate, reduced]);

  if (reduced) {
    return <Tag className={`${className} ${wordClassName}`}>{text}</Tag>;
  }

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
          <span
            className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${wordClassName}`}
            style={{
              transitionDelay: `${Math.round((delay + idx * stagger) * 1000)}ms`,
              transform: revealed ? 'translateY(0)' : 'translateY(65%)',
              opacity: revealed ? 1 : 0,
              filter: revealed ? 'blur(0px)' : 'blur(4px)',
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
