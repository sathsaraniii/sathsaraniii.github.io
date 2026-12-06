
export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "industry" | "academic";
  description: string;
  contributions: string[];
  skills: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "choreo-internship",
    role: "Software Engineer Intern — AI",
    company: "Choreo Labs (formerly WSO2)",
    period: "Nov 2025 — May 2026",
    type: "industry",
    description:
      "Contributed to the development of agent management and AI observability capabilities.",
    contributions: [
      "Developed Model Context Protocol (MCP) capabilities for Agent Manager.",
      "Contributed to agent trace analysis and anomaly detection capabilities.",
      "Participated in release validation and software testing to improve system reliability.",
    ],
    skills: [
      "Agentic AI",
      "MCP",
      "AI Observability",
      "Software Engineering",
      "API Integration",
    ],
  },
    {
    id: "teaching-assistant",
    role: "Teaching Assistant",
    company: "University of Moratuwa",
    period: "Jul 2026 — Nov 2026",
    type: "academic",
    description:
      "Teaching Assistant for the Data Science and Engineering Project module.",
    contributions: [
      "Guided undergraduate teams throughout their project development process.",
      "Evaluated project documentation, software architectures, and technical deliverables.",
      "Assessed individual contributions and provided constructive feedback.",
    ],
    skills: [
      "Data Science",
      "Mentoring",
      "Project Evaluation",
      "Software Engineering",
    ],
  },
];
