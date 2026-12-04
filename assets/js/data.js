/* ==========================================================================
   PORTFOLIO CONTENT  —  edit this file to update the site.
   No build step needed. Save, refresh the page, done.
   Paths are RELATIVE (no leading "/") so they work on GitHub Pages subpaths.
   ========================================================================== */

window.PORTFOLIO = {
  person: {
    name: "Sreesankar S",
    title: "AI/ML Engineer | Generative AI Developer | Python Developer | Data Analyst",
    location: "Kollam, Kerala, India",
    email: "itsmesreesankar@gmail.com",
    phoneDisplay: "+91 73569 75501",
    phoneHref: "tel:+917356975501",
    linkedin: "https://linkedin.com/in/sreesankar-s-shambu",
    github: "https://github.com/sreesankar99",
    resume: "assets/resume/Sreesankar_S_Resume.pdf"
  },

  /* Icons available: code, sparkles, brain, chart, eye */
  skills: [
    {
      title: "Programming & Backend",
      icon: "code",
      items: ["Python", "SQL", "FastAPI", "Flask", "REST APIs"]
    },
    {
      title: "Generative AI & NLP",
      icon: "sparkles",
      items: [
        "LLM Integration",
        "Prompt Engineering",
        "OpenAI SDK",
        "OpenRouter",
        "Groq & Gemini LLM APIs",
        "Retrieval-Augmented Workflows",
        "NLP"
      ]
    },
    {
      title: "Machine & Deep Learning",
      icon: "brain",
      items: [
        "Scikit-learn",
        "TensorFlow",
        "Keras",
        "PyTorch",
        "Random Forest",
        "K-Means Clustering",
        "Feature Engineering",
        "Model Evaluation"
      ]
    },
    {
      title: "Data Analytics & Visualization",
      icon: "chart",
      items: [
        "Pandas",
        "NumPy",
        "EDA",
        "Data Cleaning",
        "Matplotlib",
        "Seaborn",
        "Plotly",
        "Streamlit Dashboards"
      ]
    },
    {
      title: "Computer Vision & Speech AI",
      icon: "eye",
      items: [
        "YOLO",
        "EasyOCR",
        "Whisper Speech-to-Text",
        "Computer Vision",
        "Multimodal AI Pipelines"
      ]
    }
  ],

  /* PROJECTS
     status:  "development" | "completed"
     github / demo:  leave as "" to HIDE the button. Never put placeholder links.
     image:   path to a screenshot or illustration (any .svg/.png/.jpg/.webp).
              When you have a real screenshot, drop it in assets/images/projects/
              and change the path. Remove the line to hide the picture.
     To add a project: copy one block, change the text, done. */
  projects: [

    {
      id: "indian-law-rag-assistant",
      title: "Indian Law RAG Assistant",
      status: "completed",
      summary: 
        "An AI-powered full-stack web application that helps Indian citizens understand laws (BNS, IPC, Constitution) in plain language. It uses a RAG pipeline to provide strictly grounded, hallucination-free answers with voice support in English, Hindi, and Malayalam.",
      tech: [
        "Python",
        "Next.js", 
        "FastAPI", 
        "Neon PostgreSQL", 
        "Pgvector",
        "Google Gemini", 
        "Tailwind CSS"],
      features: [
      "Retrieval-Augmented Generation (RAG) pipeline for accurate legal answers.",
      "Hybrid search combining exact section lookup with semantic vector search.",
      "Automated mapping of legacy IPC sections to new BNS laws.",
      "Voice input (Speech-to-Text) and output (Text-to-Speech).",
      "Multilingual support: English, Hindi, and Malayalam."
      ],
      github: "https://github.com/sreesankar99/indian-law-rag-assistant",
      demo: "https://indian-law-rag-assistant-ftsi.vercel.app",
      image: "assets/images/projects/indian-law-app.png", // Matches your screenshot path
      imageAlt:
      "Screenshot of the Indian Law Assistant web app showing a search bar and legal answer."
    },
    {
       id: "indian-law-rag-assistant",
       title: "Indian Law RAG Assistant",
       status: "completed",
       summary:
         "An AI-powered full-stack web application that helps Indian citizens understand laws (BNS, IPC, Constitution) in plain language. It uses a RAG pipeline to provide strictly grounded, hallucination-free answers with voice support in English, Hindi, and Malayalam.",
       tech: ["Next.js", "FastAPI", "Neon PostgreSQL", "pgvector", "Google Gemini", "Tailwind CSS"],
       features: [
         "Retrieval-Augmented Generation (RAG) pipeline for accurate legal answers.",
         "Hybrid search combining exact section lookup with semantic vector search.",
         "Automated mapping of legacy IPC sections to new BNS laws.",
         "Voice input (Speech-to-Text) and output (Text-to-Speech).",
         "Multilingual support: English, Hindi, and Malayalam."
       ],
       github: "https://github.com/sreesankar99/indian-law-rag-assistant",
       demo: "https://indian-law-rag-assistant-ftsi.vercel.app",
       image: "assets/images/projects/indian-law-app.png",
       imageAlt:
         "Screenshot of the Indian Law Assistant web app showing a search bar and legal answer."
    },
    {
      id: "voice-assistant",
      title: "AI Voice Assistant",
      status: "development",
      summary:
        "A modular, Python-based personal AI assistant designed to combine speech recognition, conversational AI, memory, and multimodal vision capabilities.",
      tech: [
        "Python",
        "Whisper",
        "Groq & Gemini LLM APIs",
        "EasyOCR",
        "YOLO",
        "PyTorch",
        "FastAPI"
      ],
      features: [
        "Voice-based interaction using speech-to-text.",
        "Conversational responses using an integrated language model.",
        "OCR-based text recognition with EasyOCR.",
        "Object detection using YOLO.",
        "Modular architecture designed for future expansion.",
        "FastAPI service layer currently in development for cross-device access."
      ],
      github: "",
      demo: "",
      image: "assets/images/projects/voice-assistant.svg",
      imageAlt:
        "Illustration of a sound waveform beside an object-detection frame, representing speech and vision features."
    },
    {
      id: "business-analytics-assistant",
      title: "AI Business Analytics Assistant",
      status: "completed",
      summary:
        "An AI-powered analytics application that lets users upload CSV or Excel datasets and ask questions about their data in natural language.",
      tech: ["Python", "Streamlit", "Pandas", "NumPy", "Plotly", "OpenRouter", "OpenAI SDK"],
      features: [
        "Dataset upload and automated profiling.",
        "Natural-language questions about datasets.",
        "AI-assisted analysis and Python code generation.",
        "Interactive data visualizations.",
        "Excel worksheet selection and session-based conversation history."
      ],
      github: "https://github.com/sreesankar99/AI-Business_Analytics_Assistant",
      demo: "",
      image: "assets/images/projects/analytics-assistant.svg",
      imageAlt:
        "Illustration of a chat prompt next to bar and line charts, representing natural-language data analysis."
    },
    {
      id: "cybersecurity-threat-detection",
      title: "Cybersecurity Threat Detection",
      status: "completed",
      summary:
        "A machine learning and data analysis project focused on identifying suspicious network traffic and distinguishing normal activity from attacks.",
      tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
      features: [
        "Data cleaning and preprocessing.",
        "Exploratory data analysis and feature engineering.",
        "Random Forest classification for normal-versus-attack prediction and attack categorization.",
        "K-Means clustering to explore network traffic anomalies.",
        "Analysis of traffic patterns to support security insights."
      ],
      github: "https://github.com/sreesankar99/Cyber-Threat-detection",
      demo: "",
      image: "assets/images/projects/cyber-threat-detection.svg",
      imageAlt:
        "Illustration of a shield over a network graph with a few flagged nodes, representing threat detection."
    }
  ],

  /* Icons available: sparkles, code, chart, brain, dashboard */
  services: [
    {
      title: "Generative AI Application Development",
      icon: "sparkles",
      description:
        "Practical AI-powered applications built on LLM integrations, prompt engineering, and natural-language interfaces."
    },
    {
      title: "Python Development and Backend APIs",
      icon: "code",
      description:
        "Python applications, backend components, and REST API integrations using Flask and FastAPI."
    },
    {
      title: "Data Analysis and Business Intelligence",
      icon: "chart",
      description:
        "Data cleaning, exploratory analysis, feature engineering, and visualization that turn raw data into clear insights."
    },
    {
      title: "Machine Learning Solutions",
      icon: "brain",
      description:
        "Data-driven classification, clustering, and predictive modeling workflows for practical problems."
    },
    {
      title: "Interactive Analytics Dashboards",
      icon: "dashboard",
      description:
        "Interactive data applications and dashboards using Streamlit, Pandas, and Plotly."
    }
  ],

  /* status: "completed" | "in-progress" */
  education: [
    {
      title: "Professional Diploma in Artificial Intelligence and Machine Learning",
      org: "IPCS Global",
      place: "Kollam, Kerala",
      period: "",
      status: "completed"
    },
    {
      title: "Diploma in Computer Engineering",
      org: "Government Polytechnic College, Punalur",
      place: "Kollam, Kerala",
      period: "August 2017 – November 2021",
      detail: "CGPA: 7.27",
      status: "completed"
    }
  ]
};
