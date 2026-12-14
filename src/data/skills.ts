export type SkillCategory = 'AI / ML' | 'Systems & Backend' | 'Frontend & Viz' | 'Data & DevOps';

export interface SkillKeycap {
  id: string;
  code: string; // short keycap legend like PY, TS, R3F
  name: string;
  category: SkillCategory;
  accent: 'cyan' | 'blue' | 'violet' | 'emerald' | 'amber';
  builtWith: string;
  evidenceNote: string;
  projectIds: string[];
}

export const SKILL_KEYCAPS: SkillKeycap[] = [
  {
    id: 'python',
    code: 'PY',
    name: 'Python',
    category: 'AI / ML',
    accent: 'cyan',
    builtWith: 'Core language across all 6 flagship AI, optimization, vision, and forensics backends.',
    evidenceNote: 'Verified across LearnLens AI, GridPulse, Green-Finance, Drive-Shield, BIT-SHIELD, and ElevanceSkills.',
    projectIds: ['learnlens-ai', 'gridpulse', 'green-finance', 'drive-shield', 'bit-shield', 'genai-bot-6'],
  },
  {
    id: 'fastapi',
    code: 'FAPI',
    name: 'FastAPI & WebSockets',
    category: 'Systems & Backend',
    accent: 'emerald',
    builtWith: 'Async ASGI REST + full-duplex WebSocket streaming backends with Swagger/OpenAPI docs.',
    evidenceNote: 'Powers live Render deployments for LearnLens AI, GridPulse, Green-Finance, Drive-Shield, and BIT-SHIELD.',
    projectIds: ['learnlens-ai', 'gridpulse', 'green-finance', 'drive-shield', 'bit-shield'],
  },
  {
    id: 'rag-langchain',
    code: 'RAG',
    name: 'RAG, LangChain & FAISS',
    category: 'AI / ML',
    accent: 'violet',
    builtWith: 'Session-scoped vector namespaces, incremental FAISS indexing, and 16k+ MedQuAD retrieval.',
    evidenceNote: 'Verified in LearnLens AI, 6-Feature Gen AI Suite, and RAG Teaching Assistant.',
    projectIds: ['learnlens-ai', 'genai-bot-6', 'rag-teaching-assistant'],
  },
  {
    id: 'gemini-llm',
    code: 'LLM',
    name: 'LLMs, Gemini & PEFT',
    category: 'AI / ML',
    accent: 'cyan',
    builtWith: 'Multimodal text+image reasoning, query rewriting, Ollama local models, and NVIDIA LLM deployment concepts.',
    evidenceNote: 'Backed by NVIDIA/Coursera credential (37BAUKB7LFXW) and ElevanceSkills internship.',
    projectIds: ['learnlens-ai', 'genai-bot-6', 'rag-teaching-assistant'],
  },
  {
    id: 'pytorch-cv',
    code: 'YOLO',
    name: 'PyTorch, YOLO & OpenCV',
    category: 'AI / ML',
    accent: 'amber',
    builtWith: '30 FPS edge ADAS object detection, ByteTrack/SORT tracking, and perceptual dHash slide diffing.',
    evidenceNote: 'Used in Drive-Shield (<45ms edge pipeline) and LearnLens AI (85% frame bandwidth reduction).',
    projectIds: ['drive-shield', 'learnlens-ai'],
  },
  {
    id: 'or-tools',
    code: 'MILP',
    name: 'Google OR-Tools (MILP)',
    category: 'AI / ML',
    accent: 'blue',
    builtWith: 'Mixed-Integer Linear Programming optimization for 100-endpoint microgrid battery & EV dispatch.',
    evidenceNote: 'Achieved 101.4% planned-vs-measured dispatch efficiency in GridPulse (Schneider Electric PS3).',
    projectIds: ['gridpulse'],
  },
  {
    id: 'ebpf-kepler',
    code: 'eBPF',
    name: 'CNCF Kepler & Prometheus',
    category: 'Systems & Backend',
    accent: 'emerald',
    builtWith: 'Microsecond Linux RAPL CPU/DRAM energy profiling, PromQL pipelines, and 7-panel Grafana v11 observability.',
    evidenceNote: '96.2% attribution fidelity (~0.695 J/transfer) in Green-Finance.',
    projectIds: ['green-finance'],
  },
  {
    id: 'typescript-react',
    code: 'TS/R',
    name: 'TypeScript & React 18/19',
    category: 'Frontend & Viz',
    accent: 'cyan',
    builtWith: 'Live multimodal capture cockpits, Recharts grid dashboards, Cytoscape.js SOC canvases, and this portfolio.',
    evidenceNote: 'Production SPAs deployed for LearnLens AI, GridPulse, and BIT-SHIELD.',
    projectIds: ['learnlens-ai', 'gridpulse', 'bit-shield'],
  },
  {
    id: 'databases',
    code: 'SQL',
    name: 'PostgreSQL, TimescaleDB & SQLite',
    category: 'Data & DevOps',
    accent: 'blue',
    builtWith: 'Pessimistic row-locked ACID ledgers, TimescaleDB time-series telemetry, and WAL-mode SQLite indices.',
    evidenceNote: 'Verified across Green-Finance, GridPulse, LearnLens AI, Drive-Shield, and BIT-SHIELD.',
    projectIds: ['green-finance', 'gridpulse', 'learnlens-ai', 'drive-shield', 'bit-shield'],
  },
  {
    id: 'networkx',
    code: 'GRAPH',
    name: 'NetworkX & Isolation Forest',
    category: 'AI / ML',
    accent: 'violet',
    builtWith: 'Directed bipartite Address-Transaction topology mining, 8 AML motifs, and unsupervised outlier fusion.',
    evidenceNote: 'Core forensic graph ML engine inside air-gapped BIT-SHIELD.',
    projectIds: ['bit-shield'],
  },
  {
    id: 'tabular-ml',
    code: 'GBDT',
    name: 'LightGBM, XGBoost & SHAP',
    category: 'Data & DevOps',
    accent: 'amber',
    builtWith: 'Stacked demand forecasting ensembles, Optuna tuning, VIF collinearity checks, and SHAP explanations.',
    evidenceNote: 'Verified in HyperLocal Demand Forecaster V2 and FIFA World Cup Regression Analysis.',
    projectIds: ['hyperlocal-forecaster', 'fifa-regression'],
  },
  {
    id: 'devops-ci',
    code: 'DCKR',
    name: 'Docker, CI/CD & Linux',
    category: 'Data & DevOps',
    accent: 'emerald',
    builtWith: 'Multi-stage Docker builds, Docker Compose, GitHub Actions pytest pipelines, and Render Blueprints.',
    evidenceNote: 'Verified CI workflow in GridPulse and containerized deployments across Render.',
    projectIds: ['gridpulse', 'learnlens-ai', 'green-finance'],
  },
];

export const CORE_CS_TOPICS = [
  'Data Structures & Algorithms',
  'Operating Systems',
  'Computer Networks (TCP/IP, Routing)',
  'DBMS & ACID Transactions',
  'Computer Architecture',
  'Theory of Computation',
  'SHA-256 & ISO/IEC 27037 Forensics',
  'C & Java Programming',
];
