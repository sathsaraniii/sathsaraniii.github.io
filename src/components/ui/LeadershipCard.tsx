"use client";

import Image from "next/image";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import BentoCard from "@/components/ui/BentoCard";
import type { LeadershipItem } from "@/data/leadership";

type LeadershipCardProps = {
  item: LeadershipItem;
};

export default function LeadershipCard({
  item,
}: LeadershipCardProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const reduceMotion = useReducedMotion();
  const logoSrc = logoFailed ? undefined : item.logo;
  const hasMultiplePositions = item.positions.length > 1;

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
      <BentoCard className="leadership-card h-full motion-reduce:transition-none">
        <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-3 sm:flex sm:gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 translate-y-2 items-center justify-center overflow-hidden sm:h-16 sm:w-16 sm:translate-y-0 ${
              logoSrc
                ? ""
                : "rounded-xl border border-primary/20 bg-primary/10"
            }`}
          >
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt={`${item.organization} logo`}
                width={64}
                height={64}
                className="h-full w-full object-contain"
                unoptimized
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span
                aria-hidden="true"
                className="px-1 text-center text-xs font-semibold text-accent"
              >
                {item.logoFallback ?? item.organization.slice(0, 2)}
              </span>
            )}
          </div>

          <div className="contents sm:block sm:min-w-0 sm:flex-1">
            <div className="col-start-2 min-w-0">
              <h3 className="min-w-0 text-base font-semibold leading-snug text-accent sm:text-lg">
                {item.organization}
              </h3>

              <p className="mt-1 min-w-0 text-base font-medium text-foreground">
                {item.affiliation}
              </p>
            </div>

            {hasMultiplePositions ? (
              <>
                <div className="col-span-2 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:col-span-1 sm:text-sm">
                  <span className="inline-flex min-w-0 items-start gap-2 sm:items-center">
                    <CalendarDays
                      aria-hidden="true"
                      size={15}
                      className="mt-0.5 shrink-0 sm:mt-0"
                    />
                    {item.period}
                  </span>
                </div>

                <div className="col-span-2 mt-4 space-y-3 border-t border-border pt-4 sm:mt-5 sm:space-y-4 sm:pt-5">
                  {item.positions.map((position) => (
                    <div key={`${position.title}-${position.period}`}>
                      <h4 className="font-medium leading-snug text-foreground">
                        {position.title}
                      </h4>
                      {position.period && (
                        <div className="mt-1 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:mt-2 sm:text-sm">
                          <span className="inline-flex min-w-0 items-start gap-2 sm:items-center">
                            <CalendarDays
                              aria-hidden="true"
                              size={15}
                              className="mt-0.5 shrink-0 sm:mt-0"
                            />
                            {position.period}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                {item.positions[0] && (
                  <p className="col-span-2 mt-3 text-sm leading-relaxed text-muted sm:col-span-1">
                    {item.positions[0].title}
                  </p>
                )}

                <div className="col-span-2 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:col-span-1 sm:text-sm">
                  <span className="inline-flex min-w-0 items-start gap-2 sm:items-center">
                    <CalendarDays
                      aria-hidden="true"
                      size={15}
                      className="mt-0.5 shrink-0 sm:mt-0"
                    />
                    {item.period}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </BentoCard>
    </motion.div>
  );
}
