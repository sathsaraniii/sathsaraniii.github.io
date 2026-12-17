import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import { SiKaggle } from "react-icons/si";

export type Certification = {
  id: string;
  title: string;
  organization: string;
  type: "Certification" | "Professional Training" | "Professional Development";
  status: "Ongoing" | "Completed";
  period?: string;
  logo?: string | IconType;
  logoColor?: string;
  credentialUrl?: string;
  credentialId?: string;
  // Path relative to the public directory, e.g. /documents/course.pdf
  certificatePdf?: string;
};

const kaggle = {
  organization: "Kaggle",
  type: "Certification",
  status: "Completed",
  logo: SiKaggle,
  logoColor: "#20BEFF",
} as const;

export const certifications: Certification[] = [
  {
    id: "generative-ai-foundations",
    title: "Generative AI Foundations",
    organization: "AWS Academy",
    type: "Professional Training",
    status: "Completed",
    logo: FaAws,
    logoColor: "#FF9900",
    credentialUrl: "https://www.credly.com/badges/c3f4600f-e45f-40d0-b5a7-73dc85f57d99/public_url",
  },
  {
    ...kaggle,
    id: "intro-machine-learning",
    title: "Introduction to Machine Learning",
    credentialUrl: "https://www.kaggle.com/learn/certification/sathsaranii/intro-to-machine-learning",
  },
  {
    ...kaggle,
    id: "machine-learning-explainability",
    title: "Machine Learning Explainability",
    credentialUrl: "https://www.kaggle.com/learn/certification/sathsaranii/machine-learning-explainability",
  },
  {
    ...kaggle,
    id: "game-ai-reinforcement-learning",
    title: "Intro to Game AI and Reinforcement Learning",
    credentialUrl: "https://www.kaggle.com/learn/certification/sathsaranii/intro-to-game-ai-and-reinforcement-learning",
  },
  {
    id: "linux-devops",
    title: "Linux Administration & DevOps Engineering Training",
    organization: "Choreo Labs (formerly WSO2)",
    type: "Professional Training",
    status: "Ongoing",
    period: "2026 – Present",
    logo: "/images/experience/choreo.svg",
  },
  {
    id: "quantum-computing",
    title: "Quantum Computing, Filtering, and Control",
    organization: "University of Peradeniya",
    type: "Professional Development",
    status: "Ongoing",
    period: "2026 – Present",
    logo: "/images/certifications/peradeniya.png",
  },
];
