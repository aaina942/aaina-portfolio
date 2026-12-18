// All site copy lives here, so edits don't require touching components.

export const profile = {
  name: "Aaina Akbar",
  role: "AI/ML Engineer",
  email: "aainaakbar942@gmail.com",
  phone: "+91 75929 90568",
  github: "https://github.com/aaina942",
  linkedin: "https://www.linkedin.com/in/aainaakbar",
  resume: "/Aaina-Akbar-Resume.pdf",
  location: "Kochi, India",
};

export const stats = [
  { tone: "blue", k: "Lead qualification", v: "+30%", n: "Agentic sales assistant, Alis" },
  { tone: "plain", k: "Response latency", v: "1–2s", n: "Hybrid RAG in production" },
  { tone: "ink", k: "Voice personas", v: "8", n: "Doctors in 4 languages, Convexa" },
];

export const marquee = [
  "LangGraph", "Hybrid RAG", "Gemini Live", "FastAPI", "React", "PyTorch", "Fine-tuning",
  "Deep Agents", "WhisperX", "ChromaDB", "OpenAI Realtime", "Hugging Face", "Docker", "MCP", "LiveKit",
];

export const capabilities = [
  { icon: "agent", t: "Agentic AI and hybrid RAG", d: "LangGraph agents, tool orchestration, multi-step reasoning" },
  { icon: "voice", t: "Real-time voice AI", d: "Gemini Live, Sarvam AI, Twilio, WebSockets" },
  { icon: "tune", t: "LLM fine-tuning", d: "SFT, DPO, LoRA and QLoRA on custom datasets" },
  { icon: "eye", t: "Speech and vision", d: "WhisperX, PyAnnote, CNN transfer learning" },
  { icon: "ui", t: "Frontend and dashboards", d: "React, Vite and Recharts; designed and built the Convexa UI" },
];

export const experience = {
  company: "Cubet Techno Labs",
  initial: "C",
  place: "Kochi, Kerala",
  when: "Aug 2024 – Present",
  title: "AI/ML Engineer | Generative AI Developer",
  summary:
    "Generative AI, agentic AI, hybrid RAG, LLM fine-tuning, autonomous agents and multimodal systems, delivered as scalable conversational AI, speech AI and automation for enterprise clients.",
  work: [
    ["Alis, AI sales and advisory assistant", "Sales"],
    ["Convexa, AI voice and tele-consultation", "Healthcare"],
    ["Odin Education Ecosystem: Kitso and Anabot", "Education"],
    ["MedConsult, clinical documentation", "Healthcare"],
  ],
};

// In bullets, **text** is rendered bold.
export const projects = [
  {
    id: "alis", wide: true, name: "Alis", kind: "AI sales and advisory assistant",
    metric: "+30%", metricText: "lead qualification through proactive engagement",
    tags: ["Python", "FastAPI", "LangGraph", "LangChain", "ChromaDB", "MongoDB", "OpenAI"],
    bullets: [
      "Agentic AI sales assistant on **hybrid RAG** for personalised engagement, lead qualification and AI-readiness assessments, so visitors no longer have to start the conversation.",
      "Hybrid RAG pipeline with LangGraph, LangChain, ChromaDB, OpenAI embeddings and GPT models, at about **1–2 seconds** conversational latency.",
      "Agentic workflows for tool orchestration, conversation state and multi-step reasoning.",
      "Context-aware engagement subgraph reads live visitor behaviour to trigger personalised, non-intrusive pop-ups, plus a WebSocket analytics pipeline for the Activity Dashboard.",
      "AI Assessment Engine and Admin Dashboard covering engagement, conversation history, insights, leads, analytics and scheduled meetings.",
      "FastAPI and MongoDB backend with streaming responses, metadata persistence and analytics.",
    ],
  },
  {
    id: "convexa", wide: true, name: "Convexa", kind: "AI voice agent and tele-consultation platform",
    metric: "8", metricText: "doctor personas in Indian English, Malayalam, US and UK English",
    tags: ["Gemini Live", "Sarvam AI", "FastAPI", "MongoDB", "WebSocket", "Twilio", "Plivo", "React", "Vite", "Recharts"],
    bullets: [
      "Worked directly with clients on requirements, turning consultation needs into configurable AI workflows.",
      "Evaluated voice AI models and services on speech quality, latency, accent handling, contextual continuity and cost.",
      "Real-time voice agents built on **Gemini Live and Sarvam AI**.",
      "Document-driven workflows let admins change doctor instructions, scripts and behaviour without code.",
      "Designed a **State Ledger Engine** for structured state and continuity across consultations.",
      "Inbound and outbound calls, scheduling, transcription, AI clinical summaries, CRM and analytics over FastAPI, MongoDB, WebSocket and Twilio.",
      "**Designed and developed the React frontend** (React 19, Vite, React Router, Axios, Recharts, tested with Vitest and React Testing Library): sales and admin dashboards for leads, customer details, call tracking, conversation history and analytics, with role-based access control and workspace-level data isolation.",
      "Sales workflows aligned with the client's **50% call-to-sale** target (5 of 10 calls), supporting lead qualification and engagement.",
      "Now migrating telephony from Twilio to Plivo to cut costs and support Indian and physical numbers.",
    ],
  },
  {
    id: "edu", name: "Education Ecosystem", kind: "Fine-tuned LLMs and deep agents for Odin: Kitso and Anabot",
    metric: "SFT+DPO", metricText: "fine-tuning on custom datasets",
    tags: ["SFT", "DPO", "Deep Agents", "LLMs", "Dataset engineering"],
    bullets: [
      "AI for the Odin Education Ecosystem, tackling the limits of general-purpose LLMs in personalised learning.",
      "Fine-tuned LLMs with **Supervised Fine-Tuning and Direct Preference Optimization** for quality, alignment and relevance.",
      "Built **Anabot**, an autonomous learning assistant on Deep Agents with multi-step reasoning.",
      "Dataset engineering, model evaluation, deployment and continuous optimisation.",
    ],
  },
  {
    id: "med", name: "MedConsult", kind: "AI clinical documentation platform",
    metric: "4 in 1", metricText: "transcription, diarisation, role mapping and summary",
    tags: ["WhisperX", "PyAnnote", "LLMs", "Azure"],
    bullets: [
      "Automates doctor–patient consultation transcription and documentation.",
      "WhisperX, PyAnnote and LLMs for transcription, **speaker diarisation**, role mapping, correction and summarisation.",
      "Migrated to **Azure** for resource-intensive speech workloads.",
      "Better transcription through prompt engineering, GPU optimisation and audio preprocessing.",
    ],
  },
  {
    id: "derm", wide: true, name: "DermAI", kind: "Deep learning skin disease classifier",
    metric: "10", metricText: "skin conditions, including melanoma and eczema",
    tags: ["TensorFlow", "Keras", "OpenCV", "ResNet50", "DenseNet121", "VGG16", "Gemini API"],
    bullets: [
      "Transfer learning with **ResNet50, DenseNet121 and VGG16** to classify uploaded skin images.",
      "End-to-end computer vision pipeline with OpenCV, TensorFlow and Keras for preprocessing, normalisation and inference.",
      "Google Gemini API turns predictions into context-aware insights on symptoms, prevention and general treatment guidance.",
    ],
  },
];

export const skills = [
  ["AI and machine learning", ["Generative AI", "Agentic AI", "LLMs", "RAG", "Deep Agents", "SFT", "DPO", "LoRA", "QLoRA", "Prompt engineering", "Context engineering", "Deep learning", "Machine learning", "Data engineering"]],
  ["Frameworks and platforms", ["LangChain", "LangGraph", "LangSmith", "Langfuse", "Hugging Face", "Ollama", "OpenAI Platform", "OpenAI Realtime", "Gemini Live", "LiveKit", "Azure AI Foundry", "AWS SageMaker"]],
  ["ML libraries", ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "OpenCV", "Pandas", "NumPy", "Matplotlib", "Seaborn"]],
  ["Frontend development", ["React 19", "Vite", "JavaScript (JSX)", "React Router", "Axios", "Recharts", "Lucide React", "CSS", "UI design", "Dashboard development", "Vitest", "React Testing Library", "ESLint"]],
  ["APIs and backend", ["FastAPI", "REST APIs", "WebSocket", "Postman", "MongoDB"]],
  ["MLOps and LLMOps", ["Git", "GitLab", "CI/CD", "Docker", "Model Context Protocol"]],
  ["Vector DBs and languages", ["ChromaDB", "FAISS", "Qdrant", "Python", "SQL"]],
];

export const services = [
  {
    title: "Full-time roles", who: "For companies hiring an AI/ML or generative AI engineer.",
    points: ["Production LLM apps, agents and RAG, end to end", "Client-facing requirement gathering", "Full-stack delivery: FastAPI backends plus product frontends"],
    cta: { label: "Download resume", href: profile.resume, download: true },
  },
  {
    title: "Freelance projects", who: "For founders and teams who need an AI feature built.", featured: true,
    points: ["Chat and sales assistants grounded in your data", "Real-time voice agents and call automation", "Fine-tuning, evaluation, prototype to production"],
    cta: { label: "Discuss a project", href: `mailto:${profile.email}?subject=Freelance%20project%20enquiry` },
  },
  {
    title: "Agency partnerships", who: "For agencies adding AI delivery to their services.",
    points: ["White-label agents, RAG and voice AI for your clients", "Scoping, model evaluation and cost estimates for pitches", "Designed frontends, dashboards and admin panels"],
    cta: { label: "Partner with me", href: `mailto:${profile.email}?subject=Agency%20partnership` },
  },
];
