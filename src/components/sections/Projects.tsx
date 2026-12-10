"use client";

import { AnimatePresence } from "motion/react";
import ProjectModal from "@/components/ui/ProjectModal";

import { useState } from "react";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProjectCarousel from "@/components/ui/ProjectCarousel";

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

  const filteredProjects = projects.filter(
    (project) =>
      activeFilter === "All Projects" ||
      project.categories.includes(activeFilter)
  );

  function handleViewDetails(project: Project) {
    setSelectedProject(project);
  }

  function handleFilterChange(filter: Filter) {
    setActiveFilter(filter);
  }

  return (
    <section
      id="projects"
      className="scroll-mt-6 px-6 py-24 sm:scroll-mt-[-8px] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <Reveal>
          <SectionHeading
            number="03"
            label="SELECTED PROJECTS"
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
                onClick={() => handleFilterChange(filter)}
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

        <Reveal>
          <ProjectCarousel
            key={activeFilter}
            projects={filteredProjects}
            onViewDetails={handleViewDetails}
          />
        </Reveal>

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
