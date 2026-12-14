export interface HeroHotspot {
  id: string;
  label: string;
  system: string;
  metric: string;
  description: string;
  projectId: string;
  position: [number, number, number];
  color: string;
}

export const HERO_HOTSPOTS: HeroHotspot[] = [
  {
    id: 'rag',
    label: 'Multimodal RAG',
    system: 'LearnLens AI',
    metric: 'Rank #13 / 1,500+ • 85% dHash frame cut',
    description: 'Synchronized Faster-Whisper STT & dHash slide capture feeding session-scoped RAG.',
    projectId: 'learnlens-ai',
    position: [1.85, 0.95, 0.65],
    color: '#22d3ee',
  },
  {
    id: 'milp',
    label: 'MILP Dispatch',
    system: 'GridPulse (PS3)',
    metric: '101.4% dispatch efficiency • 2.4 kW MAE',
    description: 'Google OR-Tools multi-period battery & EV optimization across 100 microgrid nodes.',
    projectId: 'gridpulse',
    position: [-1.75, 0.85, 0.85],
    color: '#3b82f6',
  },
  {
    id: 'ebpf',
    label: 'eBPF Telemetry',
    system: 'Green-Finance',
    metric: '96.2% attribution • ~0.695 J / transfer',
    description: 'Linux RAPL + CNCF Kepler energy profiling chained with SHA-256 double-entry proofs.',
    projectId: 'green-finance',
    position: [-1.45, -1.25, 0.95],
    color: '#10b981',
  },
  {
    id: 'graph',
    label: 'Graph AML ML',
    system: 'BIT-SHIELD',
    metric: '8 AML motifs • 100% air-gapped',
    description: 'NetworkX bipartite topology + Isolation Forest 5-lens risk fusion.',
    projectId: 'bit-shield',
    position: [1.55, -1.1, 0.9],
    color: '#8b5cf6',
  },
];
