export const projects = [
  {
    id: 'netrix',
    featured: true,
    badge: 'Flagship Build • Computer Vision',
    name: 'NETRIX — Intelligent Video Analytics & Object Tracking',
    oneLiner:
      'Modular Python computer-vision platform for YOLO object detection, ByteTrack multi-object tracking, zone analytics, and SQLite event persistence.',
    image: '/images/netrix_banner.png',
    imageAlt: 'NETRIX Intelligent Video Analytics banner',
    problem:
      'Traffic and facility video feeds require continuous manual monitoring to count unique objects, track zone occupancy, and spot anomalous movement—while avoiding privacy-invasive facial recognition or plate reading.',
    contribution:
      'Architected and built the end-to-end modular platform: OpenCV decode validation, cached YOLO detector, ByteTrack trajectory state, normalized polygon & virtual-line geometry, live webcam/RTSP stream reader, SQLite WAL repository, Streamlit/Plotly UI, and a 33-test pytest suite.',
    techStack: [
      'Python',
      'Ultralytics YOLO',
      'OpenCV',
      'ByteTrack',
      'Streamlit',
      'Plotly',
      'SQLite',
      'Pytest',
    ],
    implementation:
      'Decodes video uploads or live webcam/RTSP feeds, runs YOLO inference (yolo11n.pt / yolov8n.pt) with malformed-box filtering, assigns persistent ByteTrack IDs, computes directional virtual-line crossings and temporal polygon occupancy, deduplicates events with cooldowns, and exports CSV reports.',
    results:
      '33/33 automated unit and end-to-end tests passing; measured CPU baseline (yolo11n.pt, 640×480 on torch CPU) achieved 88.84 ms/frame average inference and 5.52 FPS end-to-end throughput.',
    githubUrl: 'https://github.com/Nuzaif0820/netrix-video-analytics',
    demoUrl: null,
    status: 'Completed • Tested',
  },
  {
    id: 'documind-ai',
    featured: false,
    badge: 'Generative AI • RAG',
    name: 'DocuMind AI — Citation-Grounded PDF Assistant',
    oneLiner:
      'Multi-PDF Retrieval-Augmented Generation assistant delivering context-aware answers with verifiable, page-level source citations.',
    image: null,
    imageAlt: null,
    problem:
      'Standard LLM document chat tools frequently hallucinate unsupported claims or fabricate page references when querying dense multi-page PDFs.',
    contribution:
      'Designed and implemented the multi-PDF ingestion pipeline, FAISS cosine-similarity index, chat-history query reformulator, strict anti-hallucination prompt, citation cross-checker, and evaluation benchmark script.',
    techStack: [
      'Python',
      'LangChain',
      'FAISS',
      'Sentence Transformers',
      'Groq (Llama 3.3)',
      'Streamlit',
      'pypdf',
    ],
    implementation:
      'Extracts text per page with pypdf, chunks documents (900 chars, 150 overlap) with source and page metadata, indexes 384-dim all-MiniLM-L6-v2 embeddings in FAISS IndexFlatIP, filters low-similarity queries with an explicit refusal guardrail, and validates cited pages against retrieved chunks.',
    results:
      'Achieved 100.0% Top-1 retrieval accuracy and 24.98 ms average retrieval latency across the 6-query benchmark covering overview, financials, compliance, out-of-scope refusal, and prompt-injection defense.',
    githubUrl: 'https://github.com/Nuzaif0820/documind-ai',
    demoUrl: null,
    status: 'Completed • Benchmarked',
  },
  {
    id: 'prism',
    featured: false,
    badge: 'Final-Year Capstone • Multimodal AI',
    name: 'PRISM (Inkuitive) — Multimodal Personality Assessment',
    oneLiner:
      'Voice-analysis ML module combining acoustic signal processing, speech transcription, and transformer embeddings for a Flutter app.',
    image: null,
    imageAlt: null,
    problem:
      'Text-only personality and behavioral assessments overlook vocal cadence, pitch dynamics, and prosodic signals present in natural speech.',
    contribution:
      'Developing the voice-analysis module within a multidisciplinary team of four, responsible for audio feature extraction, speech-to-text, and NLP model integration.',
    techStack: ['Python', 'OpenAI Whisper', 'BERT', 'librosa', 'Flutter'],
    implementation:
      'Extracts acoustic features using librosa, transcribes spoken responses with Whisper, and encodes semantic context through BERT embeddings to supply structured voice features to the Flutter client.',
    results:
      'Active final-year B.Tech project; voice-processing pipeline undergoing iterative evaluation and integration with the mobile frontend.',
    githubUrl: 'https://github.com/Nuzaif0820',
    demoUrl: null,
    status: 'In Progress • Team of 4',
  },
  {
    id: 'n-mart',
    featured: false,
    badge: 'Full-Stack • Retail Operations',
    name: 'N Mart — Billing & Inventory System',
    oneLiner:
      'Wholesale and retail operations platform built with a modern React, Node.js, and Supabase stack with Capacitor mobile delivery.',
    image: null,
    imageAlt: null,
    problem:
      'Small wholesale and retail stores struggle with fragmented paper bills and manual stock tracking across counter and mobile workflows.',
    contribution:
      'Designing and developing the full-stack billing, inventory management, and mobile-oriented delivery workflows.',
    techStack: ['React', 'Node.js', 'Supabase', 'Capacitor'],
    implementation:
      'Combines a responsive React interface and Node.js business logic with Supabase persistence and Capacitor packaging for mobile-ready retail operations.',
    results:
      'Active production-oriented build tailored for real-world wholesale and retail store operations.',
    githubUrl: 'https://github.com/Nuzaif0820/NewStar_Mini_Mart',
    demoUrl: null,
    status: 'In Progress • Full-Stack',
  },
];
