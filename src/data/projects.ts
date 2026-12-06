
export type ProjectCategory =
  | "Software Engineering"
  | "AI / ML"
  | "Research";

export type Project = {
  id: string;
  title: string;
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
    period: "2026 — Present",
    categories: ["Research", "AI / ML"],
    status: "Ongoing",
    description:
      "Investigating emergent behaviours and mitigation mechanisms in multi-agent LLM systems.",
    details: [
      "Investigating coordination architectures and communication topologies.",
      "Exploring interaction-induced biased consensus in multi-agent systems.",
      "Designing and evaluating mitigation mechanisms through controlled experiments.",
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
    period: "Jul 2026 — Present",
    categories: ["Software Engineering"],
    status: "Ongoing",
    description:
      "A full-stack commercial web platform for surf lesson discovery, booking management, and administration.",
    details: [
      "Developed a responsive multi-location surf school website.",
      "Implemented lesson discovery and booking request workflows.",
      "Established automated CI/CD with separate preview and production environments.",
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
    period: "Jul 2025 — Nov 2025",
    categories: ["AI / ML", "Software Engineering"],
    status: "Completed",
    description:
      "An explainable machine learning platform for reproductive health risk prediction and clinical decision support.",
    details: [
      "Integrated predictive machine learning models into a web-based platform.",
      "Implemented REST APIs for real-time model inference.",
      "Used SHAP for prediction explainability and Streamlit for data exploration.",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "SHAP",
      "Streamlit",
      "Node.js",
      "Express.js",
      "React",
    ],
  },
];
