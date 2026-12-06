"use client";

import ProjectModal from "@/components/ui/ProjectModal";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";

import {
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "All Projects" | ProjectCategory;

const filters: Filter[] = [
  "All Projects",
  "Software Engineering",
  "AI / ML",
  "Research",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>("All Projects");
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);
  
  const reduceMotion = useReducedMotion();

  const filteredProjects = projects.filter(
    (project) =>
      activeFilter === "All Projects" ||
      project.categories.includes(activeFilter)
  );

  function handleViewDetails(project: Project) {
    setSelectedProject(project);
  }

  return (
    <section
      id="projects"
      className="scroll-mt-24 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <Reveal>
          <SectionHeading
            number="03"
            label="SELECTED WORK"
            title="Turning ideas into reality."
            description="A collection of projects exploring software engineering, artificial intelligence, and research."
          />
        </Reveal>

        {/* Category filters */}
        <Reveal>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-3"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "border-primary bg-primary/15 text-accent"
                    : "border-border bg-surface text-muted hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Project grid */}
        <motion.div
          layout={!reduceMotion}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout={!reduceMotion}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 20,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.95,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  onViewDetails={handleViewDetails}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      <AnimatePresence>
        {selectedProject && (
            <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            />
        )}
      </AnimatePresence>

    </section>
  );
}
