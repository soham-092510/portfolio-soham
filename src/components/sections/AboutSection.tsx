import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Cpu, Layers, ShieldCheck, ArrowUpRight, Activity } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { SplitText } from '../motion/SplitText';
import { SpotlightCard } from '../motion/SpotlightCard';
import { SparklingNeonWrap } from '../motion/NeonHeadline';
import { ProximityGridContainer, ProximityScaleMatrix } from '../motion/ProximityScaleGrid';
import { SectionWebGLBackdrop } from '../backgrounds/SectionWebGLBackdrop';
import { EngineerPassCard } from '../ui/EngineerPassCard';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

const CUBE_FACES = [
  { label: 'MULTIMODAL', transform: 'translateZ(46px)', border: 'border-cyan-400/50', text: 'text-cyan-300' },
  { label: 'MILP', transform: 'rotateY(180deg) translateZ(46px)', border: 'border-blue-400/50', text: 'text-blue-300' },
  { label: 'eBPF', transform: 'rotateY(90deg) translateZ(46px)', border: 'border-emerald-400/50', text: 'text-emerald-300' },
  { label: 'EDGE CV', transform: 'rotateY(-90deg) translateZ(46px)', border: 'border-orange-400/50', text: 'text-orange-300' },
  { label: 'GRAPH ML', transform: 'rotateX(90deg) translateZ(46px)', border: 'border-violet-400/50', text: 'text-violet-300' },
  { label: 'FASTAPI', transform: 'rotateX(-90deg) translateZ(46px)', border: 'border-cyan-400/50', text: 'text-cyan-200' },
];

const TELEMETRY_BARS = [
  { label: 'RAG', heights: [45, 88, 52, 94, 45], delay: 0, color: 'from-cyan-400 to-blue-500' },
  { label: 'MILP', heights: [75, 42, 92, 60, 75], delay: 0.25, color: 'from-blue-400 to-violet-500' },
  { label: 'eBPF', heights: [55, 96, 48, 82, 55], delay: 0.5, color: 'from-emerald-400 to-cyan-500' },
  { label: 'ADAS', heights: [88, 50, 78, 95, 88], delay: 0.75, color: 'from-orange-400 to-amber-500' },
  { label: 'AML', heights: [62, 85, 40, 90, 62], delay: 1.0, color: 'from-violet-400 to-cyan-400' },
];

function CpuCircuitTelemetry() {
  const reduced = useReducedMotion();
  const paths = [
    { d: 'M 20 30 H 115 Q 125 30 125 40 V 72', color: '#22d3ee', delay: '0s' },
    { d: 'M 20 130 H 115 Q 125 130 125 120 V 88', color: '#ff6b2c', delay: '0.8s' },
    { d: 'M 320 30 H 225 Q 215 30 215 40 V 72', color: '#8b5cf6', delay: '1.4s' },
    { d: 'M 320 130 H 225 Q 215 130 215 120 V 88', color: '#10b981', delay: '2.0s' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span className="text-cyan-300">SYSTEM_BUS // LIVE DATAFLOW</span>
        <span>SVG OFFSET-PATH</span>
      </div>
      <svg viewBox="0 0 340 160" className="h-32 w-full" aria-hidden="true">
        {paths.map((p, idx) => (
          <g key={idx}>
            <path d={p.d} fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <path d={p.d} fill="none" stroke={p.color} strokeOpacity="0.35" strokeWidth="1.2" />
            {!reduced && (
              <circle
                r="4"
                fill={p.color}
                className="cpu-pulse"
                style={{
                  offsetPath: `path("${p.d}")`,
                  animationDelay: p.delay,
                }}
              />
            )}
          </g>
        ))}

        {/* Input / Output Endpoints */}
        <circle cx="20" cy="30" r="4.5" fill="#22d3ee" />
        <circle cx="20" cy="130" r="4.5" fill="#ff6b2c" />
        <circle cx="320" cy="30" r="4.5" fill="#8b5cf6" />
        <circle cx="320" cy="130" r="4.5" fill="#10b981" />

        <text x="14" y="18" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">AUDIO+CV</text>
        <text x="14" y="148" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">RAPL+eBPF</text>
        <text x="272" y="18" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">GRAPH ML</text>
        <text x="276" y="148" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">OR-TOOLS</text>

        {/* Central Core Chip */}
        <rect
          x="120"
          y="54"
          width="100"
          height="52"
          rx="10"
          fill="#090e1d"
          stroke="#22d3ee"
          strokeWidth="1.5"
        />
        <text
          x="170"
          y="78"
          textAnchor="middle"
          fill="#f8fafc"
          fontSize="11"
          fontFamily="Space Grotesk, sans-serif"
          fontWeight="700"
        >
          SG // CORE
        </text>
        <text
          x="170"
          y="94"
          textAnchor="middle"
          fill="#22d3ee"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
        >
          AI + SYSTEMS
        </text>
      </svg>
    </div>
  );
}

export function AboutSection({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  const [selectedExploreId, setSelectedExploreId] = useState(PROFILE.currentlyExploring[0].id);
  const reduced = useReducedMotion();

  const activeExplore =
    PROFILE.currentlyExploring.find((item) => item.id === selectedExploreId) ??
    PROFILE.currentlyExploring[0];

  return (
    <section id="about" className="relative overflow-x-clip bg-[#090E1D] py-14 sm:py-16">
      <SectionWebGLBackdrop variant="line-spiral" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs tracking-widest text-pink-400 uppercase">
              01 // Command Telemetry &amp; Philosophy
            </span>
            <SparklingNeonWrap className="mt-1.5 block">
              <h2 className="text-3xl font-bold sm:text-4xl">
                <SplitText
                  text="First-principles AI & systems engineering."
                  wordClassName="neon-text-shimmer bg-gradient-to-r from-cyan-300 via-pink-400 to-violet-400 bg-clip-text text-transparent"
                />
              </h2>
            </SparklingNeonWrap>
          </div>
          <button
            type="button"
            onClick={() => onScrollTo('projects')}
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-cyan-300"
          >
            Jump to Case Studies <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* High-Density Engineering Command Bento */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* LEFT: AR Holo-Cube + CPU Circuit + SPIT Academic Card */}
          <div className="space-y-4 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4">
              {/* CSS 3D Rotating Holo-Cube */}
              <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
                <span className="self-start font-mono text-[10px] text-cyan-300 uppercase">
                  3D CORE MATRIX
                </span>
                <div className="my-5 flex h-24 w-24 items-center justify-center" style={{ perspective: 600 }}>
                  <motion.div
                    style={{ transformStyle: 'preserve-3d', width: 92, height: 92 }}
                    animate={reduced ? undefined : { rotateX: [0, 360], rotateY: [0, 360] }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                    className="relative"
                  >
                    {CUBE_FACES.map((face) => (
                      <div
                        key={face.label}
                        style={{ transform: face.transform, backfaceVisibility: 'hidden' }}
                        className={`absolute inset-0 flex items-center justify-center rounded-xl border ${face.border} bg-slate-950/85 font-mono text-[10px] font-bold ${face.text} shadow-[inset_0_0_16px_rgba(34,211,238,0.12)]`}
                      >
                        {face.label}
                      </div>
                    ))}
                  </motion.div>
                </div>
                <span className="font-mono text-[9px] text-slate-500">PRESERVE-3D HUD</span>
              </div>

              {/* Live Animated Telemetry Equalizer */}
              <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span className="text-orange-300">PULSE</span>
                  <Activity className="h-3.5 w-3.5 text-cyan-400" />
                </div>
                <div className="my-3 flex h-24 items-end justify-between gap-2 px-1">
                  {TELEMETRY_BARS.map((bar) => (
                    <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                      <div className="flex h-20 w-full items-end rounded-md bg-slate-900/90 p-0.5">
                        <motion.div
                          className={`w-full rounded-sm bg-gradient-to-t ${bar.color}`}
                          animate={reduced ? { height: '75%' } : { height: bar.heights.map((h) => `${h}%`) }}
                          transition={{
                            duration: 5.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: bar.delay,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[8px] text-slate-400">{bar.label}</span>
                    </div>
                  ))}
                </div>
                <span className="font-mono text-[9px] text-slate-500">5 ACTIVE DOMAINS</span>
              </div>
            </div>

            {/* SVG Path CPU Circuit Animation */}
            <CpuCircuitTelemetry />

            {/* Interactive GSAP Proximity Scale Matrix */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
              <ProximityScaleMatrix
                rows={4}
                cols={12}
                shape="diamond"
                palette="cyan-pink"
                radius={120}
                minScale={0.6}
                maxScale={2.2}
                label="GSAP PROXIMITY // NODE MATRIX"
              />
            </div>

            {/* Arca-inspired 3D Bending & Flippable Digital Engineer Pass */}
            <EngineerPassCard />
          </div>

          {/* RIGHT: Narrative + 3D Tilt Pillars + Currently Exploring */}
          <div className="space-y-5 lg:col-span-7">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="space-y-3"
            >
              <p className="font-editorial-serif text-2xl leading-snug text-cyan-100 italic sm:text-3xl">
                &ldquo;{PROFILE.aboutLead}&rdquo;
              </p>
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {para}
                </p>
              ))}
            </motion.div>

            {/* 3 Engineering Pillars with GSAP Proximity Scale + Spotlight */}
            <ProximityGridContainer
              radius={250}
              maxScale={1.04}
              minScale={0.985}
              liftY={-5}
              className="grid gap-3.5 sm:grid-cols-3"
            >
              {PROFILE.pillars.map((pillar, i) => {
                const icons = [Layers, Cpu, ShieldCheck];
                const Icon = icons[i % icons.length];
                return (
                  <div key={pillar.title} data-proximity-item="">
                    <SpotlightCard
                      className="h-full rounded-2xl border border-slate-800 bg-slate-900/55 p-4 transition-colors hover:border-cyan-400/50"
                    >
                      <Icon className="h-5 w-5 text-cyan-400" />
                      <h3 className="mt-2.5 text-sm font-semibold text-white">{pillar.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                      <span className="mt-2.5 inline-block font-mono text-[10px] text-cyan-300">
                        {pillar.metric}
                      </span>
                    </SpotlightCard>
                  </div>
                );
              })}
            </ProximityGridContainer>

            {/* Interactive "Currently Exploring" Module */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-violet-300 uppercase">
                <Compass className="h-4 w-4 text-violet-400" />
                Currently Exploring
              </div>
              <ProximityGridContainer
                radius={135}
                maxScale={1.12}
                minScale={0.97}
                liftY={-3}
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {PROFILE.currentlyExploring.map((item) => {
                  const active = item.id === activeExplore.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-proximity-item=""
                      onClick={() => setSelectedExploreId(item.id)}
                      className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors ${
                        active
                          ? 'border-violet-400/60 bg-violet-500/15 text-violet-200'
                          : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </ProximityGridContainer>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExplore.id}
                  initial={reduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5"
                >
                  <p className="text-sm font-semibold text-white">{activeExplore.subtitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{activeExplore.focus}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
