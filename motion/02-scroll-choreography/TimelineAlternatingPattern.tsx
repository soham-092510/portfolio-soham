import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export interface AlternatingMilestone {
  id: string;
  badge: string;
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  bullets: string[];
}

/**
 * Reusable GSAP ScrollTrigger spine draw + alternating Left <-> Right entry + animated accordion pattern.
 */
export function TimelineAlternatingPattern({
  items,
  reducedMotion = false,
  isMobile = false,
}: {
  items: AlternatingMilestone[];
  reducedMotion?: boolean;
  isMobile?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.4,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="relative pl-7 md:pl-0">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2.5 w-px bg-slate-800 md:left-1/2 md:-translate-x-1/2"
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-pink-500 to-violet-500 md:left-1/2 md:-translate-x-1/2"
      />

      <div className="space-y-6 md:space-y-8">
        {items.map((item, idx) => {
          const isExpanded = expandedId === item.id;
          const isLeft = idx % 2 === 0;
          return (
            <div key={item.id} className="relative md:grid md:grid-cols-2 md:items-start md:gap-10">
              <span
                aria-hidden="true"
                className={`absolute top-6 -left-[24px] z-10 h-3.5 w-3.5 rounded-full border-2 md:left-1/2 md:-translate-x-1/2 ${
                  isExpanded ? 'border-cyan-300 bg-cyan-400' : 'border-slate-600 bg-slate-950'
                }`}
              />

              <motion.div
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, x: isMobile ? (isLeft ? -20 : 20) : isLeft ? -48 : 48 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}
              >
                <div className="rounded-2xl border border-slate-800 bg-slate-900/65 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <div>
                      <span className="font-mono text-xs text-cyan-300">
                        {item.badge} • {item.period}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-slate-400">{item.subtitle}</p>
                      <p className="mt-2 text-sm text-slate-300">{item.summary}</p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isExpanded ? 'rotate-180 text-cyan-300' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-slate-800/80"
                      >
                        <ul className="space-y-1.5 p-5 text-xs text-slate-300 sm:text-sm">
                          {item.bullets.map((b, i) => (
                            <li key={i}>• {b}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
