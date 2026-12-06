
import {
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceCard from "@/components/ui/ExperienceCard";
import Reveal from "@/components/ui/Reveal";

import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <Reveal>
          <SectionHeading
            number="02"
            label="PROFESSIONAL JOURNEY"
            title="Experience in action."
            description="My journey through industry, engineering, and academia."
          />
        </Reveal>

        {/* Timeline container */}
        <div className="relative">

          {/* Vertical timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-5 w-px bg-linear-to-b from-primary via-secondary/50 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {experiences.map((experience, index) => {
              const Icon =
                experience.type === "industry"
                  ? BriefcaseBusiness
                  : GraduationCap;

              return (
                <Reveal
                  key={experience.id}
                  delay={index * 0.1}
                >
                  <div className="relative pl-14 sm:pl-20">

                    {/* Timeline marker */}
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background text-accent shadow-[0_0_20px_#8b5cf620] sm:h-12 sm:w-12">
                      <Icon size={22} />
                    </div>

                    {/* Experience details */}
                    <ExperienceCard
                      experience={experience}
                      defaultExpanded={
                        experience.type === "industry"
                      }
                    />

                  </div>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
