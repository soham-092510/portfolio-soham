import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FileText, GraduationCap, RefreshCw, Sparkles, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { AnimatedCounter } from '../motion/AnimatedCounter';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

export function EngineerPassCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (px / 100 - 0.5) * 2;
    const ny = (py / 100 - 0.5) * 2;
    setTilt({ rx: -ny * 9, ry: nx * 12, gx: px, gy: py, active: true });
  };

  const resetTilt = () => setTilt((p) => ({ ...p, rx: 0, ry: 0, active: false }));

  return (
    <div style={{ perspective: '1100px' }} className="w-full">
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={
          reduced
            ? undefined
            : {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: tilt.active
                  ? 'transform 80ms ease-out'
                  : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }
        }
        className="relative"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative min-h-[245px] w-full min-[420px]:min-h-[215px]"
        >
          {/* FRONT FACE — Arca Dimensional Digital Engineer Pass */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="relative overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-[#0b132b] via-[#090e1d] to-[#190c26] p-5 shadow-[0_20px_50px_-15px_rgba(34,211,238,0.3)]"
          >
            {/* Specular Holographic Foil Sheen */}
            {!reduced && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: tilt.active ? 0.85 : 0.35,
                  background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(34,211,238,0.22), rgba(255,62,165,0.12) 45%, transparent 72%)`,
                }}
              />
            )}

            {/* Peel-Corner Top-Right Pass Action */}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF"
              className="group absolute top-0 right-0 z-20 flex items-center gap-1 rounded-bl-2xl border-b border-l border-pink-400/45 bg-gradient-to-br from-pink-500/25 to-cyan-500/20 px-3 py-1.5 font-mono text-[10px] font-bold text-pink-200 transition-all hover:from-pink-500/40 hover:to-cyan-500/35"
            >
              <FileText className="h-3 w-3" />
              PASS // CV
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-slate-950/90">
                  <GraduationCap className="h-4 w-4 text-cyan-300" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
                    ARCA_PASS // SPIT MUMBAI
                  </span>
                  <h3 className="font-['Space_Grotesk'] text-base font-bold text-white">
                    {PROFILE.educationSummary.degree}
                  </h3>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 px-2.5 py-2 sm:px-3">
                  <span className="block font-mono text-[9px] text-slate-400 uppercase">CGPA</span>
                  <AnimatedCounter
                    value={8.09}
                    decimals={2}
                    className="font-mono text-sm font-bold text-cyan-300"
                  />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 px-2.5 py-2 sm:px-3">
                  <span className="block font-mono text-[9px] text-slate-400 uppercase">SOLO RANK</span>
                  <span className="font-mono text-sm font-bold text-pink-300">
                    #<AnimatedCounter value={13} />/1.5k
                  </span>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/75 px-2.5 py-2 sm:px-3">
                  <span className="block font-mono text-[9px] text-slate-400 uppercase">CLASS</span>
                  <AnimatedCounter
                    value={2028}
                    className="font-mono text-sm font-bold text-violet-300"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  AI • ML • Software Engineering
                </span>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-200 hover:bg-cyan-500/25"
                >
                  <RefreshCw className="h-3 w-3" /> Flip Pass
                </button>
              </div>
            </div>
          </div>

          {/* BACK FACE — Core Coursework & Verified Credentials */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 overflow-y-auto rounded-2xl border border-pink-400/40 bg-gradient-to-br from-[#130c24] via-[#090e1d] to-[#081a2b] p-4 shadow-[0_20px_50px_-15px_rgba(255,62,165,0.28)] sm:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest text-pink-300 uppercase">
                SPIT CSE CORE COURSEWORK
              </span>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="inline-flex items-center gap-1 rounded-lg border border-pink-400/40 bg-pink-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-pink-200 hover:bg-pink-500/25"
              >
                <RefreshCw className="h-3 w-3" /> Front
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {PROFILE.educationSummary.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-0.5 font-mono text-[10px] text-slate-200"
                >
                  {course}
                </span>
              ))}
            </div>

            <p className="mt-3 font-mono text-[10px] text-cyan-300">
              {PROFILE.educationSummary.institution} • {PROFILE.location}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
