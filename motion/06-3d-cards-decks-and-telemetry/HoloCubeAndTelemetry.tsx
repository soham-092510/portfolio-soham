import { motion } from 'motion/react';
import { Activity } from 'lucide-react';

const DEFAULT_FACES = [
  { label: 'MULTIMODAL', transform: 'translateZ(46px)', border: 'border-cyan-400/50', text: 'text-cyan-300' },
  { label: 'MILP', transform: 'rotateY(180deg) translateZ(46px)', border: 'border-blue-400/50', text: 'text-blue-300' },
  { label: 'eBPF', transform: 'rotateY(90deg) translateZ(46px)', border: 'border-emerald-400/50', text: 'text-emerald-300' },
  { label: 'EDGE CV', transform: 'rotateY(-90deg) translateZ(46px)', border: 'border-orange-400/50', text: 'text-orange-300' },
  { label: 'GRAPH ML', transform: 'rotateX(90deg) translateZ(46px)', border: 'border-violet-400/50', text: 'text-violet-300' },
  { label: 'FASTAPI', transform: 'rotateX(-90deg) translateZ(46px)', border: 'border-cyan-400/50', text: 'text-cyan-200' },
];

const DEFAULT_BARS = [
  { label: 'RAG', heights: [45, 88, 52, 94, 45], delay: 0, color: 'from-cyan-400 to-blue-500' },
  { label: 'MILP', heights: [75, 42, 92, 60, 75], delay: 0.25, color: 'from-blue-400 to-violet-500' },
  { label: 'eBPF', heights: [55, 96, 48, 82, 55], delay: 0.5, color: 'from-emerald-400 to-cyan-500' },
  { label: 'ADAS', heights: [88, 50, 78, 95, 88], delay: 0.75, color: 'from-orange-400 to-amber-500' },
  { label: 'AML', heights: [62, 85, 40, 90, 62], delay: 1.0, color: 'from-violet-400 to-cyan-400' },
];

/**
 * Pure CSS preserve-3d 6-face rotating holographic cube (extracted from AboutSection).
 */
export function HoloCube3D({
  faces = DEFAULT_FACES,
  reducedMotion = false,
}: {
  faces?: typeof DEFAULT_FACES;
  reducedMotion?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
      <span className="self-start font-mono text-[10px] text-cyan-300 uppercase">3D CORE MATRIX</span>
      <div className="my-5 flex h-24 w-24 items-center justify-center" style={{ perspective: 600 }}>
        <motion.div
          style={{ transformStyle: 'preserve-3d', width: 92, height: 92 }}
          animate={reducedMotion ? undefined : { rotateX: [0, 360], rotateY: [0, 360] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="relative"
        >
          {faces.map((face) => (
            <div
              key={face.label}
              style={{ transform: face.transform, backfaceVisibility: 'hidden' }}
              className={`absolute inset-0 flex items-center justify-center rounded-xl border ${face.border} bg-slate-950/85 font-mono text-[10px] font-bold ${face.text}`}
            >
              {face.label}
            </div>
          ))}
        </motion.div>
      </div>
      <span className="font-mono text-[9px] text-slate-500">PRESERVE-3D HUD</span>
    </div>
  );
}

/**
 * Animated 5-channel equalizer pulse bars (extracted from AboutSection).
 */
export function PulseEqualizer({
  bars = DEFAULT_BARS,
  reducedMotion = false,
}: {
  bars?: typeof DEFAULT_BARS;
  reducedMotion?: boolean;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span className="text-orange-300">PULSE</span>
        <Activity className="h-3.5 w-3.5 text-cyan-400" />
      </div>
      <div className="my-3 flex h-24 items-end justify-between gap-2 px-1">
        {bars.map((bar) => (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-20 w-full items-end rounded-md bg-slate-900/90 p-0.5">
              <motion.div
                className={`w-full rounded-sm bg-gradient-to-t ${bar.color}`}
                animate={reducedMotion ? { height: '75%' } : { height: bar.heights.map((h) => `${h}%`) }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: bar.delay }}
              />
            </div>
            <span className="font-mono text-[8px] text-slate-400">{bar.label}</span>
          </div>
        ))}
      </div>
      <span className="font-mono text-[9px] text-slate-500">5 ACTIVE DOMAINS</span>
    </div>
  );
}

/**
 * SVG offsetPath travelling energy signal telemetry diagram (requires `.cpu-pulse` CSS keyframe).
 */
export function CpuCircuitTelemetry({
  coreTitle = 'CORE',
  coreSubtitle = 'SYSTEMS',
  reducedMotion = false,
}: {
  coreTitle?: string;
  coreSubtitle?: string;
  reducedMotion?: boolean;
}) {
  const paths = [
    { d: 'M 20 30 H 115 Q 125 30 125 40 V 72', color: '#22d3ee', delay: '0s' },
    { d: 'M 20 130 H 115 Q 125 130 125 120 V 88', color: '#ff6b2c', delay: '0.8s' },
    { d: 'M 320 30 H 225 Q 215 30 215 40 V 72', color: '#8b5cf6', delay: '1.4s' },
    { d: 'M 320 130 H 225 Q 215 130 215 120 V 88', color: '#10b981', delay: '2.0s' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 p-4">
      <svg viewBox="0 0 340 160" className="h-32 w-full" aria-hidden="true">
        {paths.map((p, idx) => (
          <g key={idx}>
            <path d={p.d} fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <path d={p.d} fill="none" stroke={p.color} strokeOpacity="0.35" strokeWidth="1.2" />
            {!reducedMotion && (
              <circle
                r="4"
                fill={p.color}
                className="cpu-pulse"
                style={{ offsetPath: `path("${p.d}")`, animationDelay: p.delay }}
              />
            )}
          </g>
        ))}
        <rect x="120" y="54" width="100" height="52" rx="10" fill="#090e1d" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="170" y="78" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">
          {coreTitle}
        </text>
        <text x="170" y="94" textAnchor="middle" fill="#22d3ee" fontSize="8">
          {coreSubtitle}
        </text>
      </svg>
    </div>
  );
}
