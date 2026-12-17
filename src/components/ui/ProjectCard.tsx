
import {
  ArrowUpRight,
  BrainCircuit,
  ChartScatter,
  CodeXml,
  Cpu,
  FileSearch,
  Globe,
  Grid3X3,
  ChartNoAxesCombined,
  ServerCog,
  TrendingUp,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import BentoCard from "@/components/ui/BentoCard";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  onViewDetails: (project: Project) => void;
  detailsEnabled?: boolean;
};

const projectIcons = {
  "multi-agent-systems": BrainCircuit,
  "luna-lanka": Globe,
  "health-risk-prediction": ChartNoAxesCombined,
  "smart-campus": ServerCog,
  "insurance-intelligence": TrendingUp,
  "document-assistant": FileSearch,
  "python-explainer": CodeXml,
  "online-purchasing": ChartScatter,
  nanoprocessor: Cpu,
  cssp: Grid3X3,
};

export default function ProjectCard({
  project,
  onViewDetails,
  detailsEnabled = true,
}: ProjectCardProps) {
  const Icon =
    projectIcons[project.id as keyof typeof projectIcons] ?? Globe;

  return (
    <BentoCard className="project-card flex h-full flex-col">
      <div className="relative">
        <div className="relative mb-4 hidden h-36 items-center justify-center overflow-hidden rounded-xl border border-primary/20 bg-linear-to-br from-primary/15 via-surface to-secondary/10 sm:mb-6 sm:flex sm:h-44">
          <div className="hero-grid absolute inset-0" />

          <div className="project-card-glow absolute h-28 w-28 rounded-full bg-primary/20 blur-3xl" />

          <Icon
            size={64}
            strokeWidth={1.5}
            className="relative text-accent transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="min-w-0 flex-1 font-mono text-xs tracking-wide text-accent">
            {project.categories.join(" / ")}
          </p>

          <span className="shrink-0 rounded-full border border-white/10 bg-background/80 px-3 py-1 text-xs text-muted sm:absolute sm:right-3 sm:top-3">
            {project.status}
          </span>
        </div>
      </div>

      {project.subtitle && (
        <p className="mb-1 text-xs font-medium text-secondary sm:mb-2">
          {project.subtitle}
        </p>
      )}

      {/* Title */}
      <h3 className="min-w-0 break-words text-xl font-semibold leading-snug">
        {project.title}
      </h3>

      {/* Period */}
      <p className="mt-1 text-xs text-muted sm:mt-2">
        {project.period}
      </p>

      {/* Description */}
      <p className="mt-3 text-justify text-sm leading-relaxed text-muted sm:mt-4 sm:text-left">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mb-4 mt-4 flex flex-wrap gap-2 sm:mb-6 sm:mt-5">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="max-w-full whitespace-normal break-words rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-accent"
          >
            {tech}
          </span>
        ))}

        {project.technologies.length > 4 && (
        detailsEnabled ? (
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            aria-label={`View all technologies for ${project.title}`}
            className="cursor-pointer rounded-full border border-border px-3 py-1 text-xs text-muted transition-colors hover:border-primary hover:text-accent"
          >
            +{project.technologies.length - 4}
          </button>
        ) : (
          <span className="max-w-full whitespace-normal break-words rounded-full border border-border px-3 py-1 text-xs text-muted">
            +{project.technologies.length - 4}
          </span>
        )
        )}
      </div>

      {/* Card footer */}
      <div className="relative mt-auto flex items-center justify-between border-t border-border pt-4 sm:pt-5">

        {detailsEnabled ? (
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-secondary"
          >
            View details
            <ArrowUpRight size={16} />
          </button>
        ) : (
          <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
            View details
            <ArrowUpRight size={16} />
          </span>
        )}

        <div className="flex items-center gap-3">

          {detailsEnabled && project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="text-muted transition-colors hover:text-accent"
            >
              <FaGithub size={20} />
            </a>
          )}

          {detailsEnabled && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live website for ${project.title}`}
              className="text-muted transition-colors hover:text-accent"
            >
              <Globe size={20} />
            </a>
          )}

        </div>
      </div>

    </BentoCard>
  );
}
