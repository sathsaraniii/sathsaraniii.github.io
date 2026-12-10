import SectionHeading from "@/components/ui/SectionHeading";
import EducationCard from "@/components/ui/EducationCard";
import Reveal from "@/components/ui/Reveal";

import { education } from "@/data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-6 px-6 py-24 sm:scroll-mt-[-8px] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            number="01"
            label="EDUCATION"
            title="Academic Journey"
            description="Educational background and academic achievements."
          />
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-5 w-px bg-linear-to-b from-primary via-secondary/50 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {education.map((item, index) => (
              <Reveal
                key={item.id}
                delay={index * 0.1}
              >
                <div className="relative pl-12 sm:pl-20">
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-10 w-10 rounded-full border border-primary/40 bg-background shadow-[0_0_20px_#8b5cf620] sm:h-12 sm:w-12"
                  >
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </div>
                  </div>

                  <EducationCard education={item} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
