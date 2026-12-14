export type TimelineKind = 'Education' | 'Internship' | 'Competition' | 'Program' | 'Project';

export interface TimelineEntry {
  id: string;
  period: string;
  kind: TimelineKind;
  title: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  certificatePdf?: string;
  certificateImage?: string;
  verifyUrl?: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'hack-devengers-2026',
    period: 'September 2026',
    kind: 'Competition',
    title: 'Rank #13 / 1,500+ Nationwide (Solo) — Hack Devengers 2.0',
    organization: 'Devengers Community & Tech Partners (Unstop)',
    location: 'National Online Hackathon',
    summary:
      'Competed solo in my first competitive hackathon against 1,500+ participants and multi-member teams, placing #13 overall (Top 50 Finalist) with LearnLens AI.',
    highlights: [
      'Engineered and demonstrated LearnLens AI (live Chrome capture + Faster-Whisper + dHash + session-scoped RAG AI Teacher).',
      'Awarded official Certificate of Achievement for Top 50 / Rank #13 performance.',
    ],
    tags: ['Solo Finalist', 'Rank #13', 'Multimodal AI', 'LearnLens AI'],
    certificateImage: '/Hack_Devengers_Rank.jpeg',
  },
  {
    id: 'schneider-gridpulse-2026',
    period: '2026',
    kind: 'Competition',
    title: 'Schneider Electric Innovation Challenge (PS3) — GridPulse',
    organization: 'Schneider Electric Innovation Challenge',
    location: 'Mumbai / India',
    summary:
      'Built GridPulse (NeighbourFlex), a 100-endpoint microgrid intelligence & OR-Tools MILP battery dispatch platform with sub-2s WebSocket streaming and CI/CD.',
    highlights: [
      'Achieved 101.4% planned-vs-measured MILP dispatch efficiency and 2.4 kW MAE multi-horizon forecasting.',
      'Shipped live frontend, backend API docs, and automated GitHub Actions pytest pipeline.',
    ],
    tags: ['Google OR-Tools', 'MILP', 'TimescaleDB', 'FastAPI'],
  },
  {
    id: 'nvidia-fortinet-2026',
    period: 'September 2026',
    kind: 'Program',
    title: 'NVIDIA LLMs Deployment & Fortinet Cloud Security Credentials',
    organization: 'Whizlabs (Coursera) & Fortinet Training Institute',
    location: 'Verified Online Credentials',
    summary:
      'Completed specialized training in end-to-end LLM lifecycle optimization (PEFT, RLHF, ONNX) and enterprise Zero-Trust cloud network security.',
    highlights: [
      'NVIDIA: LLMs & Generative AI Deployment (Coursera ID: 37BAUKB7LFXW).',
      'Fortinet: Cybersecurity and Cloud Fundamentals 1.0 (Credential ID: 0773903318SG).',
    ],
    tags: ['PEFT / RLHF', 'ONNX', 'Zero Trust', 'Cloud Security'],
    certificatePdf: '/Certificates/Coursera Certificate.pdf',
    verifyUrl: 'https://coursera.org/share/216c5e532ed1483d0495471b35924660',
  },
  {
    id: 'deloitte-forage-2026',
    period: 'August 2026',
    kind: 'Program',
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    organization: 'Deloitte Australia via Forage',
    location: 'Virtual Simulation',
    summary:
      'Analyzed operational machine telemetry in Tableau for downtime insights and performed compensation/equality threshold modeling in Excel.',
    highlights: [
      'Built interactive factory telemetry downtime dashboards.',
      'Applied forensic data modeling and conditional classification workflows (Credential ID: 6a722c36635b58f231ea6585).',
    ],
    tags: ['Tableau', 'Telemetry Analytics', 'Data Modeling'],
    certificatePdf: '/Certificates/Deolite_Certificate.pdf',
    verifyUrl:
      'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a722a038606644659376a0c_1786385024676_completion_certificate.pdf',
  },
  {
    id: 'elevanceskills-intern-2026',
    period: 'July 2026',
    kind: 'Internship',
    title: 'Real-Time Gen AI Project Intern',
    organization: 'ElevanceSkills',
    location: 'Mentor-Guided Remote Internship',
    summary:
      'Extended a base retrieval-augmented chatbot (Gemini + LangChain + FAISS) into 6 production-style AI systems on one shared codebase.',
    highlights: [
      'Shipped VADER sentiment adaptation, 16k+ MedQuAD XML parser, incremental FAISS indexing, arXiv assistant, multimodal memory, and 4-language support.',
      'Navigated API rate limits, strict RAG abstention grounding, and LangChain dependency pins.',
    ],
    tags: ['Internship', 'LangChain', 'FAISS', 'Gemini API'],
    certificatePdf: '/Certificates/elevanceskills-Data-Science-Internship-Certificate.pdf',
    verifyUrl: 'https://www.elevanceskills.com/certificates/6a55dcf6d8d2b182c913194a',
  },
  {
    id: 'codewithharry-ds-2026',
    period: 'March 2026',
    kind: 'Program',
    title: 'Data Science with Python Certification',
    organization: 'CodeWithHarry',
    location: 'Coursework Credential',
    summary:
      'Completed end-to-end Python data science workflows spanning NumPy, Pandas, Matplotlib/Seaborn, Scikit-learn, and foundational neural networks.',
    highlights: [
      'Built reproducible regression/classification pipelines and exploratory visual analyses.',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'EDA'],
    certificatePdf: '/Certificates/The_Ultimate_Job_Ready_Data_Science_Course_Certificate.pdf',
    verifyUrl: 'https://drive.google.com/file/d/1kx4WPUlmNdJOGUsoOduBc3oISxOb48hV/view',
  },
  {
    id: 'spit-btech-2024',
    period: '2024 – 2028',
    kind: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Sardar Patel Institute of Technology (SPIT)',
    location: 'Mumbai, India',
    summary:
      'Pursuing undergraduate studies in Computer Science & Engineering with a 8.09 CGPA alongside independent systems, AI/ML, and hackathon engineering.',
    highlights: [
      'Core coursework: DAA, Operating Systems, Computer Communication Networks, DBMS, COA, Data Science, Software Engineering, Theory of Computation.',
      'Built 9+ engineering projects spanning multimodal AI, eBPF observability, edge computer vision, and graph forensics.',
    ],
    tags: ['CGPA 8.09', 'SPIT Mumbai', 'CS Core'],
  },
];
