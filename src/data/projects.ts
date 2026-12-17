
export type ProjectCategory =
  | "Software Engineering"
  | "AI / ML"
  | "Research";

export const projectTypes = ["Academic", "Non-Academic"] as const;
export type ProjectType = (typeof projectTypes)[number];

export type Project = {
  projectType: ProjectType;
  publication?: {
    title: string;
    venue?: string;
    year?: number;
    url?: string;
  };
  id: string;
  title: string;
  subtitle?: string;
  period: string;
  categories: ProjectCategory[];
  status: "Ongoing" | "Completed";
  description: string;
  details: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "multi-agent-systems",
    projectType: "Academic",
    title: "Engineering Emergent Behaviours in Multi-Agent LLM Systems",
    subtitle: "Final Year Project (FYP)",
    period: "May 2026 — Present",
    categories: ["Research", "AI / ML"],
    status: "Ongoing",
    description:
      "Investigating emergent behaviours in multi-agent LLM systems and developing mitigation mechanisms to improve collective decision-making and reliability.",
    details: [
      "Investigating coordination architectures, communication topologies, and emergent behaviours in LLM-based multi-agent systems, with a particular focus on interaction-induced biased consensus.",
      "Designing and developing mitigation mechanisms to address biased consensus arising from inter-agent interactions, aiming to improve collective decision-making and system reliability.",
      "Conducting controlled experiments and performance benchmarking to analyse the relationship between system architecture and emergent behaviours, and evaluate the effectiveness of proposed mitigation mechanisms.",
    ],
    technologies: [
      "Python",
      "OpenAI API",
      "Gemini API",
      "OpenTelemetry",
    ],
  },
  {
    id: "luna-lanka",
    projectType: "Non-Academic",
    title: "Luna Lanka — Surf School Web Platform",
    period: "July 2026 — Present",
    categories: ["Software Engineering"],
    status: "Ongoing",
    description:
      "A full-stack commercial web platform supporting multi-location surf lesson discovery, customer bookings and centralized administration.",
    details: [
      "Developed a full-stack commercial web platform featuring multi-location surf lesson discovery, customer booking management, and centralized administrative functionality.",
      "Implemented responsive user interfaces and integrated Supabase for backend data management, supporting customer-facing and administrative workflows.",
      "Implemented CI/CD workflows with automated linting, type checking, and production builds, maintaining separate preview and production environments on Vercel with custom domain integration.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "GitHub Actions",
      "Vercel",
    ],
    liveUrl: "https://www.lunalankasurfschool.com/",
  },
  {
    id: "document-assistant",
    projectType: "Non-Academic",
    title: "Document Intelligence Assistant",
    period: "Dec 2026 – Present",
    categories: ["AI / ML", "Software Engineering"],
    status: "Ongoing",
    description:
      "An AI-powered document intelligence assistant using retrieval-augmented generation to retrieve relevant document content and generate context-grounded responses, supported by an evaluation framework.",
    details: [
      "Developed a document ingestion and preprocessing pipeline for extracting and chunking PDF content.",
      "Implemented semantic embeddings using Sentence Transformers and vector storage using Pinecone.",
      "Developed a retrieval-augmented generation pipeline for context-grounded question answering.",
      "Integrated RAGAS to evaluate faithfulness, answer relevancy, context precision and context recall.",
      "Agent-based reasoning, advanced retrieval strategies and FastAPI integration are planned.",
    ],
    technologies: [
      "Python",
      "RAG",
      "Sentence Transformers",
      "Pinecone",
      "Gemini API",
      "RAGAS",
    ],
  },
  {
    id: "health-risk-prediction",
    projectType: "Academic",
    title: "Reproductive Health Risk Prediction Platform",
    period: "July 2025 — November 2025",
    categories: ["AI / ML", "Software Engineering"],
    status: "Completed",
    description:
      "An explainable machine learning-based clinical decision-support platform for reproductive health risk prediction.",
    details: [
      "Developed an ML-based clinical decision-support platform for reproductive health risk prediction, integrating predictive models with dedicated frontend and backend components.",
      "Designed and implemented REST APIs for real-time model inference, enabling seamless integration of machine learning models into the web application.",
      "Implemented SHAP-based explainability to support the interpretation of individual risk predictions and feature contributions.",
      "Developed an interactive Streamlit dashboard for exploratory data analysis, visualization, and identification of underlying data patterns.",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "SHAP",
      "Streamlit",
      "Node.js",
      "Express.js",
      "React.js",
    ],
  },
  {
    id: "smart-campus",
    projectType: "Academic",
    title: "Smart Campus Resource Allocation System",
    period: "April 2025 — May 2025",
    categories: ["Software Engineering"],
    status: "Completed",
    description:
      "An intelligent campus resource allocation system combining scheduling optimization, microservices and real-time resource availability updates.",
    details: [
      "Developed an intelligent resource allocation subsystem for campus facilities, integrating Google OR-Tools for scheduling optimization and conflict-aware resource allocation.",
      "Designed and implemented resource booking workflows with role-based access control, historical booking records, and administrative conflict resolution.",
      "Implemented a microservices-based architecture using RabbitMQ for inter-service communication and MQTT for real-time resource availability updates.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React.js",
      "Google OR-Tools",
      "MQTT",
      "Supabase",
      "RabbitMQ",
    ],
  },
  {
    id: "insurance-intelligence",
    projectType: "Non-Academic",
    title: "Insurance Agent Performance Intelligence Platform",
    period: "May 2025",
    categories: ["AI / ML"],
    status: "Completed",
    description:
      "An AI-powered predictive analytics platform for insurance agent performance monitoring, anomaly detection and actionable recommendations.",
    details: [
      "Developed a predictive analytics dashboard to monitor insurance agent performance and identify anomalous behavioural patterns using clustering and anomaly detection techniques.",
      "Integrated GPT-4 to generate context-aware performance recommendations and support the interpretation of analytical results.",
      "Developed interactive KPI visualizations and decision-support dashboards to present actionable performance insights.",
    ],
    technologies: [
      "Python",
      "scikit-learn",
      "GPT-4",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
    ],
  },
  {
    id: "python-explainer",
    projectType: "Non-Academic",
    title: "AI Python Code Explainer",
    period: "Aug 2025 – Oct 2025",
    categories: ["AI / ML", "Software Engineering"],
    status: "Completed",
    description:
      "An AI-powered platform for analyzing uploaded Python code and generating function-wise explanations using large language models.",
    details: [
      "Built an AI-powered platform for uploading Python code and generating function-wise explanations.",
      "Integrated LLM-based inference to support real-time code analysis and explanation generation.",
      "Developed a modular frontend-backend architecture for efficient code parsing, user interaction and response delivery.",
    ],
    technologies: [
      "Python",
      "Gemini API",
      "React",
      "Node.js",
      "Express.js",
    ],
  },
  {
    id: "online-purchasing",
    projectType: "Academic",
    title: "Online Shopping During Crises in Sri Lanka",
    period: "Mar 2025 – May 2025",
    categories: ["Research"],
    status: "Completed",
    description:
      "A data science study investigating online purchasing behavior in Sri Lanka during crises using statistical analysis and association rule mining.",
    details: [
      "Analyzed survey data to identify behavioral patterns influencing online purchasing during crisis periods.",
      "Applied hypothesis testing and Apriori rule mining to extract associations across user segments.",
      "Derived insights on factors driving e-commerce adoption under constrained conditions.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "Seaborn",
      "Statsmodels",
      "mlxtend",
      "Hypothesis Testing",
      "Association Rule Mining",
    ],
  },
  {
    id: "nanoprocessor",
    projectType: "Academic",
    title: "4-Bit Nanoprocessor",
    period: "2023",
    categories: ["Software Engineering"],
    status: "Completed",
    description:
      "A custom 4-bit processor designed from scratch in VHDL, simulated and validated on a Basys3 FPGA board.",
    details: [
      "Built a small 4-bit processor from the ground up in VHDL.",
      "Designed and simulated each component, including the register bank, adder/subtractor, program counter, multiplexers and instruction decoder.",
      "Integrated the individual components into a working processor datapath.",
      "Ran programs on a Basys3 FPGA board to test the processor on real hardware.",
    ],
    technologies: [
      "VHDL",
      "Basys3 FPGA",
    ],
    githubUrl: "https://github.com/sathsaraniii/Nanoprocessor-Design-Project",
  },
  {
    id: "cssp",
    projectType: "Academic",
    title: "Randomization in Column Subset Selection",
    subtitle: "Research Publication",
    publication: {
      title: "Decomposing the Effects of Randomization in Column Subset Selection",
    },
    period: "Aug 2026 – Sep 2026",
    categories: ["Research"],
    status: "Completed",
    description:
      "A study of how randomization affects the accuracy and runtime of low-rank matrix approximations built from a subset of the original columns.",
    details: [
      "Compared six pipelines pairing deterministic and randomized SVD with three column selection methods — Osinsky, adaptive randomized pivoting (ARP) and Rejection ARP.",
      "Held the matrix, target rank and singular vector basis fixed to isolate how randomized column selection affects reconstruction error across repeated trials.",
      "Measured reconstruction error and runtime across experiments varying target rank, matrix structure and sparsity.",
    ],
    technologies: [
      "Python",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "Randomized SVD",
      "Adaptive Randomized Pivoting",
    ],
    githubUrl: "https://github.com/sathsaraniii/CSSP",
  },
];
