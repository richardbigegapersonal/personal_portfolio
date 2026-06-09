export interface GitHubProject {
  name: string;
  repo: string;
  url: string;
  maturity: "production" | "prototype" | "research" | "platform component" | "learning";
  capability: string;
  signal: string;
  stack: string[];
  staffRelevance: string;
}

export const githubProjects: GitHubProject[] = [
  {
    name: "AgentIQ",
    repo: "agentiq",
    url: "https://github.com/richardbigegapersonal/agentiq",
    maturity: "production",
    capability: "Agentic AI framework with modular architecture",
    signal:
      "LangChain-powered orchestration, RAG with Pinecone, Redis memory, LangSmith observability, FastAPI server, Streamlit dashboard, Docker, CI/CD, 33 commits",
    stack: ["Python", "LangChain", "Pinecone", "Redis", "FastAPI", "Docker"],
    staffRelevance:
      "Shows principal-level AI platform strategy: modular agents, observability, memory, and production deployment patterns.",
  },
  {
    name: "LeadIQ-AI Platform",
    repo: "agentiq_platform",
    url: "https://github.com/richardbigegapersonal/agentiq_platform",
    maturity: "production",
    capability: "End-to-end microservices AI platform",
    signal:
      "Agent service, API gateway, enricher, lead collector, ledger DB, vector service, K8s configs, Docker, 65 commits",
    stack: ["Python", "JavaScript", "Docker", "Kubernetes", "Microservices"],
    staffRelevance:
      "Demonstrates full-stack AI platform architecture with real service boundaries, data layers, and deployment orchestration.",
  },
  {
    name: "Agentic Support Copilot",
    repo: "agentic-support-copilot",
    url: "https://github.com/richardbigegapersonal/agentic-support-copilot",
    maturity: "prototype",
    capability: "Enterprise NLP and support intelligence",
    signal:
      "Finance-grade support assistant with SQLite lookup, TF-IDF KB search, agent loop (router → plan → execute), PII guardrails, observability with correlation IDs",
    stack: ["Python", "NLP", "SQLite", "FastAPI"],
    staffRelevance:
      "Connects directly to Vonage support automation experience — copilot workflows with production-grade guardrails.",
  },
  {
    name: "AIML Fraud Pipeline",
    repo: "aiml-fraud-pipeline",
    url: "https://github.com/richardbigegapersonal/aiml-fraud-pipeline",
    maturity: "prototype",
    capability: "Risk modeling and production ML pipeline",
    signal:
      "Synthetic data generation, EDA, feature engineering, LightGBM with PR-AUC, SHAP explainability, FastAPI serving, drift monitor (PSI/KS), tests",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI"],
    staffRelevance:
      "Shows pipeline discipline for high-stakes ML systems: explainability, drift detection, and serving infrastructure.",
  },
  {
    name: "SLM Risk Fine-tune (LoRA)",
    repo: "slm-risk-finetune-lora",
    url: "https://github.com/richardbigegapersonal/slm-risk-finetune-lora",
    maturity: "research",
    capability: "Model fine-tuning and LM specialization",
    signal:
      "LoRA fine-tuning of TinyLlama for risk scoring (FRAUD, MERCHANT_ERROR, PASSWORD_RESET, INFO), evaluation, inference, LogReg baseline",
    stack: ["Python", "LoRA", "TinyLlama", "Hugging Face"],
    staffRelevance:
      "Shows modern model adaptation beyond generic prompting — efficient fine-tuning for domain-specific classification.",
  },
  {
    name: "Predictive Test Selection",
    repo: "ai-workflow-predictive-test-selection",
    url: "https://github.com/richardbigegapersonal/ai-workflow-predictive-test-selection",
    maturity: "prototype",
    capability: "AI workflow automation and predictive quality",
    signal:
      "XGBoost model predicting test failures from commit metadata, reducing regression runtime from ~50min to ~7min, dashboard, CI/CD",
    stack: ["Python", "XGBoost", "CI/CD"],
    staffRelevance:
      "Demonstrates applying ML to engineering productivity — operational leverage through intelligent automation.",
  },
  {
    name: "iFraudDetect",
    repo: "iFraudDetect",
    url: "https://github.com/richardbigegapersonal/iFraudDetect",
    maturity: "prototype",
    capability: "End-to-end fraud detection system",
    signal:
      "Complete fraud detection pipeline for e-commerce with notebooks, models, dashboards, presentations, CI/CD",
    stack: ["Python", "MLOps", "Power BI"],
    staffRelevance:
      "Full-lifecycle ML project with stakeholder presentations and production pipeline thinking.",
  },
  {
    name: "Neopixels Data Visualizer",
    repo: "Neopixels-Data-Visualizer",
    url: "https://github.com/richardbigegapersonal/Neopixels-Data-Visualizer",
    maturity: "production",
    capability: "Real-time systems and data visualization",
    signal:
      "Node.js toolkit with SAP HANA integration, OPC LED pulse visualization, SOAP/SDMA lab monitoring, 12 commits",
    stack: ["Node.js", "JavaScript", "SAP-HANA", "React.js"],
    staffRelevance:
      "Differentiates from notebook-only data scientists — spans hardware, embedded, backend, and frontend systems.",
  },
];
