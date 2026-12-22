import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface FannedCardItem {
  id: string;
  render: (isCenter: boolean) => ReactNode;
}

/**
 * Protein-Bars-inspired draggable, auto-advancing circular fanned card stack (extracted from AchievementsSection).
 */
export function FannedDeckCarousel({
  items,
  reducedMotion = false,
  isMobile = false,
  intervalMs = 3800,
}: {
  items: FannedCardItem[];
  reducedMotion?: boolean;
  isMobile?: boolean;
  intervalMs?: number;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);

  useEffect(() => {
    if (!autoSlide || reducedMotion || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [autoSlide, reducedMotion, items.length, intervalMs]);

  const prev = () => {
    setAutoSlide(false);
    setActiveIdx((i) => (i - 1 + items.length) % items.length);
  };
  const next = () => {
    setAutoSlide(false);
    setActiveIdx((i) => (i + 1) % items.length);
  };

  const getOffset = (idx: number) => {
    const n = items.length;
    let diff = idx - activeIdx;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  return (
    <div>
      <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden sm:h-[360px]">
        {items.map((item, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          if (abs > 2) return null;
          const isCenter = offset === 0;

          return (
            <motion.div
              key={item.id}
              drag={isCenter && !reducedMotion ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) next();
                else if (info.offset.x > 55) prev();
              }}
              onClick={() => {
                if (!isCenter) {
                  setAutoSlide(false);
                  setActiveIdx(idx);
                }
              }}
              animate={{
                x: offset * (isMobile ? 165 : 240),
                rotate: offset * 6,
                scale: isCenter ? 1 : abs === 1 ? 0.87 : 0.75,
                opacity: isCenter ? 1 : abs === 1 ? 0.78 : 0.42,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              style={{ zIndex: 30 - abs * 10 }}
              className="absolute w-[min(86vw,340px)] cursor-pointer sm:w-[460px]"
            >
              {item.render(isCenter)}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous card"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1.5">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              onClick={() => {
                setAutoSlide(false);
                setActiveIdx(idx);
              }}
              aria-label={`Card ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIdx ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-700'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next card"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
