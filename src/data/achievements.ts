export interface StatCounter {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface AchievementHighlight {
  id: string;
  kind: 'Competition Award' | 'Academic Record';
  title: string;
  subtitle: string;
  period: string;
  description: string;
  image: string;
  evidenceButtons: {
    label: string;
    imageSrc: string;
    title: string;
    desc: string;
  }[];
}

export interface CertificateItem {
  id: string;
  badge: string;
  kind: 'Achievement' | 'Participation' | 'Internship' | 'Course & Simulation';
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  imageSrc: string;
  pdfSrc?: string;
  bullets: string[];
}

export const ACHIEVEMENT_STATS: StatCounter[] = [
  {
    id: 'rank',
    value: 13,
    prefix: '#',
    suffix: '',
    label: 'Hack Devengers 2.0',
    detail: 'Solo rank out of 1,500+ participants',
  },
  {
    id: 'cgpa',
    value: 8,
    suffix: '.09',
    label: 'SPIT CSE CGPA',
    detail: 'B.Tech Computer Science (2024–2028)',
  },
  {
    id: 'projects',
    value: 9,
    suffix: '+',
    label: 'Engineered Systems',
    detail: 'AI, MILP, eBPF, Vision & Graph ML',
  },
  {
    id: 'certs',
    value: 7,
    suffix: '',
    label: 'Verified Credentials',
    detail: 'Internship, NVIDIA, Fortinet, Deloitte & Hackathon',
  },
];

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    id: 'hack-devengers',
    kind: 'Competition Award',
    title: 'Rank #13 out of 1,500+ Participants Nationwide (Solo)',
    subtitle: 'Hack Devengers 2.0 • Devengers Community & Unstop',
    period: 'September 2026',
    description:
      'Competed as a solo developer in my first national-level hackathon against 1,500+ participants and established teams. Engineered and demonstrated LearnLens AI, placing Rank #13 overall on the official leaderboard and earning the Top 50 Certificate of Achievement.',
    image: '/Hack_Devengers_Rank.jpeg',
    evidenceButtons: [
      {
        label: 'Leaderboard (Rank #13)',
        imageSrc: '/Hack_Devengers_Rank.jpeg',
        title: 'Hack Devengers 2.0 Official Leaderboard — Rank #13',
        desc: 'Official Unstop leaderboard showing Rank #13 out of 1,500+ participants for LearnLens AI.',
      },
      {
        label: 'Achievement Certificate',
        imageSrc: '/Hack_Devengers_Certificate.jpg',
        title: 'Hack Devengers 2.0 — Certificate of Achievement',
        desc: 'Official Certificate of Achievement awarded for Top 50 / Rank #13 performance.',
      },
      {
        label: 'Participation Certificate',
        imageSrc: '/Hack_Devengers_Participation.jpg',
        title: 'Hack Devengers 2.0 — Certificate of Participation',
        desc: 'Official Unstop Certificate of Participation for Hack Devengers 2.0 (separate from Achievement award).',
      },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-hack-devengers',
    badge: 'Top 50 Finalist • Rank #13 / 1,500+',
    kind: 'Achievement',
    title: 'Hack Devengers 2.0 — Certificate of Achievement',
    issuer: 'Devengers Community & Tech Partners (Unstop)',
    date: 'September 2026',
    imageSrc: '/Hack_Devengers_Certificate.jpg',
    bullets: [
      'Secured Rank #13 nationwide competing solo against 1,500+ participants with LearnLens AI.',
      'Awarded official Certificate of Achievement (distinct from standard participation certificate).',
    ],
  },
  {
    id: 'cert-elevance-intern',
    badge: 'Project Internship',
    kind: 'Internship',
    title: 'Real-Time Gen AI Project Internship',
    issuer: 'ElevanceSkills',
    date: 'July 2026',
    verifyUrl: 'https://www.elevanceskills.com/certificates/6a55dcf6d8d2b182c913194a',
    imageSrc: '/elevanceskills-Data-Science-Internship-Certificate.png',
    pdfSrc: '/Certificates/elevanceskills-Data-Science-Internship-Certificate.pdf',
    bullets: [
      'Extended a base RAG chatbot into 6 production-style AI systems on one shared codebase.',
      'Implemented VADER sentiment adaptation, 16k+ MedQuAD XML Q&A, incremental FAISS, and multilingual support.',
    ],
  },
  {
    id: 'cert-elevance-training',
    badge: 'Gen AI Training',
    kind: 'Course & Simulation',
    title: 'Real-Time Gen AI Project Training',
    issuer: 'ElevanceSkills',
    date: 'July 2026',
    verifyUrl: 'https://www.elevanceskills.com/certificates/6a521666f2f606fb09475bea',
    imageSrc: '/elevanceskills-Data-Science-Training-Certificate.png',
    pdfSrc: '/Certificates/elevanceskills-Data-Science-Training-Certificate.pdf',
    bullets: [
      'Practical training on Google Gemini API, LangChain orchestration, and FAISS vector embeddings.',
      'Covered query rewriting, prompt contracts, and context retention.',
    ],
  },
  {
    id: 'cert-nvidia',
    badge: 'NVIDIA / Generative AI',
    kind: 'Course & Simulation',
    title: 'NVIDIA: Large Language Models (LLMs) and Generative AI Deployment',
    issuer: 'Whizlabs • Coursera',
    date: 'September 2026',
    credentialId: '37BAUKB7LFXW',
    verifyUrl: 'https://coursera.org/share/216c5e532ed1483d0495471b35924660',
    imageSrc: '/Coursera_Certificate.png',
    pdfSrc: '/Certificates/Coursera Certificate.pdf',
    bullets: [
      'End-to-end LLM lifecycle: training prep, PEFT, Instruction Tuning, RLHF, and Perplexity evaluation.',
      'Model optimization and ONNX conversion workflows for NVIDIA deployment targets.',
    ],
  },
  {
    id: 'cert-fortinet',
    badge: 'Cybersecurity & Cloud',
    kind: 'Course & Simulation',
    title: 'Cybersecurity and Cloud Fundamentals 1.0',
    issuer: 'Fortinet Training Institute',
    date: 'September 2026',
    credentialId: '0773903318SG',
    imageSrc: '/Fortinet_Certificate.png',
    pdfSrc: '/Certificates/0773903318SG.pdf',
    bullets: [
      'Cloud defense strategies, shared responsibility models, and multi-tenant threat vectors.',
      'Next-Generation Firewalls (NGFW), Zero-Trust Network Access (ZTNA), and security fabrics.',
    ],
  },
  {
    id: 'cert-deloitte',
    badge: 'Data Analytics Simulation',
    kind: 'Course & Simulation',
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'August 2026',
    credentialId: '6a722c36635b58f231ea6585',
    verifyUrl:
      'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a722a038606644659376a0c_1786385024676_completion_certificate.pdf',
    imageSrc: '/Deolite_Certificate.png',
    pdfSrc: '/Certificates/Deolite_Certificate.pdf',
    bullets: [
      'Factory telemetry downtime visualization in Tableau and compensation equality modeling in Excel.',
      'Applied forensic technology classification workflows.',
    ],
  },
  {
    id: 'cert-ds-python',
    badge: 'Python & ML Foundations',
    kind: 'Course & Simulation',
    title: 'Data Science with Python',
    issuer: 'CodeWithHarry',
    date: 'March 2026',
    verifyUrl: 'https://drive.google.com/file/d/1kx4WPUlmNdJOGUsoOduBc3oISxOb48hV/view',
    imageSrc: '/datascience_python.jpg',
    pdfSrc: '/Certificates/The_Ultimate_Job_Ready_Data_Science_Course_Certificate.pdf',
    bullets: [
      'End-to-end EDA, Scikit-learn regression/classification, NumPy, Pandas, and Matplotlib/Seaborn.',
      'Foundational neural network weights and LLM architecture concepts.',
    ],
  },
];
