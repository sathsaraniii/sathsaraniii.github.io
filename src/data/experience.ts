export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "industry" | "academic";
  description: string;
  contributions: string[];
  skills?: string[];
  logo: string;
  logoFallback: string;
};

export const experiences: ExperienceItem[] = [
  {
    id: "choreo-internship",
    role: "Software Engineer Intern - AI",
    company: "Choreo Labs (formerly WSO2)",
    period: "Nov 2025 - May 2026",
    type: "industry",
    description:
      "Contributed to the research and development of Agent Manager, focusing on AI agent lifecycle management, observability, reliability and production-ready AI platforms.",
    contributions: [
      "Designed and implemented MCP (Model Context Protocol) capabilities for Agent Manager to support IDE-level AI agent lifecycle management.",
      "Researched and developed a trace analysis capability for Agent Manager to improve observability, debugging, and runtime understanding of AI agent executions.",
      "Contributed to research and engineering initiatives focused on AI agent reliability, governance, and platform-level observability.",
      "Explored anomaly detection methodologies for single-agent and multi-agent systems, focusing on abnormal runtime behaviours, coordination issues, and reliability risks.",
      "Contributed to testing, issue reproduction, failure analysis, and validation of Agent Manager releases, supporting product quality and root-cause investigation.",
      "Gained exposure to interconnected platform components, including OpenChoreo, and engineering practices involved in developing production-ready AI platforms.",
    ],
    skills: [
      "Go",
      "Python",
      "FastMCP",
      "OpenTelemetry",
      "OpenSearch",
      "OAuth 2.0",
      "JWT",
      "Docker",
      "Kubernetes",
      "Helm",
      "K3d",
    ],
    logo: "/images/experience/choreo.svg",
    logoFallback: "CL",
  },
  {
    id: "teaching-assistant",
    role: "Teaching Assistant - Data Science and Engineering Project",
    company: "University of Moratuwa",
    period: "Jul 2026 - Nov 2026",
    type: "academic",
    description:
      "Mentored undergraduate student teams and supported the technical evaluation of Data Science and Engineering projects.",
    contributions: [
      "Mentored two undergraduate student teams throughout their project development, providing technical guidance on solution design, implementation, and problem-solving.",
      "Assisted in evaluating project deliverables, technical documentation, and student presentations, providing constructive feedback to improve project quality.",
    ],
    skills: [
      "Student Mentoring",
      "Technical Guidance",
      "Technical Evaluation",
    ],
    logo: "/images/education/uom.png",
    logoFallback: "UM",
  },
];
