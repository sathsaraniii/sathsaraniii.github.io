
"use client";

import { useState, useId } from "react";
import { ChevronDown, CalendarDays } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import BentoCard from "@/components/ui/BentoCard";
import type { ExperienceItem } from "@/data/experience";

type ExperienceCardProps = {
  experience: ExperienceItem;
  defaultExpanded?: boolean;
};

export default function ExperienceCard({
  experience,
  defaultExpanded = false,
}: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const reduceMotion = useReducedMotion();
  const contentId = useId();

  return (
    <BentoCard className="w-full">

      {/* Duration */}
      <div className="mb-4 flex items-center gap-2 text-sm text-muted">
        <CalendarDays size={16} />
        <span>{experience.period}</span>
      </div>

      {/* Position */}
      <h3 className="text-xl font-semibold sm:text-2xl">
        {experience.role}
      </h3>

      <p className="mt-2 font-medium text-accent">
        {experience.company}
      </p>

      <p className="mt-4 leading-relaxed text-muted">
        {experience.description}
      </p>

      {/* Expandable content */}
      <div id={contentId}>
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >
              <div className="mt-6 border-t border-border pt-6">

                <h4 className="mb-4 font-medium">
                  Key contributions
                </h4>

                <ul className="space-y-3">
                  {experience.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expand/collapse button */}
      <button
        type="button"
        onClick={() => setIsExpanded((previous) => !previous)}
        aria-expanded={isExpanded}
        aria-controls={contentId}
        className="relative mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-secondary"
      >
        {isExpanded ? "Show less" : "View contributions"}

        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

    </BentoCard>
  );
}
