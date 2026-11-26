/* Site content. Edit projects, routes, services and tools here; main.js renders them. */
window.SITE_DATA = (() => {
const P = [
 {id:"eirs",name:"EIRS Evidence AI",sub:"Desktop client + FastAPI backend",field:"Offline AI",does:"Private document assistant: ask questions of an organisation's files and get answers with citations, under role-based access.",st:"v1.0.0 Windows release; staging environment designed",lv:"live",
  built:["PySide6 desktop client with local conversation history","FastAPI retrieval service: local embeddings, FAISS index, llama.cpp inference","Role-based access, department-isolated documents and audit logging","Backup and recovery, admin and user management, release validation docs","Test ingest: 132 pages into 209 chunks of 768-dimension vectors"],
  next:"Separate staging server and CI before the next release; live uploads in V2.",stack:["Python","PySide6","FastAPI","FAISS","llama.cpp","PyInstaller"]},
 {id:"atewa",name:"Atewa AI",sub:"Geospatial decision support",field:"Geospatial AI",does:"Maps suspected mining disturbance from Landsat, Sentinel and drone imagery, as ranked evidence for field verification.",st:"Pipeline built; awaiting real dataset audit",lv:"mid",
  built:["Dataset discovery, audit and reproducible manifests","U-Net family segmentation with configurable losses","Threshold selection, evaluation and tiled inference","Georeferenced exports and a Streamlit review dashboard"],
  next:"Audit the real imagery and labels, then train and validate with a defensible spatial split.",stack:["Python","PyTorch","U-Net","Rasterio","Streamlit"]},
 {id:"radio",name:"Radio Traffic Transcriber",sub:"Windows desktop app",field:"Speech",does:"Captures two-way radio traffic and transcribes it on the machine, with review, translation, search and export.",st:"Reliability sprint; 178 automated tests passing",lv:"live",
  built:["Live capture including Bluetooth radio audio","Local Whisper transcription with confidence labels and a needs-review filter","Offline French translation with a cached model","Recording history with search, CSV and Word export","Benchmark harness comparing model accuracy (WER) and speed"],
  next:"Collect 20+ reviewed transcripts and an operator vocabulary list to tune accuracy.",stack:["Python","PySide6","Whisper","FFmpeg"]},
 {id:"pap",name:"Python Automation Platform",sub:"Plugin SDK + desktop Studios",field:"Automation",does:"Local-first automation with plugins: lecture recordings become study packs; assignments and customer lists become drafts.",st:"Lecture workflow working; not yet a production release",lv:"mid",
  built:["Versioned plugin SDK and workflow runtime with SQLite jobs and events","Lecture transcription to study packs with faster-whisper on CPU","Assignment instruction extraction with citations","CRM follow-up drafts; EdTech and CRM Studios with saved settings"],
  next:"Prove a second plugin end to end, then validate with a first customer deployment.",stack:["Python","PySide6","faster-whisper","SQLite"]},
 {id:"leadflow",name:"LeadFlow GH",sub:"Lead capture and routing",field:"Automation",does:"Takes leads from webhooks, removes duplicates, assigns them with a reason, replies in under a minute and escalates missed SLAs.",st:"Runnable end-to-end demo; production MVP planned",lv:"mid",
  built:["Signed webhooks, raw event store and queue","Normalise, extract and de-duplicate into leads","Explained assignment, sub-60-second acknowledgement, SLA reminders","Dashboard and a Monday report; 11-scenario guided demo"],
  next:"Discovery with the agency, WhatsApp Cloud API setup, then Postgres and Redis for production.",stack:["Python","FastAPI","SQLite","Postgres (planned)"]},
 {id:"viis",name:"VIIS",sub:"Visual investigation platform",field:"Computer vision",does:"Offline case and evidence management for uploaded video, with timelines, alerts and background processing.",st:"Case management built; detection modules planned",lv:"mid",
  built:["Case and evidence management","Video explorer, transfer workers and background processing","MVC desktop architecture with SQLite persistence"],
  next:"Detection and tracking (YOLO, DeepSort), face search and enhancement.",stack:["Python","PySide6","SQLite","OpenCV"]},
 {id:"voicetrans",name:"voiceTrans",sub:"Windows desktop app",field:"Speech",does:"Transcribes and translates video and audio files into several languages.",st:"Earlier desktop tool",lv:"",
  built:["Media handling through FFmpeg","Speech recognition and multilingual translation","Desktop interface in PySide2"],next:"Folded into the newer speech work above.",stack:["Python","PySide2","FFmpeg"]},
 {id:"raggui",name:"Offline RAG Assistant",sub:"Desktop prototype",field:"Offline AI",does:"Local document question answering on a single PC, with no internet connection.",st:"Earlier prototype",lv:"",
  built:["PySide6 interface","Instructor embeddings with a FAISS index","llama.cpp answers, packaged with PyInstaller"],next:"Its lessons fed into EIRS.",stack:["Python","PySide6","FAISS","llama.cpp"]}
];
const R = [
 {i:"Scanned documents",si:"Documents",o:"Cited answers",so:"Answers",e:"Embeddings, FAISS, llama.cpp",p:"eirs"},
 {i:"Radio traffic",si:"Radio",o:"Reviewed transcripts",so:"Transcripts",e:"Whisper, offline translation",p:"radio"},
 {i:"Satellite and drone tiles",si:"Imagery",o:"Disturbance maps",so:"Maps",e:"U-Net segmentation",p:"atewa"},
 {i:"Lecture recordings",si:"Lectures",o:"Study packs",so:"Study packs",e:"faster-whisper, plugins",p:"pap"},
 {i:"Incoming leads",si:"Leads",o:"Routed follow-ups",so:"Follow-ups",e:"Rules, queues, SLA timers",p:"leadflow"}
];
const S = [
 {t:"Private document intelligence",d:"A chat assistant over your own files that answers with citations, runs on your server, and respects who may see which department's documents.",l:["Policy, legal and records archives","Role-based access and audit trail","Desktop or browser client"],p:"eirs"},
 {t:"Speech and translation",d:"Transcription of radio, meetings and lectures on your own hardware, with review tools and translation that works offline.",l:["Live or recorded audio","Confidence labels and review","Search and Word or CSV export"],p:"radio"},
 {t:"Imagery and video analysis",d:"Segmentation and detection for satellite, drone and video evidence, delivered as maps and cases a human can check.",l:["Landsat, Sentinel and UAV imagery","Georeferenced outputs","Case and evidence handling"],p:"atewa"},
 {t:"Workflow automation",d:"The repetitive parts of reporting, follow-up and lead handling, turned into tools that run on a schedule and explain what they did.",l:["Desktop Studios or web services","Reports and reminders","Training for your staff"],p:"leadflow"}
];
const TOOLS=["Python","PySide6","FastAPI","FAISS","llama.cpp","Whisper","faster-whisper","PyTorch","SQLite","Postgres","FFmpeg","Streamlit","Firebase","PyInstaller","Git"];

return { P, R, S, TOOLS };
})();
