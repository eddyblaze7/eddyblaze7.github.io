// All page copy and structured content. Edit here; components render it.

export const INTERESTS = [
  "Custom software",
  "Business automation",
  "Private AI",
  "Consulting and training",
  "Agency partnership",
  "Something else",
];

export const AUDIENCES = [
  "Small businesses",
  "Entrepreneurs",
  "Professional firms",
  "Corporate and operational teams",
  "Digital marketing agencies",
  "Schools and training centres",
];

export const SERVICES = [
  {
    id: "software",
    icon: "window",
    title: "Custom software",
    problem: "Off-the-shelf tools don't match how your team works.",
    body: "Get a desktop application or internal tool built around the way your team works.",
    examples: ["Records management", "Asset registers", "Inventory tools", "Reporting applications"],
    tech: "Python, PySide6 desktop apps, SQLite, packaged Windows installers",
    interest: "Custom software",
  },
  {
    id: "automation",
    icon: "network",
    title: "Business automation",
    problem: "Staff spend hours copying, converting and re-entering the same data.",
    body: "Automate spreadsheet consolidation, document conversion, file organisation and recurring reports. We can also connect approved systems so your team enters the same information fewer times.",
    examples: ["Spreadsheet consolidation", "Document conversion", "File organisation", "Recurring reports"],
    tech: "Python batch processing, CSV and Excel, PDF and Word, scheduled tasks, FastAPI",
    interest: "Business automation",
  },
  {
    id: "ai",
    icon: "search",
    title: "Private AI and document intelligence",
    problem: "Answers are buried in documents your team can't search well, and can't send to public AI tools.",
    body: "Help your team search, question and summarise its internal documents. Start with a scoped pilot to test retrieval quality, source references and deployment options using a representative document collection.",
    examples: ["Question internal documents", "Answers with source references", "Private deployment", "Scoped paid pilot"],
    tech: "Local language models via llama.cpp, embeddings, FAISS, hybrid retrieval and reranking",
    interest: "Private AI",
  },
  {
    id: "training",
    icon: "book",
    title: "Technical consulting and training",
    problem: "You need a clear plan, or a team with the skills to carry it out.",
    body: "Get help assessing a workflow, scoping a solution or building your team's skills. Practical sessions can cover Python, desktop development, Firebase and applied AI.",
    examples: ["Workflow assessment", "Solution scoping", "Python and PySide6", "Firebase and applied AI"],
    tech: "Project-based lessons, exercises, assessments and mentoring",
    interest: "Consulting and training",
  },
];

export const EXTRA_OFFERINGS = [
  "Document processing and digitisation",
  "Data cleaning and reporting",
  "Local AI setup and onboarding",
  "Backend and system integration",
  "Equipment reporting from exported or recorded logs",
  "Application maintenance and support",
];

// EIRS Evidence AI — capabilities and boundaries from the TruthMode document.
export const EIRS = {
  name: "EIRS Evidence AI",
  summary:
    "A private document intelligence system that lets authorised users ask questions about internal files and inspect the evidence behind generated answers. Its Windows desktop client connects to a privately hosted backend, where a locally hosted model generates answers. Teams can search a shared collection or query a selected document, review source snippets and open cited PDF pages when page information is available.",
  does: [
    "Uploads PDF, DOCX, PPTX and TXT files, with batch and drag-and-drop upload",
    "Hybrid retrieval: semantic search with FAISS, BM25 keywords and a reranker",
    "Answers from a locally hosted model, with source file, page, snippet and confidence",
    "Integrated PDF viewer that jumps to the cited page",
    "Viewer, Analyst and Admin roles, audit events and rate limits",
    "Saved conversations and exports as Markdown or PDF reports",
  ],
  notYet: [
    "No OCR for scanned or image-only documents",
    "Spreadsheet uploads are not a supported capability yet",
    "One shared document collection per deployment; no separate workspaces",
    "No browser or mobile client",
  ],
  caution:
    "Answers depend on the quality of the source documents. Confidence values are retrieval heuristics, not guarantees, so every answer comes with the evidence to check it.",
};

export const PROJECTS = [
  {
    id: "prep",
    name: "EIRS Evidence Prep",
    status: "Version 0.2.0, Windows portable build",
    tone: "live",
    body: "An offline preparation utility in the EIRS family. It converts batches of saved HTML pages into TXT, DOCX or PDF, extracts and creates archives safely, and builds CSV and RIS indexes of the documents it processed.",
    points: [
      "Text Extraction or Document-Preserving Conversion modes",
      "Blocks unsafe archive paths, links and oversized extractions",
      "Batch reports, history and per-file results log",
      "No JavaScript execution or remote downloads; originals are never changed",
    ],
    tech: "Python, PySide6, WeasyPrint, PyInstaller",
    interest: "Business automation",
  },
  {
    id: "pap",
    name: "Python Automation Platform & Studio",
    status: "In development",
    tone: "mid",
    body: "A Python automation framework and desktop control application for reusable workflows. The first plugin will turn lecture recordings into timestamped transcripts, structured study notes and revision materials.",
    points: [
      "Shared engine for workflows, jobs, scheduling and logging",
      "Plugins add domain workflows without rebuilding the core",
      "Offline-first, with local speech recognition and language models",
    ],
    workflow: ["Import lecture", "Extract audio", "Transcribe", "Clean transcript", "Generate notes", "Extract concepts", "Generate questions", "Export study pack"],
    tech: "Python, PySide6, FFmpeg, faster-whisper, SQLite",
    interest: "Business automation",
  },
  {
    id: "voicetrans",
    name: "VoiceTrans",
    status: "Selected development work",
    tone: "",
    body: "Desktop multimedia development work that brings media playback, audio processing, transcription and translation into a single interface.",
    points: ["Media playback with VLC", "Audio extraction with FFmpeg", "Transcription and translation workflows", "Packaging and troubleshooting for Windows"],
    tech: "Python, PySide6, VLC, FFmpeg",
    interest: "Custom software",
  },
];

export const TRAINING = {
  title: "Practical technical training",
  body: "Project-based Python and PySide6 instruction, with guided builds, exercises and assessment. Learners go from interface setup to input validation and event handling by building something small that works.",
  module: [
    ["Setup and first window", "15 min"],
    ["Widgets and layout", "20 min"],
    ["Signals and state", "25 min"],
    ["Guided build", "25 min"],
    ["Independent work and check", "35 min"],
  ],
};

export const PACKAGES = [
  { name: "Workflow Assessment", scope: "Review one process, identify bottlenecks and deliver a written scope.", charge: "Fixed assessment fee", interest: "Consulting and training" },
  { name: "Business Automation Project", scope: "Automate one agreed workflow, test it with representative data and hand it over with documentation.", charge: "Fixed project fee, with milestones when warranted", interest: "Business automation" },
  { name: "Custom Desktop Application", scope: "Scope, build, test, install and hand over the agreed application.", charge: "Milestone payments", interest: "Custom software" },
  { name: "Private AI Document Pilot", scope: "Set up a limited collection, evaluate retrieval and citations, and onboard users.", charge: "Paid pilot; expansion quoted separately", interest: "Private AI" },
  { name: "Technical Training Workshop", scope: "Defined learning objectives, guided work and agreed materials or feedback.", charge: "Per session, cohort or learner", interest: "Consulting and training" },
  { name: "Maintenance and Support", scope: "Agreed fixes, updates and user assistance for software we delivered.", charge: "Monthly or annual plan", interest: "Something else" },
];

export const STEPS = [
  { t: "Understand the workflow", d: "Walk through the current process, the data it uses and where delays or manual work occur." },
  { t: "Agree on the scope", d: "Define deliverables, success criteria, costs and responsibilities before implementation." },
  { t: "Build and test", d: "Use representative files or sample data to verify the software against real tasks." },
  { t: "Hand over", d: "Provide agreed documentation, training and support arrangements." },
];

export const AGENCY = {
  body: "We help marketing agencies connect lead sources and customer records, automate routing and follow-up, and bring campaign data together for recurring reports. Your team leads the marketing strategy and client relationship. We build the supporting integrations and workflows.",
  flow: ["Lead forms and ads", "Clean and de-duplicate", "Route to the right person", "Follow up on time", "Weekly client report"],
  points: ["Lead capture and routing", "CRM and customer-record sync", "Automated follow-up reminders", "Recurring campaign reports"],
};

export const EXPERTISE = [
  { cap: "Desktop software engineering", tools: "Python, PySide6/PyQt, Qt Widgets, signals and slots, background workers, MVC, PyInstaller packaging", use: "Responsive internal tools for records, reports, media and other repeatable work" },
  { cap: "Workflow and data automation", tools: "Batch processing, spreadsheet and CSV processing, scheduled tasks, file handling, PDF and Word processing", use: "Less repetitive administration and consistent reports" },
  { cap: "Private AI and document retrieval", tools: "Retrieval-augmented generation, llama.cpp, embeddings, FAISS, hybrid retrieval and reranking, ingestion, citations", use: "Search and question internal documents, then inspect the supporting material" },
  { cap: "Backend and integration", tools: "FastAPI and REST APIs, Firebase Admin SDK, Firestore, SQLite and relational databases", use: "Connect records, build supporting services and move data between approved systems" },
  { cap: "Multimedia software", tools: "VLC, FFmpeg, audio extraction, transcription and translation workflows, video playback", use: "Tools for working with recorded audio and video" },
  { cap: "Technical delivery", tools: "Git and GitHub, modular design, Windows and Linux, testing, documentation, deployment", use: "Maintainable applications with proper installation and handover" },
  { cap: "Training and programme coordination", tools: "Python, PySide6 and Firebase teaching, curriculum design, exercises, assessment, mentoring; software development programme coordination at Soko Aerial Robotics Center", use: "Workshops, learning materials and support for learners or development teams" },
];
