export interface ProjectItem {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  link?: string;
  plateCode: string;
  aspectLabel: string;
  systemTag: string;
  spanClass: string;
  schematic: 'nl2sql' | 'diarization' | 'quantvista' | 'deepcut';
}

export interface CapabilityColumn {
  index: string;
  title: string;
  items: string[];
}

export interface TrackRecordRow {
  period: string;
  role: string;
  impact: string;
}

export interface CalibrationSpec {
  label: string;
  value: string;
}

export const PROFILE = {
  name: 'NAVNEETH PATNAIK',
  status: 'OPEN TO 2027 ROLES // PUNE · HYD · BLR · REMOTE',
  email: 'navneethptnk123@gmail.com',
  links: {
    github: 'https://github.com/navneethptnk',
    linkedin: 'https://www.linkedin.com/in/%20navneeth-patnaik-89449a293',
    resume: '/Resume.pdf',
    deepcut: 'https://deep-cut-pi.vercel.app',
  },
} as const;

export const HERO_DATA = {
  headlines: ['ANALYTICS.', 'APPLIED AI.', 'SYSTEMS.'],
  subheadline:
    'Turning ambiguous business problems into structured data pipelines, decision systems, and applied AI products.',
  metadata: [
    {
      label: 'TRACK',
      value: 'Data & Business Analytics / Applied AI Consulting',
    },
    {
      label: 'EDUCATION',
      value: 'B.Tech CSE, GITAM University (2027)',
    },
    {
      label: 'APPROACH',
      value: 'Analytical rigor + product design + persuasive communication',
    },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    id: 'nl2sql-autobi',
    title: 'NL2SQL & AUTOBI',
    subtitle: 'Business Intelligence Copilot',
    summary:
      'Natural-language BI copilot grounding SQL generation with schema-aware RAG and tool-using agents, enforcing read-only, syntax, and schema checks before execution across joins, aggregations, and KPIs.',
    stack: ['PYTHON', 'SQL', 'SCHEMA-AWARE RAG', 'LLM AGENTS'],
    plateCode: 'PLATE 01',
    aspectLabel: '1.85:1 // APPLIED AI',
    systemTag: 'GUARDRAILED NL2SQL',
    spanClass: 'lg:col-span-7',
    schematic: 'nl2sql',
  },
  {
    index: '02',
    id: 'speech-diarization-screening',
    title: 'SPEECH DIARIZATION SCREENING',
    subtitle: 'Capstone // Emotion & Mental Health PHQ-8 Pipeline',
    summary:
      'Clinical decision-support prototype turning DAIC-WOZ interview audio into PHQ-8 risk scores via PyAnnote diarization, information-bottleneck disentanglement on Wav2Vec 2.0, HuBERT, and WavLM, and XGBoost classification.',
    stack: ['PYANNOTE', 'WAV2VEC 2.0 / HUBERT / WAVLM', 'XGBOOST', 'SPEECH ML'],
    plateCode: 'PLATE 02',
    aspectLabel: '1.33:1 // AUDIO ML',
    systemTag: 'DAIC-WOZ // PHQ-8',
    spanClass: 'lg:col-span-5',
    schematic: 'diarization',
  },
  {
    index: '03',
    id: 'quantvista',
    title: 'QUANTVISTA',
    subtitle: 'Operational Analytics Platform',
    summary:
      'End-to-end analytics platform combining Python validation workflows and relational Power BI modeling with interactive DAX KPI drill-downs and Excel summary packs for technical and business users.',
    stack: ['PANDAS', 'POWER BI', 'DAX', 'POWER QUERY', 'EXCEL'],
    plateCode: 'PLATE 03',
    aspectLabel: '1.33:1 // ANALYTICS BI',
    systemTag: 'RELATIONAL KPI MODEL',
    spanClass: 'lg:col-span-5',
    schematic: 'quantvista',
  },
  {
    index: '04',
    id: 'deepcut',
    title: 'DEEPCUT (BETA V1.0.3)',
    subtitle: 'Multi-API Data Platform',
    summary:
      'Deployed web platform unifying TMDB, OMDb, RAWG, TVMaze (REST) and AniList (GraphQL) metadata in one PostgreSQL model secured with Row-Level Security, plus One-Click Vault Migration ETL for Letterboxd and IMDb CSVs.',
    stack: ['REACT', 'SUPABASE', 'POSTGRESQL RLS', 'VERCEL', 'REST & GRAPHQL'],
    link: 'https://deep-cut-pi.vercel.app',
    plateCode: 'PLATE 04',
    aspectLabel: '1.85:1 // PRODUCTION',
    systemTag: 'MULTI-API + VAULT ETL',
    spanClass: 'lg:col-span-7',
    schematic: 'deepcut',
  },
];

export const CAPABILITIES: CapabilityColumn[] = [
  {
    index: '01',
    title: 'ANALYTICS & BI',
    items: [
      'SQL & Relational Modeling (Star Schema, Oracle 21c)',
      'Python (Pandas, Data Validation Pipelines)',
      'Power BI (DAX, Power Query) & Microsoft Excel',
    ],
  },
  {
    index: '02',
    title: 'APPLIED AI & WEB',
    items: [
      'LLM Integration & Workflow Architecture',
      'React, JavaScript, HTML/CSS, Tailwind',
      'Supabase, Vercel, REST API Orchestration',
    ],
  },
  {
    index: '03',
    title: 'CONSULTING & DELIVERY',
    items: [
      'Structured Problem Solving & Scoping',
      'Executive Storytelling & Stakeholder Alignment',
      'End-to-End Product & Web Delivery',
    ],
  },
];

export const TRACK_RECORD: TrackRecordRow[] = [
  {
    period: '2021 — 2024',
    role: 'Freelance Web Developer',
    impact:
      'Designed, built, and shipped custom web interfaces and brand-aligned digital products for clients.',
  },
  {
    period: '2025',
    role: 'Team Lead, Smart India Hackathon',
    impact:
      'Architected a React-based career guidance platform focused on reducing student dropout rates.',
  },
  {
    period: '2023 — 2027',
    role: 'B.Tech Computer Science & Engineering, GITAM University',
    impact:
      'Coursework in Data Analytics, AI, DBMS, and Cloud Foundations (Azure AZ-900 coursework).',
  },
];

export const CALIBRATION_SPECS: CalibrationSpec[] = [
  {
    label: 'ARCHIVING:',
    value: 'Global Cinema, Anime & Games',
  },
  {
    label: 'MECHANICAL:',
    value: 'Vintage Seiko 66-7100',
  },
  {
    label: 'OPERATING SYSTEM:',
    value: 'High-signal, zero clutter',
  },
];
