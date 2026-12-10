
import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceCard from "@/components/ui/ExperienceCard";
import Reveal from "@/components/ui/Reveal";

import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-6 px-6 py-24 sm:scroll-mt-[-8px] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">

        <Reveal>
          <SectionHeading
            number="02"
            label="PROFESSIONAL JOURNEY"
            title="Experience in action"
            description="Journey through industry, engineering, and academia."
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
            {experiences.map((experience, index) => (
              <Reveal
                key={experience.id}
                delay={index * 0.1}
              >
                <div className="relative pl-14 sm:pl-20">

                  {/* Timeline marker */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-10 w-10 rounded-full border border-primary/40 bg-background shadow-[0_0_20px_#8b5cf620] sm:h-12 sm:w-12"
                  >
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </div>
                  </div>

                  {/* Experience details */}
                  <ExperienceCard experience={experience} />

                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
