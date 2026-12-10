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
    <BentoCard className="h-full motion-reduce:transition-none">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden sm:h-16 sm:w-16 ${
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

        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold leading-snug text-accent">
            {education.qualification}
          </h3>

          {education.website ? (
            <a
              href={education.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${education.institution} website`}
              className="mt-1 inline-flex items-start gap-1.5 text-base font-medium text-foreground transition-colors hover:text-accent"
            >
              <span>{education.institution}</span>
              <ArrowUpRight
                aria-hidden="true"
                size={16}
                className="mt-1 shrink-0"
              />
            </a>
          ) : (
            <p className="mt-1 text-base font-medium text-foreground">
              {education.institution}
            </p>
          )}

          {education.specialization && (
            <p className="mt-1 text-sm text-muted">
              Specializing in {education.specialization}
            </p>
          )}

          {education.minor && (
            <p className="mt-1 text-sm text-muted">
              Minor in {education.minor}
            </p>
          )}

          {education.academicDetails?.map((detail) => (
            <p key={detail} className="mt-1 text-sm text-muted">
              {detail}
            </p>
          ))}

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
            {education.period && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" size={15} />
                {education.period}
              </span>
            )}

            {education.location && (
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" size={15} />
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
        <div className="mt-5 text-right sm:hidden">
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
        <p className="mt-5 text-sm leading-relaxed text-muted">
          {education.description}
        </p>
      )}

      {education.achievements && education.achievements.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
          {education.achievements.map((achievement) => (
            <span
              key={achievement}
              className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs text-accent"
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
