
"use client";

import { useLayoutEffect, useRef, useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  X,
  ArrowUpRight,
  Globe,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { Project } from "@/data/projects";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    // Open the native modal
    if (!dialog.open) {
      dialog.showModal();
    }

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

    // Cleanup when the modal is removed
    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus();
      }
    };
  }, []);

  return (
    <motion.dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, scale: 0.96, y: 16 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.96,
        y: reduceMotion ? 0 : 16,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.25,
        ease: "easeInOut",
      }}
      className="project-modal fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-primary/30 bg-surface p-0 text-foreground shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close project details"
          className="absolute right-4 top-4 cursor-pointer rounded-lg border border-border bg-background p-2 text-muted transition-colors hover:border-primary hover:text-accent"
        >
          <X size={22} />
        </button>

        {/* Categories */}
        <p className="mb-4 pr-12 font-mono text-xs tracking-widest text-accent">
          {project.categories.join(" / ")}
        </p>

        {/* Project title */}
        <h2
          id={titleId}
          className="pr-8 text-2xl font-bold leading-tight sm:text-3xl"
        >
          {project.title}
        </h2>

        {/* Period and status */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted">

          <div className="flex items-center gap-2">
            <CalendarDays size={16} />
            <span>{project.period}</span>
          </div>

          <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-accent">
            {project.status}
          </span>

        </div>

        {/* Description */}
        <p className="mt-6 leading-relaxed text-muted">
          {project.description}
        </p>

        {/* Key contributions */}
        <div className="mt-8 border-t border-border pt-6">

          <h3 className="mb-4 text-lg font-semibold">
            Key contributions
          </h3>

          <ul className="space-y-4">
            {project.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-3 text-sm leading-relaxed text-muted"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-accent"
                />

                <span>{detail}</span>
              </li>
            ))}
          </ul>

        </div>

        {/* Complete technology stack */}
        <div className="mt-8 border-t border-border pt-6">

          <h3 className="mb-4 text-lg font-semibold">
            Technology stack
          </h3>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-accent"
              >
                {tech}
              </span>
            ))}
          </div>

        </div>

        {/* External links */}
        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-8 flex flex-wrap gap-4 border-t border-border pt-6">

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-accent"
              >
                <FaGithub size={18} />
                View source code
                <ArrowUpRight size={16} />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-medium text-white transition-all hover:shadow-lg hover:shadow-primary/30"
              >
                <Globe size={18} />
                Visit live website
                <ArrowUpRight size={16} />
              </a>
            )}

          </div>
        )}

      </div>
    </motion.dialog>
  );
}
