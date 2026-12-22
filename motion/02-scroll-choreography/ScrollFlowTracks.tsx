import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useMediaPreferences';

gsap.registerPlugin(ScrollTrigger);

interface FlowChip {
  label: string;
  tag: string;
  projectId: string;
  tone: 'cyan' | 'pink' | 'violet' | 'emerald' | 'amber';
}

const TOP_TRACK_ITEMS: FlowChip[] = [
  { label: 'LearnLens AI', tag: '64-bit dHash + Hybrid RAG', projectId: 'learnlens-ai', tone: 'cyan' },
  { label: 'GridPulse PS3', tag: 'Google OR-Tools MILP', projectId: 'gridpulse', tone: 'violet' },
  { label: 'Green-Finance', tag: 'CNCF Kepler eBPF + RAPL', projectId: 'green-finance', tone: 'emerald' },
  { label: 'Drive-Shield', tag: 'YOLO11 + ByteTrack ADAS', projectId: 'drive-shield', tone: 'amber' },
  { label: 'BIT-SHIELD', tag: 'Air-Gapped Graph AML', projectId: 'bit-shield', tone: 'pink' },
  { label: '6-Feature Gen AI', tag: 'Gemini + LangChain + FAISS', projectId: 'genai-bot-6', tone: 'cyan' },
];

const BOTTOM_TRACK_ITEMS: FlowChip[] = [
  { label: 'Rank #13 / 1,500+', tag: 'Hack Devengers 2.0 Solo', projectId: 'learnlens-ai', tone: 'amber' },
  { label: '101.4% Dispatch Eff.', tag: 'Schneider Electric PS3', projectId: 'gridpulse', tone: 'cyan' },
  { label: '96.2% Attribution', tag: '0.695 J / Banking Tx', projectId: 'green-finance', tone: 'emerald' },
  { label: '<50ms @ 30 FPS', tag: '6,000-Frame Ring Vault', projectId: 'drive-shield', tone: 'pink' },
  { label: '<350ms 2-Hop Triage', tag: '8 AML Motifs + 9-D ML', projectId: 'bit-shield', tone: 'violet' },
  { label: '16,407 MedQuAD Q&A', tag: '4-Language Auto RAG', projectId: 'genai-bot-6', tone: 'cyan' },
];

const TONE_BADGE = {
  cyan: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-300',
  pink: 'border-pink-400/35 bg-pink-500/10 text-pink-200 hover:border-pink-300',
  violet: 'border-violet-400/35 bg-violet-500/10 text-violet-200 hover:border-violet-300',
  emerald: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200 hover:border-emerald-300',
  amber: 'border-amber-400/35 bg-amber-500/10 text-amber-200 hover:border-amber-300',
};

export function ScrollFlowTracks({
  onOpenProject,
}: {
  onOpenProject: (projectId: string) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !wrapRef.current || !topTrackRef.current || !bottomTrackRef.current) return;

    const ctx = gsap.context(() => {
      // Row 1: Left -> Right as user scrolls down
      gsap.fromTo(
        topTrackRef.current,
        { x: -160 },
        {
          x: 90,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );

      // Row 2: Right -> Left as user scrolls down
      gsap.fromTo(
        bottomTrackRef.current,
        { x: 140 },
        {
          x: -110,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={wrapRef}
      aria-label="Scroll-driven capability flow"
      className="relative overflow-hidden border-y border-slate-800/80 bg-[#040712] py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#040712] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#040712] to-transparent sm:w-28"
      />

      {/* Track 1: Left -> Right */}
      <div ref={topTrackRef} className="flex w-max items-center gap-3 px-4 will-change-transform">
        {[...TOP_TRACK_ITEMS, ...TOP_TRACK_ITEMS].map((item, idx) => (
          <button
            key={`top-${item.projectId}-${idx}`}
            type="button"
            onClick={() => onOpenProject(item.projectId)}
            className={`group inline-flex shrink-0 items-center gap-2.5 rounded-2xl border px-4 py-2 text-left transition-all ${TONE_BADGE[item.tone]}`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 opacity-80" />
            <span className="font-['Space_Grotesk'] text-xs font-bold text-white sm:text-sm">
              {item.label}
            </span>
            <span className="font-mono text-[10px] opacity-80">{item.tag}</span>
            <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        ))}
      </div>

      {/* Track 2: Right -> Left */}
      <div
        ref={bottomTrackRef}
        className="mt-3 flex w-max items-center gap-3 px-4 will-change-transform"
      >
        {[...BOTTOM_TRACK_ITEMS, ...BOTTOM_TRACK_ITEMS].map((item, idx) => (
          <button
            key={`bot-${item.projectId}-${idx}`}
            type="button"
            onClick={() => onOpenProject(item.projectId)}
            className={`group inline-flex shrink-0 items-center gap-2.5 rounded-2xl border px-4 py-2 text-left transition-all ${TONE_BADGE[item.tone]}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="font-['Space_Grotesk'] text-xs font-bold text-white sm:text-sm">
              {item.label}
            </span>
            <span className="font-mono text-[10px] opacity-80">{item.tag}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
