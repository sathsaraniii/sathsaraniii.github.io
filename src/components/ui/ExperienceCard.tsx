"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import BentoCard from "@/components/ui/BentoCard";
import type { ExperienceItem } from "@/data/experience";

type ExperienceCardProps = {
  experience: ExperienceItem;
};

export default function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const contentId = useId();
  const logoSrc = logoFailed ? undefined : experience.logo;

  return (
    <motion.div
      whileHover={
        reduceMotion
          ? undefined
          : {
              scale: 1.02,
              y: -4,
              filter: "drop-shadow(0 8px 18px rgba(139, 92, 246, 0.16))",
            }
      }
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 30,
        mass: 0.7,
      }}
      className="h-full rounded-2xl motion-reduce:transition-none"
    >
      <BentoCard className="experience-card h-full w-full motion-reduce:transition-none">
        <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-3 sm:flex sm:gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden sm:h-16 sm:w-16 ${
              logoSrc
                ? ""
                : "rounded-xl border border-primary/20 bg-primary/10"
            }`}
          >
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt={`${experience.company} logo`}
                width={64}
                height={64}
                className="h-full w-full object-contain"
                unoptimized
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span
                aria-hidden="true"
                className="text-sm font-semibold text-accent"
              >
                {experience.logoFallback}
              </span>
            )}
          </div>

          <div className="contents sm:block sm:min-w-0 sm:flex-1">
            <h3 className="col-start-2 min-w-0 text-base font-semibold leading-snug text-accent sm:text-lg">
              {experience.role}
            </h3>

            <p className="col-start-2 mt-1 min-w-0 text-base font-medium text-foreground">
              {experience.company}
            </p>

            <div className="col-span-2 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:col-span-1 sm:text-sm">
              <span className="inline-flex min-w-0 items-start gap-2 sm:items-center">
                <CalendarDays
                  aria-hidden="true"
                  size={15}
                  className="mt-0.5 shrink-0 sm:mt-0"
                />
                {experience.period}
              </span>
            </div>

            <p className="col-span-2 mt-4 text-justify leading-relaxed text-muted sm:col-span-1 sm:text-left">
              {experience.description}
            </p>
          </div>
        </div>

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
                className="mt-4 overflow-hidden sm:mt-5"
              >
                  <div>
                  <h4 className="mb-3 font-medium sm:mb-4">Key contributions</h4>

                  <ul className="space-y-2 sm:space-y-3">
                    {experience.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="min-w-0 flex-1 text-justify sm:flex-initial sm:text-left">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {experience.skills && experience.skills.length > 0 && (
          <div className="mt-4 border-t border-border pt-4 sm:mt-5">
            <div className="flex flex-wrap gap-2">
              {experience.skills.map((skill) => (
                <span
                  key={skill}
                  className="max-w-full whitespace-normal break-words rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsExpanded((previous) => !previous)}
          aria-expanded={isExpanded}
          aria-controls={contentId}
          className="relative mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mt-5"
        >
          {isExpanded ? "Hide contributions" : "View contributions"}

          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>
      </BentoCard>
    </motion.div>
  );
}
