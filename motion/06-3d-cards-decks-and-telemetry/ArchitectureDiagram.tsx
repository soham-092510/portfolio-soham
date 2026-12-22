import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, Cpu } from 'lucide-react';
import type { ArchEdge, ArchNode, TraceStep } from '../../data/projects';

const TONE_MAP = {
  cyan: { stroke: '#0891b2', fill: '#ecfeff', badge: '#0e7490', dot: '#06b6d4' },
  blue: { stroke: '#2563eb', fill: '#eff6ff', badge: '#1d4ed8', dot: '#3b82f6' },
  violet: { stroke: '#7c3aed', fill: '#f5f3ff', badge: '#6d28d9', dot: '#8b5cf6' },
  emerald: { stroke: '#059669', fill: '#ecfdf5', badge: '#047857', dot: '#10b981' },
  amber: { stroke: '#d97706', fill: '#fffbeb', badge: '#b45309', dot: '#f59e0b' },
};

export function ArchitectureDiagram({
  caption,
  subsystems,
  nodes,
  edges,
  traceSteps,
  compact = false,
}: {
  caption: string;
  subsystems?: { name: string; spec: string }[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  traceSteps?: TraceStep[];
  compact?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const [traceIdx, setTraceIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Reset when switching project
  useEffect(() => {
    setSelectedId(nodes[0]?.id ?? '');
    setTraceIdx(0);
    setIsPlaying(false);
  }, [caption, nodes]);

  // Auto-advance trace simulation when playing
  useEffect(() => {
    if (!isPlaying || !traceSteps?.length) return;
    const timer = setInterval(() => {
      setTraceIdx((prev) => {
        const next = (prev + 1) % traceSteps.length;
        setSelectedId(traceSteps[next].nodeId);
        return next;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [isPlaying, traceSteps]);

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const activeStep = traceSteps?.find((s) => s.nodeId === selectedId) ?? traceSteps?.[traceIdx];
  const getNode = (id: string) => nodes.find((n) => n.id === id);

  const handleStepNext = () => {
    if (!traceSteps?.length) return;
    setIsPlaying(false);
    const next = (traceIdx + 1) % traceSteps.length;
    setTraceIdx(next);
    setSelectedId(traceSteps[next].nodeId);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Header + Trace Simulator Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[10px] font-semibold tracking-widest text-cyan-700 uppercase">
            Interactive Engineering Blueprint
          </span>
          <p className="text-xs font-semibold text-slate-800">{caption}</p>
        </div>

        {traceSteps && traceSteps.length > 0 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (!isPlaying && traceSteps.length) {
                  setSelectedId(traceSteps[traceIdx].nodeId);
                }
                setIsPlaying((p) => !p);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                isPlaying
                  ? 'bg-cyan-600 text-white'
                  : 'border border-slate-300 bg-slate-50 text-slate-800 hover:border-cyan-500 hover:text-cyan-700'
              }`}
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isPlaying ? 'Pause Trace' : 'Trace Flow'}
            </button>
            <button
              type="button"
              onClick={handleStepNext}
              aria-label="Next execution step"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:border-cyan-500 hover:text-cyan-700"
            >
              Step <SkipForward className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {/* Live Execution Trace Banner */}
      {activeStep && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-cyan-200 bg-cyan-50/70 px-3 py-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-cyan-700 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
              STEP {activeStep.step}/{traceSteps?.length}
            </span>
            <span className="font-semibold text-slate-900">{activeStep.title}:</span>
            <span className="text-slate-700">{activeStep.payload}</span>
          </div>
        </div>
      )}

      {/* Mobile Pan Hint */}
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-slate-500 sm:hidden">
        <span>Tap any node to inspect</span>
        <span>Swipe horizontally →</span>
      </div>

      {/* Responsive SVG Node Graph */}
      <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-50/80">
        <svg
          viewBox="0 0 960 440"
          className={`w-full min-w-[660px] ${compact ? 'h-60 sm:h-72' : 'h-72 sm:h-88'}`}
          role="img"
          aria-label={caption}
        >
          <defs>
            <pattern id="archGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#e2e8f0" strokeWidth="0.7" />
            </pattern>
            <marker
              id="archArrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
            <marker
              id="archArrowActive"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
            </marker>
          </defs>

          <rect width="960" height="440" fill="url(#archGrid)" />

          {/* Edges + Animated Flow Pulses */}
          {edges.map((edge, idx) => {
            const from = getNode(edge.from);
            const to = getNode(edge.to);
            if (!from || !to) return null;
            const isHighlighted = selectedId === from.id || selectedId === to.id;
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2;
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const len = Math.hypot(dx, dy) || 1;
            const x1 = from.x + (dx / len) * 74;
            const y1 = from.y + (dy / len) * 32;
            const x2 = to.x - (dx / len) * 78;
            const y2 = to.y - (dy / len) * 32;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#0284c7' : '#94a3b8'}
                  strokeWidth={isHighlighted ? 2.5 : 1.5}
                  className="arch-edge-animated"
                  markerEnd={isHighlighted ? 'url(#archArrowActive)' : 'url(#archArrow)'}
                />
                {edge.label && (
                  <g transform={`translate(${midX}, ${midY - 8})`}>
                    <rect
                      x="-46"
                      y="-10"
                      width="92"
                      height="18"
                      rx="9"
                      fill="#ffffff"
                      stroke={isHighlighted ? '#0284c7' : '#cbd5e1'}
                      strokeWidth="1"
                    />
                    <text
                      textAnchor="middle"
                      y="3"
                      fill={isHighlighted ? '#0369a1' : '#475569'}
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Interactive Component Nodes */}
          {nodes.map((node, idx) => {
            const tone = TONE_MAP[node.tone];
            const isSelected = node.id === selectedId;
            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                onClick={() => {
                  setIsPlaying(false);
                  setSelectedId(node.id);
                  const stepMatch = traceSteps?.findIndex((s) => s.nodeId === node.id) ?? -1;
                  if (stepMatch >= 0) setTraceIdx(stepMatch);
                }}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsPlaying(false);
                    setSelectedId(node.id);
                  }
                }}
              >
                <rect
                  x={node.x - 88}
                  y={node.y - 38}
                  width="176"
                  height="76"
                  rx="14"
                  fill={isSelected ? tone.fill : '#ffffff'}
                  stroke={isSelected ? tone.stroke : '#cbd5e1'}
                  strokeWidth={isSelected ? 2.5 : 1.4}
                />
                <circle cx={node.x - 70} cy={node.y - 18} r="4" fill={tone.dot} />
                <text
                  x={node.x - 60}
                  y={node.y - 15}
                  fill={tone.badge}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {node.layer.toUpperCase()}
                </text>
                <text
                  x={node.x - 74}
                  y={node.y + 6}
                  fill="#0f172a"
                  fontSize="11.5"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="700"
                >
                  {node.label.length > 23 ? `${node.label.slice(0, 21)}..` : node.label}
                </text>
                <text
                  x={node.x - 74}
                  y={node.y + 23}
                  fill="#475569"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.tech.length > 26 ? `${node.tech.slice(0, 24)}..` : node.tech}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Selected Component Inspector */}
      {selectedNode && (
        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: TONE_MAP[selectedNode.tone].dot }}
              />
              <span className="font-['Space_Grotesk'] text-sm font-bold text-slate-900">
                {selectedNode.label}
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                {selectedNode.layer}
              </span>
              {selectedNode.ioContract && (
                <span className="rounded-md bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-800 ring-1 ring-cyan-200">
                  {selectedNode.ioContract}
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] font-medium text-cyan-700">
              {selectedNode.tech}
            </span>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-slate-800">{selectedNode.role}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{selectedNode.detail}</p>
        </div>
      )}

      {/* Subsystem Specs Grid */}
      {subsystems && subsystems.length > 0 && (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {subsystems.map((sub) => (
            <div
              key={sub.name}
              className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2"
            >
              <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-700" />
              <div className="min-w-0">
                <span className="flex items-center gap-1 text-[11px] font-bold text-slate-900">
                  {sub.name}
                </span>
                <span className="block font-mono text-[10px] text-slate-600">{sub.spec}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
