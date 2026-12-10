
export type ProjectCategory =
  | "Software Engineering"
  | "AI / ML"
  | "Research";

export type Project = {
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
    id: "health-risk-prediction",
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
];
