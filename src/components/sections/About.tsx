
import {
  UserRound,
  GraduationCap,
  Award,
  Code2,
  BrainCircuit,
  FlaskConical,
} from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import Reveal from "@/components/ui/Reveal";

const interests = [
  {
    title: "Software Engineering",
    description:
      "Building reliable software and scalable applications.",
    icon: Code2,
    color: "text-accent",
  },
  {
    title: "Agentic AI",
    description:
      "Exploring agent governance, observability, and intelligent systems.",
    icon: BrainCircuit,
    color: "text-secondary",
  },
  {
    title: "Research",
    description:
      "Investigating emerging challenges in multi-agent LLM systems.",
    icon: FlaskConical,
    color: "text-accent",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
            <SectionHeading
            number="01"
            label="GET TO KNOW ME"
            title="Behind the code."
            description="A little about who I am, what I do, and what drives me."
            />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

          {/* Personal introduction */}
          <Reveal className="md:col-span-2" delay={0.1}>
          <BentoCard className="h-full">
            <UserRound
              size={30}
              className="mb-5 text-accent"
            />

            <h3 className="text-2xl font-semibold">
              Curiosity meets engineering.
            </h3>

            <p className="mt-4 leading-relaxed text-muted">
              I&apos;m a Computer Science and Engineering
              undergraduate at the University of Moratuwa,
              passionate about Agentic AI, software engineering,
              and machine learning.
            </p>

            <p className="mt-4 leading-relaxed text-muted">
              I enjoy tackling challenging engineering problems,
              exploring new technologies, and transforming ideas
              into meaningful software solutions.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Developer", "Researcher", "Continuous learner"].map(
                (label) => (
                  <span
                    key={label}
                    className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-accent"
                  >
                    {label}
                  </span>
                )
              )}
            </div>
            </BentoCard>
            </Reveal>

        {/* Profile card */}
        <Reveal delay={0.1} className="h-full w-full">
        <BentoCard className="flex h-full w-full flex-col items-center justify-center text-center">

            <div className="mx-auto mb-5 flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            <span className="bg-linear-to-r from-accent to-secondary bg-clip-text text-5xl font-bold tracking-tight text-transparent">
                SA.
            </span>
            </div>

            <h3 className="text-lg font-semibold">
            Sathsarani Amarasinghe
            </h3>

            <p className="mt-2 text-sm text-muted">
            Developer & Researcher
            </p>

        </BentoCard>
        </Reveal>
          {/* <Reveal className="flex flex-col items-center justify-center text-center" delay={0.1}>
          <BentoCard className="h-full">

            <div className="mb-5 flex h-36 w-36 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <span className="bg-linear-to-r from-accent to-secondary bg-clip-text text-5xl font-bold tracking-tight text-transparent">
                    SA.
                </span>
            </div>

            <h3 className="text-lg font-semibold">
              Sathsarani Amarasinghe
            </h3>

            <p className="mt-2 text-sm text-muted">
              Developer & Researcher
            </p>

          </BentoCard>
        </Reveal> */}

          {/* Education */}
          <Reveal className="lg:col-span-2" delay={0.1}>
          <BentoCard className="h-full">

            <GraduationCap
              size={30}
              className="mb-5 text-secondary"
            />

            <h3 className="text-xl font-semibold">
              Education
            </h3>

            <p className="mt-4 text-lg font-medium">
              University of Moratuwa
            </p>

            <p className="mt-2 text-muted">
              BSc Eng Hons, Computer Science & Engineering
            </p>

            <p className="mt-1 text-sm text-muted">
              Specializing in Data Science & Engineering
            </p>

            <p className="mt-4 font-mono text-sm text-accent">
              2023 — Present
            </p>

          </BentoCard>
          </Reveal>

          {/* Academic achievement */}
          <Reveal delay={0.1}>
          <BentoCard className="h-full">

            <Award
              size={30}
              className="mb-5 text-accent"
            />

            <p className="text-5xl font-bold text-accent">
              3.80
            </p>

            <h3 className="mt-2 text-lg font-medium">
              CGPA / 4.00
            </h3>

            <p className="mt-3 text-sm text-muted">
              Dean&apos;s List
            </p>

            <p className="mt-1 text-sm text-muted">
              Semesters 2, 5 & 6
            </p>

          </BentoCard>
          </Reveal>

          {/* Professional interests */}
          {/* {interests.map((interest) => {
            const Icon = interest.icon;

            return (
              <BentoCard key={interest.title}>

                <Icon
                  size={30}
                  className={`mb-5 ${interest.color}`}
                />

                <h3 className="text-lg font-semibold">
                  {interest.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {interest.description}
                </p>

              </BentoCard>
            );
          })} */}

        </div>
      </div>
    </section>
  );
}
