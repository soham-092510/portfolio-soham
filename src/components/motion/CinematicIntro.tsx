import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

const RAPID_IMAGES = [
  { src: '/Hack_Devengers_Rank.jpeg', label: 'RANK #13 // 1,500+' },
  { src: '/Coursera_Certificate.png', label: 'NVIDIA LLM DEPLOY' },
  { src: '/Fortinet_Certificate.png', label: 'ZERO-TRUST CLOUD' },
  { src: '/elevanceskills-Data-Science-Internship-Certificate.png', label: 'GEN AI INTERNSHIP' },
  { src: '/me.jpeg', label: 'SOHAM GAIKWAD' },
];

const LETTER_GRID_ROWS = [
  ['S', 'O', 'H', 'A', 'M', '·', 'G', 'A', 'I', 'K', 'W', 'A', 'D'],
  ['A', 'I', '·', 'M', 'L', '·', 'S', 'Y', 'S', 'T', 'E', 'M', 'S'],
  ['S', 'P', 'I', 'T', '·', '2', '0', '2', '8', '·', 'D', 'E', 'V'],
];

const SCRAMBLE_POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&';

export function CinematicIntro({
  active,
  onComplete,
}: {
  active: boolean;
  onComplete: () => void;
}) {
  const reduced = useReducedMotion();
  const [counter, setCounter] = useState(0);
  const [stage, setStage] = useState<'grid' | 'rapid' | 'cut' | 'curtain'>('grid');
  const [rapidIdx, setRapidIdx] = useState(0);
  const [gridTick, setGridTick] = useState(0);

  // Preload rapid images silently so flash frames never flicker blank
  useEffect(() => {
    if (!active || reduced) return;
    RAPID_IMAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, [active, reduced]);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      onComplete();
      return;
    }

    setCounter(0);
    setStage('grid');
    setRapidIdx(0);
    setGridTick(0);

    const start = performance.now();
    let rafId = 0;

    const tickCounter = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / 1150) * 100));
      setCounter(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tickCounter);
      }
    };
    rafId = requestAnimationFrame(tickCounter);

    const gridInterval = setInterval(() => {
      setGridTick((t) => t + 1);
    }, 65);

    const tRapid = setTimeout(() => {
      clearInterval(gridInterval);
      setStage('rapid');
    }, 700);

    const rapidTimers = RAPID_IMAGES.map((_, idx) =>
      setTimeout(() => setRapidIdx(idx), 720 + idx * 105)
    );

    const tCut = setTimeout(() => {
      setStage('cut');
    }, 1300);

    const tCurtain = setTimeout(() => {
      setStage('curtain');
    }, 1780);

    const tDone = setTimeout(() => {
      onComplete();
    }, 2350);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(gridInterval);
      clearTimeout(tRapid);
      rapidTimers.forEach(clearTimeout);
      clearTimeout(tCut);
      clearTimeout(tCurtain);
      clearTimeout(tDone);
    };
  }, [active, reduced, onComplete]);

  const renderedGrid = useMemo(() => {
    return LETTER_GRID_ROWS.map((row, rIdx) =>
      row.map((char, cIdx) => {
        const threshold = (rIdx * 4 + cIdx) * 0.45;
        const locked = gridTick >= threshold + 2;
        if (locked || char === '·') return { char, locked: true };
        const rnd = SCRAMBLE_POOL[(gridTick + rIdx * 7 + cIdx * 3) % SCRAMBLE_POOL.length];
        return { char: rnd, locked: false };
      })
    );
  }, [gridTick]);

  return (
    <AnimatePresence>
      {active && !reduced && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden select-none"
          role="presentation"
        >
          {/* Top & Bottom Split Curtains */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: stage === 'curtain' ? '-100%' : '0%' }}
            transition={{ duration: 0.62, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-cyan-400/25 bg-[#040712]"
          />
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: stage === 'curtain' ? '100%' : '0%' }}
            transition={{ duration: 0.62, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-pink-500/25 bg-[#040712]"
          />

          {/* Center Choreography Stage */}
          <motion.div
            animate={{ opacity: stage === 'curtain' ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
          >
            {/* Stage 1: Letter Grid Reveal */}
            {stage === 'grid' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="space-y-1.5 rounded-2xl border border-slate-800/90 bg-slate-950/75 px-5 py-4 backdrop-blur-md sm:px-8 sm:py-5">
                  {renderedGrid.map((row, rIdx) => (
                    <div key={rIdx} className="flex justify-center gap-1.5 sm:gap-2.5">
                      {row.map((cell, cIdx) => (
                        <span
                          key={cIdx}
                          className={`inline-flex h-6 w-5 items-center justify-center font-mono text-xs font-bold transition-colors sm:h-7 sm:w-6 sm:text-sm ${
                            cell.locked
                              ? rIdx === 0
                                ? 'text-white'
                                : rIdx === 1
                                ? 'text-cyan-300'
                                : 'text-pink-400'
                              : 'text-slate-600'
                          }`}
                        >
                          {cell.char}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Stage 2: Rapid Image Reveal Shutter */}
            {stage === 'rapid' && (
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative flex flex-col items-center"
              >
                <div className="relative h-56 w-72 overflow-hidden rounded-2xl border-2 border-cyan-400/60 bg-slate-950 shadow-[0_0_50px_rgba(34,211,238,0.35)] sm:h-64 sm:w-88">
                  <img
                    src={RAPID_IMAGES[rapidIdx].src}
                    alt={RAPID_IMAGES[rapidIdx].label}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-slate-950/85 px-3 py-1.5 font-mono text-[10px] text-cyan-300">
                    <span>{RAPID_IMAGES[rapidIdx].label}</span>
                    <span>0{rapidIdx + 1}/0{RAPID_IMAGES.length}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Stage 3: SG Logo Cut & Split Reveal */}
            {(stage === 'cut' || stage === 'curtain') && (
              <div className="relative flex items-center justify-center">
                {/* Razor Neon Cut Line */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 1 }}
                  animate={{ scaleX: [0, 1.3, 1.8], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute z-30 h-[3px] w-72 bg-gradient-to-r from-pink-500 via-white to-cyan-400 shadow-[0_0_24px_#22d3ee]"
                />

                {/* Top Half of SG Monogram */}
                <motion.div
                  initial={{ y: 0, opacity: 1, scale: 0.92 }}
                  animate={{ y: -28, x: -6, opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.46, delay: 0.14, ease: [0.77, 0, 0.175, 1] }}
                  style={{ clipPath: 'inset(0 0 50% 0)' }}
                  className="font-['Space_Grotesk'] text-7xl font-black tracking-tighter sm:text-9xl"
                >
                  <span className="neon-stroke-pink">S</span>
                  <span className="neon-stroke-cyan">G</span>
                </motion.div>

                {/* Bottom Half of SG Monogram */}
                <motion.div
                  initial={{ y: 0, opacity: 1, scale: 0.92 }}
                  animate={{ y: 28, x: 6, opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.46, delay: 0.14, ease: [0.77, 0, 0.175, 1] }}
                  style={{ clipPath: 'inset(50% 0 0 0)' }}
                  className="absolute font-['Space_Grotesk'] text-7xl font-black tracking-tighter sm:text-9xl"
                >
                  <span className="neon-stroke-pink">S</span>
                  <span className="neon-stroke-cyan">G</span>
                </motion.div>
              </div>
            )}

            {/* Counter Preloader + Progress Rail */}
            <div className="mt-8 w-64 sm:w-80">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-slate-400">SG // PORTFOLIO_BOOT</span>
                <span className="font-bold text-cyan-300">
                  {String(counter).padStart(3, '0')}%
                </span>
              </div>
              <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-pink-500 via-cyan-400 to-violet-500 transition-[width] duration-75"
                  style={{ width: `${counter}%` }}
                />
              </div>
            </div>

            {/* Skip Intro Control */}
            <button
              type="button"
              onClick={onComplete}
              className="mt-6 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1 font-mono text-[10px] text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-200"
            >
              Skip Intro →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
