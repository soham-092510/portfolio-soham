export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
}

export interface ExploringItem {
  id: string;
  title: string;
  subtitle: string;
  focus: string;
}

export const PROFILE = {
  name: 'Soham Haridas Gaikwad',
  shortName: 'Soham Gaikwad',
  monogram: 'SG',
  roleLine: 'AI / ML ENTHUSIAST • SOFTWARE DEVELOPER • INNOVATIVE ARCHITECT',
  headlineTop: 'Innovating With AI.',
  headlineBottom: 'Engineering Deep Systems.',
  rotatingRoles: [
    'AI & ML Systems Enthusiast',
    'Innovative Software Developer',
    'Multimodal & RAG Pipeline Architect',
    'Edge Computer Vision & MILP Builder',
    'Deep-Dive CSE Learner @ SPIT (8.09 CGPA)',
  ],
  subheadline:
    'I love learning AI & ML in depth and turning complex real-world problems into innovative, first-principles software solutions — spanning multimodal perception, mathematical optimization, kernel-level energy telemetry, edge vision, and graph forensics.',
  location: 'Mumbai, India',
  email: 'soham092510@gmail.com',
  phone: '+91 8788156563',
  resumeUrl: '/Soham_Gaikwad_Resume.pdf',
  profileImage: '/profile.jpg',
  portfolioUrl: 'https://portfolio-soham-two.vercel.app/',
  coreDomains: ['Artificial Intelligence', 'Machine Learning', 'Software Development'],
  educationSummary: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Sardar Patel Institute of Technology (SPIT), Mumbai',
    period: '2024 – 2028',
    cgpa: '8.09 / 10.0',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Computer Communication Networks',
      'Database Management Systems',
      'Computer Organisation & Architecture',
      'Data Science',
      'Software Engineering',
      'Theory of Computation',
    ],
  },
  aboutLead:
    'An AI & Software Development enthusiast obsessed with learning how systems work underneath — and inventing cleaner, measurable solutions from first principles.',
  aboutParagraphs: [
    'I am a 3rd-year Computer Science & Engineering student at Sardar Patel Institute of Technology (SPIT), Mumbai (8.09 CGPA) driven by deep curiosity across Artificial Intelligence, Machine Learning, and Software Engineering. Instead of stopping at surface-level API wrappers, I study the math, systems constraints, and failure modes underneath every problem.',
    'That mindset led me to build innovative solutions across multiple domains: ranking #13 out of 1,500+ participants solo in Hack Devengers 2.0 with LearnLens AI, formulating OR-Tools MILP battery dispatch for the Schneider Electric Challenge (GridPulse), profiling Intel/AMD RAPL energy via Linux eBPF in Green-Finance, engineering a <50ms edge ADAS pipeline in Drive-Shield, and building air-gapped Bitcoin AML graph forensics in BIT-SHIELD.',
  ],
  pillars: [
    {
      title: 'Deep AI & ML Craft',
      description:
        'Beyond prompt wrappers: hybrid vector + BM25 RAG, 9×8 perceptual dHash, Isolation Forest anomaly scoring, and multi-horizon forecasting.',
      metric: 'Learned in depth, proven in code',
    },
    {
      title: 'Innovative Problem Solving',
      description:
        'Combining Google OR-Tools MILP optimization, monocular pinhole kinematics, and stratified baselines to solve real engineering bottlenecks.',
      metric: 'First-principles mathematical rigor',
    },
    {
      title: 'Production Software Systems',
      description:
        '4+1 architectural modeling, FastAPI async/WebSockets, TimescaleDB, SHA-256 audit chains, and STRIDE/OWASP ASVS threat modeling.',
      metric: 'Built for reliability & auditability',
    },
  ],
  currentlyExploring: [
    {
      id: 'ai-depth',
      title: 'Deep AI & Agentic Systems',
      subtitle: 'State machines, hybrid retrieval & deterministic grounding',
      focus: 'Multi-agent orchestration with explicit abstention contracts, bounded memory, and verifiable citations.',
    },
    {
      id: 'multimodal',
      title: 'Multimodal & Edge Perception',
      subtitle: 'Synchronized vision, speech & kinematic inference',
      focus: 'Real-time Faster-Whisper STT, dHash slide deduplication, YOLO11 tracking, and temporal voting.',
    },
    {
      id: 'ai-systems',
      title: 'Kernel Telemetry & FinOps AI',
      subtitle: 'eBPF hardware instrumentation + cryptographic audit trails',
      focus: 'CNCF Kepler probes, Intel/AMD RAPL energy conservation models, and immutable SHA-256 hash chaining.',
    },
    {
      id: 'software-arch',
      title: '4+1 Software Architecture',
      subtitle: 'Pipe-and-Filter, Client-Server & Blackboard patterns',
      focus: 'Modular FastAPI ASGI services, TimescaleDB hypertables, Docker Compose, and automated pytest CI.',
    },
  ] as ExploringItem[],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/soham-092510',
      handle: 'soham-092510',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/soham-gaikwad-0207b4380/',
      handle: 'soham-gaikwad',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Soham092510/',
      handle: 'Soham092510',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:soham092510@gmail.com',
      handle: 'soham092510@gmail.com',
    },
  ] as SocialLink[],
};
