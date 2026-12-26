/**
 * All site content lives here. The resume (public/BHUPENDRA_SINGH_CV.pdf) is the
 * source of truth: change a fact there first, then mirror it in this file.
 */

export const profile = {
  name: 'Bhupendra Singh',
  initials: 'BS',
  headline: 'Generative AI and LLM Engineering',
  role: 'Associate Data Analyst',
  company: 'Sagility',
  location: 'Bangalore, India',
  email: 'bhupendrashekhawat2322@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bhupendra-singh-shekhawat-3791372a5/',
  github: 'https://github.com/Bhupendra-DS',
  resumePdf: '/BHUPENDRA_SINGH_CV.pdf',
  resumeFileName: 'Bhupendra_Singh_Resume.pdf',
  resumePages: ['/resume-page-1.webp', '/resume-page-2.webp'],
};

export const sections = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const heroMetrics = [
  { value: '89%', label: 'call-classification accuracy', context: 'up from 60–65%' },
  { value: '≤30 min', label: 'per pipeline run', context: 'down from 2–3 hours' },
  { value: '7', label: 'clients live', context: 'deployed to client VMs' },
  { value: '1,000+', label: 'transcripts per run', context: 'streamed through RabbitMQ' },
];

export interface FlowStep {
  label: string;
  note: string;
}

export interface Comparison {
  label: string;
  before: { text: string; value: number };
  after: { text: string; value: number };
  max: number;
  better: 'higher' | 'lower';
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  period: string;
  summary: string;
  problem: string;
  solution: string;
  flow: FlowStep[];
  features: { title: string; body: string }[];
  outcomes: string[];
  comparisons?: Comparison[];
  stack: string[];
  repo?: { label: string; href: string };
  note?: string;
}

export const projects: Project[] = [
  {
    slug: 'transcript-intelligence',
    title: 'GenAI Transcript Intelligence Pipeline',
    kind: 'Production system at Sagility',
    period: 'Jun 2026 – Present',
    summary:
      'An event-driven LLM pipeline that classifies and summarizes healthcare contact-center calls, then delivers the results to operations teams as Excel reports.',
    problem:
      'Transcripts were processed in blocking batch runs that took 2–3 hours, and call classification was right only 60–65% of the time. Operations and audit teams relied on manual review.',
    solution:
      'I rebuilt the flow around RabbitMQ streaming, moved linear scripts into LangGraph for stateful control and retries, and strengthened the prompts, regex rules and label handling behind classification with LLaMA on Amazon Bedrock.',
    flow: [
      { label: 'Call transcripts', note: '1,000+ per run' },
      { label: 'RabbitMQ', note: 'Streaming replaces batch' },
      { label: 'LangGraph', note: 'State, control flow, retries' },
      { label: 'Amazon Bedrock', note: 'LLaMA classifies, Nova summarizes' },
      { label: 'Validation', note: 'Checked against ground truth' },
      { label: 'Excel reports', note: 'Delivered to operations' },
    ],
    features: [
      {
        title: 'Hierarchical classification',
        body: 'LLaMA on Bedrock, supported by stronger prompts, corrected regex rules and normalized label aliases.',
      },
      {
        title: 'After-call-work summaries',
        body: 'Amazon Nova generates the summaries, which are checked against operations feedback to surface quality gaps.',
      },
      {
        title: 'Traceable accuracy reporting',
        body: 'A reporting tool compares predictions with ground truth and attaches transcript excerpts to every mismatch.',
      },
      {
        title: 'Client rollout',
        body: 'For each client the pipeline is obfuscated, containerized with Docker, deployed to client VMs and maintained after release.',
      },
    ],
    outcomes: ['Live for 7 clients', '1,000+ call transcripts processed per run'],
    comparisons: [
      {
        label: 'Classification accuracy',
        before: { text: '60–65%', value: 65 },
        after: { text: '89%', value: 89 },
        max: 100,
        better: 'higher',
      },
      {
        label: 'Run time',
        before: { text: '2–3 hours', value: 180 },
        after: { text: '30 min or less', value: 30 },
        max: 180,
        better: 'lower',
      },
    ],
    stack: ['Python', 'LangGraph', 'Amazon Bedrock', 'LLaMA', 'Amazon Nova', 'RabbitMQ', 'Docker', 'openpyxl'],
    note: 'Built for Sagility clients, so the source code is private. I can walk through the design in an interview.',
  },
  {
    slug: 'talent-intelligence',
    title: 'Agentic Talent Intelligence Platform',
    kind: 'Multi-agent system',
    period: 'Dec 2025 – Apr 2026',
    summary:
      'A LangGraph multi-agent system that turns a recruiter’s request into clean candidate records and ranked, explainable matches.',
    problem:
      'Answering one recruiter request takes several steps: understanding it, gathering profile data, filling the gaps and removing duplicates. Any of those steps can fail or come back incomplete.',
    solution:
      'I gave each step its own agent. A planner decomposes the request, extraction and enrichment agents gather the data, and a validator checks completeness before any result is accepted.',
    flow: [
      { label: 'Planner', note: 'Decomposes the request' },
      { label: 'Extraction and enrichment agents', note: 'Gather profile data' },
      { label: 'Validator', note: 'Checks completeness' },
      { label: 'Structured records', note: 'Pydantic schemas, deduplicated' },
      { label: 'Semantic matching', note: 'Ranked, explainable results' },
    ],
    features: [
      {
        title: 'Structured outputs',
        body: 'Pydantic schemas and deduplication keep records clean and queryable.',
      },
      {
        title: 'Failure handling',
        body: 'Retries with backoff and dedicated error-handling nodes are part of the graph.',
      },
      {
        title: 'Natural-language search',
        body: 'Embeddings and a vector store let recruiters describe who they need in plain words.',
      },
      {
        title: 'Safe execution',
        body: 'PII-safe handling and rate-limit-aware execution, packaged with FastAPI and Docker.',
      },
    ],
    outcomes: [
      'Results are accepted only after a completeness check',
      'Recruiters get ranked matches with an explanation for each',
    ],
    stack: ['LangGraph', 'Pydantic', 'FastAPI', 'Docker', 'Embeddings', 'Vector store'],
  },
  {
    slug: 'job-prep',
    title: 'AI-Based Job Prep and Search Platform',
    kind: 'RAG and agent application',
    period: 'Nov 2025 – Jan 2026',
    summary:
      'A career assistant that searches live jobs, answers questions about uploaded documents and remembers the session.',
    problem:
      'Job seekers move between separate tools for finding roles, preparing for interviews and working on their documents, and uploaded resumes contain personal data.',
    solution:
      'I combined a multi-step agent for live job search with Agentic RAG document Q&A and session memory, and redacted personal details from uploaded resumes with spaCy.',
    flow: [
      { label: 'PII redaction', note: 'spaCy, on uploaded resumes' },
      { label: 'Embedding', note: 'Documents indexed in FAISS' },
      { label: 'Retrieval', note: 'Agentic RAG over documents' },
      { label: 'Agent', note: 'Live job search and session memory' },
      { label: 'Evaluation', note: 'Responses are evaluated' },
    ],
    features: [
      { title: 'Live job search', body: 'A multi-step agent queries current listings through RapidAPI.' },
      { title: 'Document Q&A', body: 'Agentic RAG answers questions using the user’s own documents.' },
      { title: 'Full RAG loop', body: 'Covers every stage from embedding to response evaluation.' },
      { title: 'Privacy step', body: 'spaCy redacts personal information in uploaded resumes.' },
    ],
    outcomes: ['User engagement rose 45% in prototype testing'],
    stack: ['LangChain', 'FAISS', 'OpenAI API', 'Streamlit', 'spaCy', 'RapidAPI'],
    repo: { label: 'Interview-Mate on GitHub', href: 'https://github.com/Bhupendra-DS/Interview-Mate' },
  },
];

/** Public repositories that are not on the resume. Descriptions follow each repo's README. */
export const repositories = [
  {
    name: 'Auto EDA Analyzer',
    description:
      'Upload a dataset and get automated cleaning, interactive charts, a statistical report and a chat interface for questions about the data.',
    stack: 'Python, Streamlit, Pandas, Plotly, OpenAI',
    href: 'https://github.com/Bhupendra-DS/Auto-EDA-Analyzer',
  },
  {
    name: 'Bengaluru Traffic Optimization',
    description:
      'Commute planner that adjusts Google Maps travel times with a traffic-volume model, then suggests when to leave and explains why.',
    stack: 'Python, FastAPI, scikit-learn, React',
    href: 'https://github.com/Bhupendra-DS/bengaluru-traffic-optimization',
  },
];

export interface Role {
  id: string;
  title: string;
  company: string;
  location?: string;
  period?: string;
  type: string;
  lead: string;
  groups: { heading?: string; points: string[] }[];
  caseStudy?: string;
}

export const experience: Role[] = [
  {
    id: 'sagility',
    title: 'Associate Data Analyst',
    company: 'Sagility Ltd.',
    location: 'Bangalore',
    period: 'May 2026 – Present',
    type: 'Full-time role',
    lead: 'Builds and owns the GenAI Transcript Intelligence Pipeline, live for 7 healthcare contact-center clients.',
    groups: [
      {
        heading: 'Speed and architecture',
        points: [
          'Cut run time from 2–3 hours to 30 minutes or less by replacing blocking batch runs with RabbitMQ streaming.',
          'Migrated linear scripts to LangGraph, adding stateful control flow and retries to multi-step LLM workflows.',
        ],
      },
      {
        heading: 'Model quality',
        points: [
          'Raised call-classification accuracy from 60–65% to 89% with stronger prompts, corrected regex rules and normalized label aliases.',
          'Developed after-call-work summary generation and validation with Amazon Nova.',
          'Wrote an accuracy-reporting tool that attaches transcript excerpts to each mismatch, so errors can be traced quickly.',
        ],
      },
      {
        heading: 'Delivery',
        points: [
          'Set up the pipeline for each new client: obfuscate, containerize with Docker, deploy to client VMs and maintain after release.',
          'Route transcripts through NLP processing and sentiment analysis, and deliver consolidated Excel reports.',
          'Partner with operations and audit teams to turn manual review into repeatable analytics.',
        ],
      },
    ],
    caseStudy: 'transcript-intelligence',
  },
  {
    id: 'imarticus',
    title: 'AI Engineer Intern',
    company: 'Imarticus Learning',
    location: 'Bangalore',
    period: 'Dec 2025 – Apr 2026',
    type: 'Internship',
    lead: 'Automated candidate profiling for 1,000+ professionals and reduced manual effort by 80%.',
    groups: [
      {
        points: [
          'Built the multi-step LLM agent behind it with LangChain tool calling for LinkedIn data extraction.',
          'Designed an Agentic RAG pipeline with document embedding, FAISS indexing and an agent layer for questions over structured datasets.',
          'Removed names, emails and phone numbers before LLM ingestion using spaCy NER and Microsoft Presidio.',
          'Built modular Python ETL pipelines for extraction, transformation and validation.',
        ],
      },
    ],
  },
  {
    id: 'vertex',
    title: 'AI/ML Intern',
    company: 'Vertex Plus Technologies Ltd.',
    location: 'Jaipur',
    period: 'May 2025 – Jul 2025',
    type: 'Internship',
    lead: 'Built a CNN pole-detection model that reached 95%+ accuracy across 10,000+ images.',
    groups: [
      {
        points: [
          'Used an InceptionV3 backbone and improved detection efficiency by 60% through hyperparameter tuning.',
          'Automated image preprocessing, cutting manual effort by 70%.',
          'Validated performance on unseen data with precision, recall and F1-score.',
        ],
      },
    ],
  },
  {
    id: 'celebal',
    title: 'Data Science Intern',
    company: 'Celebal Technologies',
    location: 'Jaipur',
    period: 'May 2024 – Aug 2024',
    type: 'Internship',
    lead: 'Designed ETL pipelines for 500K+ structured records, with feature engineering and validation for downstream ML.',
    groups: [
      {
        points: [
          'Built Power BI dashboards that reduced decision time by 30%.',
          'Optimized SQL extraction to improve processing efficiency and data quality metrics by 20%.',
        ],
      },
    ],
  },
  {
    id: 'freelance',
    title: 'AI and Web Application Developer',
    company: 'Independent',
    type: 'Freelance',
    lead: 'Architected AI-powered web applications with multi-step LLM agents for automation and document processing.',
    groups: [
      {
        points: [
          'Built REST backends for model inference, prompt management and third-party API integrations.',
          'Added retrieval pipelines that improved response accuracy.',
        ],
      },
    ],
  },
];

export type WorkId = 'sagility' | 'imarticus' | 'vertex' | 'celebal' | 'freelance' | 'talent' | 'jobprep';

export const workItems: { id: WorkId; label: string; short: string; kind: string }[] = [
  { id: 'sagility', label: 'Transcript pipeline', short: 'Sagility', kind: 'Sagility, current role' },
  { id: 'talent', label: 'Talent platform', short: 'Talent platform', kind: 'Project' },
  { id: 'jobprep', label: 'Job prep platform', short: 'Job prep', kind: 'Project' },
  { id: 'imarticus', label: 'Imarticus Learning', short: 'Imarticus', kind: 'Internship' },
  { id: 'vertex', label: 'Vertex Plus', short: 'Vertex Plus', kind: 'Internship' },
  { id: 'celebal', label: 'Celebal Technologies', short: 'Celebal', kind: 'Internship' },
  { id: 'freelance', label: 'Freelance work', short: 'Freelance', kind: 'Independent' },
];

export interface Skill {
  name: string;
  /** Where the resume shows the skill in use. Empty means it is listed but not tied to one role. */
  usedIn: WorkId[];
}

const s = (name: string, ...usedIn: WorkId[]): Skill => ({ name, usedIn });

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Generative AI and LLMs',
    skills: [
      s('Amazon Bedrock', 'sagility'),
      s('LLaMA', 'sagility'),
      s('Amazon Nova', 'sagility'),
      s('OpenAI API', 'jobprep'),
      s('Prompt engineering', 'sagility'),
      s('Structured outputs (Pydantic)', 'talent'),
      s('Hugging Face Transformers'),
      s('Small language models'),
      s('LLM-as-a-judge'),
      s('Guardrails'),
    ],
  },
  {
    title: 'Agentic AI',
    skills: [
      s('LangGraph', 'sagility', 'talent'),
      s('LangChain', 'imarticus', 'jobprep'),
      s('Multi-agent workflows', 'talent'),
      s('Tool calling', 'imarticus'),
      s('Agent memory', 'jobprep'),
      s('Human-in-the-loop', 'sagility'),
      s('Plan-and-Execute'),
      s('ReAct'),
    ],
  },
  {
    title: 'RAG and retrieval',
    skills: [
      s('Agentic RAG', 'imarticus', 'jobprep'),
      s('FAISS', 'imarticus', 'jobprep'),
      s('Embedding pipelines', 'imarticus', 'talent', 'jobprep'),
      s('Semantic search', 'talent'),
      s('Hybrid search (BM25 and vector)'),
      s('Re-ranking'),
      s('Chunking strategies'),
      s('RAG evaluation (RAGAS)'),
    ],
  },
  {
    title: 'NLP',
    skills: [
      s('Text classification', 'sagility'),
      s('Sentiment analysis', 'sagility'),
      s('Summarization', 'sagility'),
      s('spaCy NER', 'imarticus', 'jobprep'),
      s('PII detection', 'imarticus', 'talent', 'jobprep'),
      s('Microsoft Presidio', 'imarticus'),
      s('Topic modeling'),
      s('NLTK'),
    ],
  },
  {
    title: 'Machine learning and deep learning',
    skills: [
      s('CNN', 'vertex'),
      s('Hyperparameter tuning', 'vertex'),
      s('Precision, recall, F1', 'vertex'),
      s('scikit-learn'),
      s('PyTorch'),
      s('TensorFlow'),
      s('LSTM'),
      s('Cross-validation'),
      s('ROC-AUC'),
    ],
  },
  {
    title: 'Programming, data and analytics',
    skills: [
      s('Python', 'sagility', 'imarticus'),
      s('SQL', 'celebal'),
      s('RabbitMQ', 'sagility'),
      s('ETL pipelines', 'imarticus', 'celebal'),
      s('Power BI', 'celebal'),
      s('Excel and openpyxl reporting', 'sagility'),
      s('Pandas'),
      s('NumPy'),
      s('PostgreSQL'),
      s('MySQL'),
      s('Bash'),
      s('Exploratory data analysis'),
      s('Statistical analysis'),
    ],
  },
  {
    title: 'Backend, cloud and deployment',
    skills: [
      s('Docker', 'sagility', 'talent'),
      s('Client-VM deployment', 'sagility'),
      s('Code obfuscation', 'sagility'),
      s('FastAPI', 'talent'),
      s('REST APIs', 'freelance'),
      s('Streamlit', 'jobprep'),
      s('Flask'),
      s('AWS EC2, Lambda, S3'),
      s('CI/CD'),
      s('Git and GitHub'),
      s('Monitoring and logging'),
    ],
  },
];

export const alsoFamiliar = {
  working: 'LoRA/PEFT basics',
  familiar: 'LlamaIndex, Model Context Protocol (MCP), Pinecone, Weaviate, LangSmith, Langfuse, PySpark, Snowflake',
};

export const principles = [
  {
    title: 'Measure first',
    body: 'Predictions are compared with ground truth, and every mismatch comes with the transcript excerpt that explains it.',
  },
  {
    title: 'Plan for failure',
    body: 'Retries, validators and completeness checks belong in the workflow from the start, because LLM steps do fail.',
  },
  {
    title: 'Protect the data',
    body: 'Names, emails and phone numbers are removed before a model ever sees the text.',
  },
  {
    title: 'Stay after release',
    body: 'Shipping includes packaging, client deployment, maintenance and listening to the people who use the output.',
  },
];

export const education = [
  {
    title: 'PGDM, Data Science and Applied AI',
    place: 'Imarticus Learning, Bangalore',
    period: 'Aug 2025 – Feb 2026',
  },
  {
    title: 'B.Tech, Computer Science and Engineering',
    place: 'Poornima University, Jaipur',
    period: '2021 – 2025',
    detail: 'CGPA 6.5/10',
  },
];

export const certifications = [
  { title: 'Generative AI with Agentic AI', issuer: 'Udemy', period: 'Jul 2025 – Oct 2025' },
  { title: 'Centre of Excellence in Data Science', issuer: 'Celebal Technologies' },
  { title: 'Data Science Internship Certificate', issuer: 'Celebal Technologies', period: 'May 2024 – Aug 2024' },
];
