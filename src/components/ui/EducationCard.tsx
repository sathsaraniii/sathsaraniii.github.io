"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  MapPin,
  School,
} from "lucide-react";

import BentoCard from "@/components/ui/BentoCard";
import type { EducationItem } from "@/data/education";

type EducationCardProps = {
  education: EducationItem;
};

export default function EducationCard({
  education,
}: EducationCardProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const Icon =
    education.level === "university" ? GraduationCap : School;
  const logoSrc = logoFailed ? undefined : education.logo;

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
    <BentoCard className="education-card h-full motion-reduce:transition-none">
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
              alt={`${education.institution} logo`}
              width={64}
              height={64}
              className="h-full w-full object-contain"
              unoptimized
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <Icon
              aria-hidden="true"
              size={24}
              className="text-accent"
            />
          )}
        </div>

        <div className="contents sm:block sm:min-w-0 sm:flex-1">
          <h3 className="col-start-2 min-w-0 text-base font-semibold leading-snug text-accent sm:text-lg">
            {education.qualification}
          </h3>

          {education.website ? (
            <a
              href={education.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${education.institution} website`}
              className="col-start-2 mt-1 inline-flex min-w-0 max-w-full items-start gap-1.5 text-base font-medium text-foreground transition-colors hover:text-accent"
            >
              <span className="min-w-0 break-words">{education.institution}</span>
              <ArrowUpRight
                aria-hidden="true"
                size={16}
                className="mt-1 shrink-0"
              />
            </a>
          ) : (
            <p className="col-start-2 mt-1 min-w-0 text-base font-medium text-foreground">
              {education.institution}
            </p>
          )}

          {(education.specialization ||
            education.minor ||
            education.academicDetails?.length) && (
            <div className="col-span-2 mt-4 space-y-1 text-sm text-muted sm:mt-1">
              {education.specialization && (
                <p>Specializing in {education.specialization}</p>
              )}

              {education.minor && <p>Minor in {education.minor}</p>}

              {education.academicDetails?.map((detail) => (
                <p
                  key={detail}
                  className="text-justify leading-relaxed sm:text-left sm:leading-5"
                >
                  {detail}
                </p>
              ))}
            </div>
          )}

          <div className="col-span-2 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:col-span-1 sm:text-sm">
            {education.period && (
              <span className="inline-flex min-w-0 items-start gap-2 sm:items-center">
                <CalendarDays
                  aria-hidden="true"
                  size={15}
                  className="mt-0.5 shrink-0 sm:mt-0"
                />
                {education.period}
              </span>
            )}

            {education.location && (
              <span className="inline-flex min-w-0 items-start gap-2 sm:items-center">
                <MapPin
                  aria-hidden="true"
                  size={15}
                  className="mt-0.5 shrink-0 sm:mt-0"
                />
                {education.location}
              </span>
            )}
          </div>
        </div>

        {education.cgpa && (
          <div className="hidden shrink-0 text-right sm:block">
            <p className="whitespace-nowrap font-bold text-accent">
              <span className="text-4xl">
                {education.cgpa.split(" / ")[0]}
              </span>
              <span className="text-xl">
                {" / "}
                {education.cgpa.split(" / ")[1]}
              </span>
            </p>
            <p className="mt-1 text-sm font-medium text-foreground/80">
              CGPA
            </p>
          </div>
        )}
      </div>

      {education.cgpa && (
        <div className="mt-4 text-center sm:hidden">
          <p className="whitespace-nowrap font-bold text-accent">
            <span className="text-2xl">
              {education.cgpa.split(" / ")[0]}
            </span>
            <span className="text-lg">
              {" / "}
              {education.cgpa.split(" / ")[1]}
            </span>
          </p>
          <p className="mt-1 text-sm font-medium text-foreground/80">
            CGPA
          </p>
        </div>
      )}

      {education.description && (
        <p className="mt-4 text-justify text-sm leading-relaxed text-muted sm:mt-5 sm:text-left">
          {education.description}
        </p>
      )}

      {education.achievements && education.achievements.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4 sm:mt-5 sm:pt-5">
          {education.achievements.map((achievement) => (
            <span
              key={achievement}
              className="max-w-full whitespace-normal break-words rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs text-accent"
            >
              {achievement}
            </span>
          ))}
        </div>
      )}

    </BentoCard>
    </motion.div>
  );
}
