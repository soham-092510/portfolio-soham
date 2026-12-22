import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

export interface ScrollPhase {
  id: number;
  tag: string;
  title: string;
  accent: string;
  body: string;
}

/**
 * Sticky 3-phase scrollytelling stage + scroll-linked parallax ambient orbs (extracted from HeroSection).
 */
export function StickyScrollPhaseStage({
  phases,
  reducedMotion = false,
  isMobile = false,
  rightSlot,
}: {
  phases: ScrollPhase[];
  reducedMotion?: boolean;
  isMobile?: boolean;
  rightSlot?: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const tickingRef = useRef(false);
  const phaseRef = useRef(0);
  const [scrollPhase, setScrollPhase] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, 65]);

  useEffect(() => {
    if (reducedMotion || phases.length <= 1) return;

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const sec = sectionRef.current;
        if (sec) {
          const rect = sec.getBoundingClientRect();
          const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
          const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
          const nextPhase = Math.min(
            phases.length - 1,
            Math.floor(progress * phases.length)
          );
          if (nextPhase !== phaseRef.current) {
            phaseRef.current = nextPhase;
            setScrollPhase(nextPhase);
          }
        }
        tickingRef.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reducedMotion, phases.length]);

  const activePhase = phases[scrollPhase] ?? phases[0];

  return (
    <section ref={sectionRef} className="relative bg-[#050814] lg:h-[165vh]">
      <div className="relative flex min-h-screen items-center overflow-x-clip py-20 lg:sticky lg:top-0 lg:h-screen">
        <motion.div
          aria-hidden="true"
          style={reducedMotion || isMobile ? undefined : { y: orbTopY }}
          className="pointer-events-none absolute -top-24 -left-28 h-[460px] w-[460px] rounded-full bg-cyan-500/14 blur-[130px]"
        />
        <motion.div
          aria-hidden="true"
          style={reducedMotion || isMobile ? undefined : { y: orbBottomY }}
          className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-pink-500/12 blur-[140px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32 }}
              >
                <span className="font-mono text-xs tracking-widest text-cyan-300 uppercase">
                  {activePhase.tag}
                </span>
                <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
                  {activePhase.title}{' '}
                  <span className="bg-gradient-to-r from-pink-400 to-cyan-300 bg-clip-text text-transparent">
                    {activePhase.accent}
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-sm text-slate-300 sm:text-base">
                  {activePhase.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          {rightSlot && <div className="min-w-0 lg:col-span-5">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
