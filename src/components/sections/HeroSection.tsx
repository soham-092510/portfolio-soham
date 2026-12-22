import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, FileText, Sparkles, Code2, X, Radio, Cpu, Shield } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from '../motion/MagneticButton';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { DotPortraitCanvas } from '../3d/DotPortraitCanvas';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaPreferences';
import { HERO_HOTSPOTS, type HeroHotspot } from '../../data/hotspots';

const LazyHeroNeuralCore = lazy(() => import('../3d/HeroNeuralCore'));

/**
 * Optional Scrollytelling Frame-Sequence Configuration (from 3D Scroll Skill Pack).
 * To activate pre-rendered frames later: drop frames into `public/sequence/frame_0001.jpg`...
 * and flip `enabled: true` with your frame count.
 */
const SEQUENCE_CONFIG = {
  enabled: false,
  frameCount: 106,
  prefix: '/sequence/frame_',
  ext: '.jpg',
};

const TELEMETRY_LOG_LINES = [
  '01:14 dhash_gate   64-bit Hamming < 8 dropped 85% duplicate slides',
  '02:48 milp_solver  Google OR-Tools dispatch 101.4% peak-shave eff.',
  '04:09 kepler_ebpf  Intel RAPL energy attribution 96.2% (0.695 J/tx)',
  '05:32 road_shield  YOLO11 + ByteTrack + RollingBuffer <50ms @ 30 FPS',
  '06:50 bit_shield   8 AML motifs + 9-D Isolation Forest <350ms',
];
const SCROLL_PHASES = [
  {
    id: 0,
    tag: 'AI / ML ENTHUSIAST • SOFTWARE DEVELOPER',
    title: 'Innovating With AI.',
    accent: 'Engineering Deep Systems.',
    body: PROFILE.subheadline,
  },
  {
    id: 1,
    tag: 'INNOVATION // PHASE 02 — MULTIMODAL & MILP',
    title: 'Autonomous Perception',
    accent: '& Mathematical Dispatch.',
    body: 'Ranked #13 / 1,500+ solo in Hack Devengers 2.0 with LearnLens AI (64-bit dHash + Faster-Whisper hybrid RAG) and engineered OR-Tools MILP microgrid optimization for GridPulse (101.4% efficiency).',
  },
  {
    id: 2,
    tag: 'DEPTH // PHASE 03 — KERNEL & FORENSICS',
    title: 'From Linux eBPF',
    accent: 'to 30 FPS Edge Vision.',
    body: 'Profiling hardware RAPL Joules via CNCF Kepler in Green-Finance (96.2% attribution + STRIDE RBAC), running 8-filter YOLO11 edge ADAS in Drive-Shield, and mining 8 AML motifs in BIT-SHIELD.',
  },
];

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SvgOrbitalOverlay() {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <circle
        cx="200"
        cy="200"
        r="172"
        fill="none"
        stroke="#22d3ee"
        strokeOpacity="0.28"
        strokeWidth="1.2"
        strokeDasharray="10 8"
        className="ar-spin-slow origin-center"
      />
      <circle
        cx="200"
        cy="200"
        r="152"
        fill="none"
        stroke="#ff6b2c"
        strokeOpacity="0.34"
        strokeWidth="1.5"
        strokeDasharray="24 14 4 14"
        className="ar-spin-reverse origin-center"
      />
      <circle
        cx="200"
        cy="200"
        r="134"
        fill="none"
        stroke="#8b5cf6"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
    </svg>
  );
}

export function HeroSection({
  onScrollTo,
  onOpenProject,
}: {
  onScrollTo: (id: string) => void;
  onOpenProject: (projectId: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const seqCanvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const scrollProgressRef = useRef(0);
  const tickingRef = useRef(false);
  const phaseRef = useRef(0);

  const [scrollPhase, setScrollPhase] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSpot, setActiveSpot] = useState<HeroHotspot | null>(HERO_HOTSPOTS[0]);
  const [portraitMode, setPortraitMode] = useState<'dots' | 'photo'>('dots');
  const [imgError, setImgError] = useState(false);
  const [cursorTilt, setCursorTilt] = useState({ rx: 0, ry: 0 });

  const isMobile = useIsMobile(768);
  const reduced = useReducedMotion();

  // Pause 3D render loop when hero leaves viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Rotating specialization label
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [reduced]);

  // Optional sequence preloader if SEQUENCE_CONFIG.enabled is turned on
  useEffect(() => {
    if (!SEQUENCE_CONFIG.enabled) return;
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= SEQUENCE_CONFIG.frameCount; i++) {
      const img = new Image();
      img.src = `${SEQUENCE_CONFIG.prefix}${String(i).padStart(4, '0')}${SEQUENCE_CONFIG.ext}`;
      imgs.push(img);
    }
    framesRef.current = imgs;
  }, []);

  // RAF-throttled Scrollytelling handler (direct DOM + threshold-only React state)
  useEffect(() => {
    if (reduced) return;

    const drawSeqFrame = (progress: number) => {
      const canvas = seqCanvasRef.current;
      if (!SEQUENCE_CONFIG.enabled || !canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const idx = Math.min(
        SEQUENCE_CONFIG.frameCount - 1,
        Math.floor(progress * SEQUENCE_CONFIG.frameCount)
      );
      const img = framesRef.current[idx];
      if (!img?.complete || !img.naturalWidth) return;

      const dpr = window.devicePixelRatio || 1;
      const cw = canvas.clientWidth * dpr;
      const ch = canvas.clientHeight * dpr;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;
      let drawW = cw;
      let drawH = ch;
      if (canvasRatio > imgRatio) {
        drawH = cw / imgRatio;
      } else {
        drawW = ch * imgRatio;
      }
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - drawW) / 2, (ch - drawH) / 2, drawW, drawH);
    };

    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const sec = sectionRef.current;
        if (sec) {
          const rect = sec.getBoundingClientRect();
          const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
          const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
          scrollProgressRef.current = progress;

          // Direct DOM transform on portrait core
          if (portraitWrapRef.current && !isMobile) {
            const scale = 1 + progress * 0.08;
            portraitWrapRef.current.style.transform = `scale(${scale.toFixed(3)})`;
          }

          drawSeqFrame(progress);

          const nextPhase = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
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
  }, [isMobile, reduced]);

  const handleCorePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setCursorTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const activePhase = SCROLL_PHASES[scrollPhase] ?? SCROLL_PHASES[0];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative bg-[#050814] lg:h-[165vh]"
    >
      <div className="relative flex min-h-screen items-center overflow-x-clip pt-20 pb-10 lg:sticky lg:top-0 lg:h-screen">
        {/* Background Telemetry Grid + Dual-Tone Atmosphere */}
        <div aria-hidden="true" className="bg-lab-grid pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-28 h-[460px] w-[460px] rounded-full bg-cyan-500/14 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-orange-500/12 blur-[140px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Scrollytelling Editorial Copy + CTAs */}
          <div className="min-w-0 lg:col-span-6">
            {/* HUD Boot Strip */}
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-950/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
                {activePhase.tag}
              </span>
            </div>

            {/* Primary H1 always grounded, smoothly transitions across scroll phases */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32 }}
              >
                {activePhase.id === 0 ? (
                  <SparklingNeonWrap intense className="mt-4 block">
                    <h1 className="text-4xl leading-[0.98] font-bold tracking-tight sm:text-5xl lg:text-[3.35rem]">
                      <span className="neon-stroke-pink block tracking-wide uppercase">
                        INNOVAT<span className="neon-flicker">I</span>NG
                      </span>
                      <span className="neon-stroke-cyan mt-1 block tracking-wide uppercase">
                        WITH AI.
                      </span>
                      <span className="neon-text-shimmer mt-2 block bg-gradient-to-r from-pink-400 via-cyan-300 to-violet-400 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl lg:text-[2.1rem]">
                        Engineering Deep Systems.
                      </span>
                    </h1>
                  </SparklingNeonWrap>
                ) : (
                  <SparklingNeonWrap className="mt-4 block">
                    <p className="font-['Space_Grotesk'] text-3xl leading-[1.04] font-bold tracking-tight sm:text-4xl lg:text-5xl">
                      <span className="neon-stroke-cyan block uppercase">{activePhase.title}</span>
                      <span className="neon-text-shimmer mt-1 block bg-gradient-to-r from-pink-400 via-amber-300 to-cyan-300 bg-clip-text text-transparent">
                        {activePhase.accent}
                      </span>
                    </p>
                  </SparklingNeonWrap>
                )}

                <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activePhase.body}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* NightShift-style Live Telemetry Ticker */}
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-pink-500/25 bg-slate-950/85 px-3 py-1.5 font-mono text-[11px] text-slate-300 shadow-[0_0_24px_-8px_rgba(255,62,165,0.35)]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="shrink-0 text-pink-400">RUNS/LIVE.LOG</span>
              <span className="truncate text-cyan-200">
                {TELEMETRY_LOG_LINES[roleIdx % TELEMETRY_LOG_LINES.length]}
              </span>
            </div>

            {/* Rotating Engineering Discipline */}
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-cyan-300">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-orange-400" />
              <span className="text-slate-400">{PROFILE.name} •</span>
              <div className="relative h-5 min-w-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.rotatingRoles[roleIdx]}
                    initial={reduced ? false : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduced ? undefined : { y: -12, opacity: 0 }}
                    transition={{ duration: 0.26 }}
                    className="block truncate font-semibold text-cyan-200"
                  >
                    {PROFILE.rotatingRoles[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Verified Signal Chips */}
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/35 bg-orange-500/10 px-2.5 py-1 text-orange-200">
                <Radio className="h-3 w-3 text-orange-400" />
                Rank #13 / 1,500+ • Hack Devengers 2.0 (Solo)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-slate-900/80 px-2.5 py-1 text-slate-200">
                <Cpu className="h-3 w-3 text-cyan-400" />
                SPIT CSE • 8.09 CGPA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-slate-300">
                <Shield className="h-3 w-3 text-emerald-400" />
                ElevanceSkills Gen AI Intern
              </span>
            </div>

            {/* Primary / Secondary / Resume CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => onScrollTo('projects')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_-4px_rgba(34,211,238,0.6)] transition-all hover:brightness-110"
              >
                Explore My Work <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => onScrollTo('contact')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-cyan-400/60 hover:bg-slate-800"
              >
                Let&apos;s Connect
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2.5 font-mono text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5 text-cyan-400" />
                Resume PDF
              </MagneticButton>
            </div>

            {/* Socials + Scrollytelling Step Indicators */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/70 pt-4">
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <a
                  href={PROFILE.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
                >
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={PROFILE.socials[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href={PROFILE.socials[2].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-300"
                >
                  <Code2 className="h-4 w-4" /> LeetCode
                </a>
              </div>

              <div className="hidden items-center gap-1.5 font-mono text-[10px] text-slate-500 lg:flex">
                <span>SCROLL HUD</span>
                {[0, 1, 2].map((p) => (
                  <span
                    key={p}
                    className={`h-1.5 rounded-full transition-all ${
                      scrollPhase === p ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Tony-Stark AR/VR Holographic Core AROUND Soham's Portrait */}
          <div className="min-w-0 lg:col-span-6">
            <div
              onMouseMove={handleCorePointerMove}
              onMouseLeave={() => setCursorTilt({ rx: 0, ry: 0 })}
              className="relative flex flex-col overflow-hidden rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-slate-900/70 via-[#070d1f]/90 to-[#050814] p-3.5 shadow-[0_0_90px_-20px_rgba(34,211,238,0.28)] backdrop-blur-md"
            >
              {/* AR Corner Brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 h-4 w-4 border-t-2 border-l-2 border-cyan-400/70" />
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 h-4 w-4 border-t-2 border-r-2 border-orange-400/70" />

              {/* Top AR Target Lock Bar */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_6px_#fb923c]" />
                  AR-CORE // {PROFILE.shortName.toUpperCase()}
                </span>

                <div className="flex flex-wrap gap-1">
                  {HERO_HOTSPOTS.map((spot) => {
                    const active = activeSpot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveSpot(spot)}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                          active
                            ? 'border-cyan-300 bg-cyan-500/25 text-white shadow-[0_0_12px_rgba(34,211,238,0.35)]'
                            : 'border-slate-700/80 bg-slate-950/75 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                        }`}
                      >
                        <span
                          className="mr-1 inline-block h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: spot.color }}
                        />
                        {spot.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Integrated Centerpiece: Soham's Dual-Tone Portrait INSIDE the 3D Orbital Core */}
              <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[360px]">
                {/* Optional sequence canvas layer (ready for /sequence/ frames) */}
                {SEQUENCE_CONFIG.enabled && (
                  <canvas
                    ref={seqCanvasRef}
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-2xl"
                  />
                )}

                {/* Portrait Chamber with Dual-Tone Navy + Fiery Orange/Cyan Rim Lighting */}
                <div
                  ref={portraitWrapRef}
                  style={
                    reduced
                      ? undefined
                      : {
                          transform: `perspective(900px) rotateX(${cursorTilt.rx}deg) rotateY(${cursorTilt.ry}deg)`,
                          transition: 'transform 160ms ease-out',
                        }
                  }
                  className="relative z-10 flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60"
                >
                  {/* Fiery orange key-light + electric cyan fill-light aura */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-full opacity-75 blur-xl"
                    style={{
                      background:
                        'conic-gradient(from 210deg, rgba(255,107,44,0.45), rgba(34,211,238,0.42), rgba(139,92,246,0.3), rgba(255,107,44,0.45))',
                    }}
                  />

                  <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-400/50 bg-[#050814] shadow-[0_0_40px_rgba(34,211,238,0.28)]">
                    {portraitMode === 'dots' ? (
                      <DotPortraitCanvas src={PROFILE.profileImage} alt={PROFILE.name} />
                    ) : !imgError ? (
                      <img
                        src={PROFILE.profileImage}
                        alt={PROFILE.name}
                        onError={() => setImgError(true)}
                        className="h-full w-full scale-105 object-cover object-top contrast-115 saturate-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-slate-950 font-['Space_Grotesk'] text-5xl font-bold text-cyan-300">
                        {PROFILE.monogram}
                      </div>
                    )}

                    {/* Dual-tone cinematic lighting wash (orange key + cool cyan shadow + edge vignette) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(125deg, rgba(255,94,26,0.24) 0%, transparent 45%, rgba(14,165,233,0.28) 100%)',
                        mixBlendMode: 'screen',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, transparent 52%, rgba(5,8,20,0.88) 100%)',
                      }}
                    />

                    {/* Sweeping holographic scanner line */}
                    {!reduced && (
                      <div
                        aria-hidden="true"
                        className="holo-scanline pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-cyan-300/35 to-transparent"
                      />
                    )}
                  </div>
                </div>

                {/* Surrounding 3D Orbital Core (Desktop) or SVG Calibration Rings (Mobile) */}
                {isMobile || reduced ? (
                  <SvgOrbitalOverlay />
                ) : (
                  <div className="pointer-events-auto absolute inset-0 z-20">
                    <CanvasErrorBoundary fallback={<SvgOrbitalOverlay />}>
                      <Suspense fallback={<SvgOrbitalOverlay />}>
                        <LazyHeroNeuralCore
                          isVisible={isVisible}
                          activeHotspotId={activeSpot?.id ?? null}
                          onSelectHotspot={(spot) => setActiveSpot(spot)}
                          scrollProgressRef={scrollProgressRef}
                        />
                      </Suspense>
                    </CanvasErrorBoundary>
                  </div>
                )}

                {/* Live Corner Telemetry Micro-Readout + 3D Dot Portrait Mode Toggle */}
                <button
                  type="button"
                  onClick={() => setPortraitMode((m) => (m === 'dots' ? 'photo' : 'dots'))}
                  className="absolute bottom-2 left-2 z-30 rounded-lg border border-cyan-400/40 bg-slate-950/85 px-2.5 py-1 font-mono text-[9px] font-semibold text-cyan-300 transition-colors hover:border-pink-400 hover:text-pink-200"
                >
                  MODE: {portraitMode === 'dots' ? '3D DOT MATRIX' : 'HOLO PHOTO'}
                </button>
                <div className="pointer-events-none absolute right-2 bottom-2 z-20 hidden rounded-lg border border-slate-800 bg-slate-950/80 px-2 py-1 font-mono text-[9px] text-slate-400 sm:block">
                  LOC: <span className="text-orange-300">SPIT.MUMBAI</span>
                </div>
              </div>

              {/* Active AR Target Telemetry Panel */}
              <AnimatePresence mode="wait">
                {activeSpot && (
                  <motion.div
                    key={activeSpot.id}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-20 mt-2 rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-3 backdrop-blur-xl"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: activeSpot.color }}
                          />
                          <span className="font-mono text-[11px] font-semibold text-cyan-300">
                            {activeSpot.system}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400">
                            • {activeSpot.metric}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {activeSpot.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveSpot(null)}
                        aria-label="Dismiss technical insight"
                        className="shrink-0 rounded-lg p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-1.5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onOpenProject(activeSpot.projectId)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-cyan-300 hover:text-cyan-200"
                      >
                        Inspect Case Study <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
