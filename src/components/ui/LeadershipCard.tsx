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

          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold leading-snug text-accent">
              {item.organization}
            </h3>

            <p className="mt-1 text-base font-medium text-foreground">
              {item.affiliation}
            </p>

            {hasMultiplePositions ? (
              <>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays aria-hidden="true" size={15} />
                    {item.period}
                  </span>
                </div>

                <div className="mt-5 space-y-4 border-t border-border pt-5">
                  {item.positions.map((position) => (
                    <div key={`${position.title}-${position.period}`}>
                      <h4 className="font-medium leading-snug text-foreground">
                        {position.title}
                      </h4>
                      {position.period && (
                        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
                          <span className="inline-flex items-center gap-2">
                            <CalendarDays aria-hidden="true" size={15} />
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
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.positions[0].title}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays aria-hidden="true" size={15} />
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
