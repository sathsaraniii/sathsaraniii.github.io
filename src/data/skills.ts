import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import {
  LuBoxes, LuBrainCircuit, LuCloud, LuDatabase,
  LuServer, LuSquareTerminal,
} from "react-icons/lu";
import {
  SiCplusplus, SiCss, SiDjango, SiDocker, SiFastapi, SiGit,
  SiGithub, SiGithubactions, SiGo, SiHelm, SiHtml5, SiHuggingface, SiJavascript, SiKeras,
  SiKubernetes, SiLangchain, SiLanggraph, SiLinux,
  SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpensearch,
  SiOpentelemetry, SiPandas, SiPostgresql, SiPython, SiReact, SiScikitlearn,
  SiSpringboot, SiSupabase, SiTailwindcss, SiTensorflow, SiTypescript,
} from "react-icons/si";

type Technology = {
  name: string;
  icon?: IconType;
  color?: string;
  logo?: string;
};

type SkillCategory = {
  title: string;
  icon: IconType;
  wide?: boolean;
  technologies: Technology[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: LuSquareTerminal,
    technologies: [
      { name: "Python", icon: SiPython, color: "#FFD343" },
      { name: "Go", icon: SiGo, color: "#00ADD8" },
      { name: "Java", icon: FaJava, color: "#F58219" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#4595E6" },
      { name: "C++", icon: SiCplusplus, color: "#659AD2" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: LuBrainCircuit,
    technologies: [
      { name: "LangChain", icon: SiLangchain, color: "#80D5C5" },
      { name: "LangGraph", icon: SiLanggraph, color: "#80D5C5" },
      { name: "FastMCP", logo: "/skills/fastmcp.svg" },
      { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF8F00" },
      { name: "Keras", icon: SiKeras, color: "#FF5252" },
      { name: "Hugging Face", icon: SiHuggingface, color: "#FFD21E" },
      { name: "Pandas", icon: SiPandas, color: "#B5A5FF" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
    ],
  },
  {
    title: "Web & Backend Engineering",
    icon: LuServer,
    technologies: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Node.js", icon: SiNodedotjs, color: "#83CD29" },
      { name: "FastAPI", icon: SiFastapi, color: "#00C7B7" },
      { name: "Django", icon: SiDjango, color: "#44B78B" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
      { name: "HTML", icon: SiHtml5, color: "#F16529" },
      { name: "CSS", icon: SiCss, color: "#A78BFA" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    title: "Databases & Data Platforms",
    icon: LuDatabase,
    technologies: [
      { name: "MySQL", icon: SiMysql, color: "#63BAED" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#78ABDB" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
      { name: "Pinecone", icon: LuDatabase },
      { name: "OpenSearch", icon: SiOpensearch, color: "#49BBFF" },
    ],
  },
  {
    title: "Cloud, DevOps & Observability",
    icon: LuCloud,
    wide: true,
    technologies: [
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#5688FF" },
      { name: "Helm", icon: SiHelm, color: "#8AA6FF" },
      { name: "K3d", icon: LuBoxes },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#559EFF" },
      { name: "OpenTelemetry", icon: SiOpentelemetry, color: "#F5A800" },
    ],
  },
];
