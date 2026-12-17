"use client";

import { AnimatePresence } from "motion/react";
import ProjectModal from "@/components/ui/ProjectModal";

import { useState } from "react";

import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ProjectCarousel from "@/components/ui/ProjectCarousel";

import { projects, type Project } from "@/data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="overflow-x-clip scroll-mt-6 px-6 py-24 sm:scroll-mt-[-8px] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            number="03"
            label="SELECTED PROJECTS"
            title="Turning ideas into reality."
            description="A collection of projects exploring software engineering, machine learning, and artificial intelligence."
          />
        </Reveal>
      </div>

      <Reveal className="mx-auto max-w-[1440px]">
        <ProjectCarousel
          projects={projects}
          onViewDetails={setSelectedProject}
        />
      </Reveal>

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
