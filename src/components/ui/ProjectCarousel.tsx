"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/data/projects";

type ProjectCarouselProps = {
  projects: Project[];
  onViewDetails: (project: Project) => void;
};

type CarouselLayout = "mobile" | "tablet" | "desktop";

function circularOffset(index: number, activeIndex: number, length: number) {
  if (length <= 1) return 0;

  let offset = index - activeIndex;
  const half = length / 2;

  if (offset > half) offset -= length;
  if (offset < -half) offset += length;

  return offset;
}

export default function ProjectCarousel({
  projects,
  onViewDetails,
}: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [layout, setLayout] = useState<CarouselLayout>("desktop");
  const reduceMotion = useReducedMotion();
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const isDragging = useRef(false);
  const suppressClickUntil = useRef(0);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const tabletQuery = window.matchMedia("(max-width: 1023px)");

    function updateLayout() {
      if (mobileQuery.matches) setLayout("mobile");
      else if (tabletQuery.matches) setLayout("tablet");
      else setLayout("desktop");
    }

    updateLayout();
    mobileQuery.addEventListener("change", updateLayout);
    tabletQuery.addEventListener("change", updateLayout);

    return () => {
      mobileQuery.removeEventListener("change", updateLayout);
      tabletQuery.removeEventListener("change", updateLayout);
    };
  }, []);

  function navigate(direction: -1 | 1) {
    if (projects.length < 2) return;

    setActiveIndex((current) =>
      (current + direction + projects.length) % projects.length
    );
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragStart.current = { x: event.clientX, y: event.clientY };
    isDragging.current = false;
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return;

    const deltaX = event.clientX - dragStart.current.x;
    const deltaY = event.clientY - dragStart.current.y;

    if (Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
      isDragging.current = true;
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragStart.current) return;

    const deltaX = event.clientX - dragStart.current.x;
    const deltaY = event.clientY - dragStart.current.y;

    if (
      isDragging.current &&
      Math.abs(deltaX) > 48 &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      suppressClickUntil.current = Date.now() + 250;
      navigate(deltaX < 0 ? 1 : -1);
    }

    dragStart.current = null;
    isDragging.current = false;
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigate(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      navigate(1);
    }
  }

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
        No projects match this category yet.
      </div>
    );
  }

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 280, damping: 32, mass: 0.8 };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStart.current = null;
        isDragging.current = false;
      }}
      className="relative outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div
        className={`relative mx-auto touch-pan-y overflow-hidden ${
          layout === "mobile"
            ? "h-[510px] w-full"
            : layout === "tablet"
              ? "h-[540px] max-w-4xl"
              : "h-[560px] max-w-6xl"
        }`}
        style={layout === "desktop" ? { perspective: "1400px" } : undefined}
      >
        <AnimatePresence initial={false}>
          {projects.map((project, index) => {
            const offset = circularOffset(
              index,
              activeIndex,
              projects.length
            );
            const absoluteOffset = Math.abs(offset);

            if (
              (layout === "mobile" || layout === "tablet") &&
              absoluteOffset > 1
            ) {
              return null;
            }

            if (layout === "desktop" && absoluteOffset > 2) {
              return null;
            }

            const isCenter = offset === 0;
            const xFactor =
              layout === "mobile"
                ? 82
                : layout === "tablet"
                  ? 72
                  : 78;
            const scale =
              absoluteOffset === 0
                ? 1
                : absoluteOffset === 1
                  ? layout === "mobile"
                    ? 0.82
                    : 0.84
                  : 0.64;
            const opacity =
              absoluteOffset === 0
                ? 1
                : absoluteOffset === 1
                  ? 0.82
                  : 0.5;
            const rotation =
              layout !== "desktop"
                ? 0
                : absoluteOffset === 0
                  ? 0
                  : absoluteOffset === 1
                    ? 14
                    : 26;
            const brightness =
              absoluteOffset === 0
                ? 1
                : absoluteOffset === 1
                  ? 0.88
                  : 0.62;

            return (
              <motion.div
                key={project.id}
                role={isCenter ? "group" : "button"}
                aria-label={
                  isCenter
                    ? `${project.title}, active project`
                    : `Bring ${project.title} into focus`
                }
                aria-current={isCenter ? "true" : undefined}
                tabIndex={isCenter ? 0 : -1}
                onClick={() => {
                  if (Date.now() < suppressClickUntil.current) return;
                  if (!isCenter) setActiveIndex(index);
                }}
                animate={{
                  x: `calc(-50% + ${offset * xFactor}%)`,
                  y: "-50%",
                  scale,
                  opacity,
                  rotateY: offset === 0 ? 0 : offset > 0 ? -rotation : rotation,
                  filter:
                    layout === "desktop"
                      ? `brightness(${brightness})`
                      : "none",
                }}
                transition={spring}
                initial={false}
                style={{
                  left: "50%",
                  zIndex: 10 - absoluteOffset,
                  transformOrigin:
                    offset < 0 ? "right center" : "left center",
                }}
                className={`absolute top-1/2 cursor-${
                  isCenter ? "default" : "pointer"
                } ${
                  layout === "mobile"
                    ? "w-[82%]"
                    : layout === "tablet"
                      ? "w-[58%]"
                      : "w-[43%] max-w-[520px]"
                }`}
              >
                <div className="h-[510px] sm:h-[540px] lg:h-[560px]">
                  <ProjectCard
                    project={project}
                    onViewDetails={onViewDetails}
                    detailsEnabled={isCenter}
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          disabled={projects.length < 2}
          aria-label="Previous project"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-primary/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft size={19} />
        </button>

        <div
          role="tablist"
          aria-label="Choose project"
          className="flex items-center gap-2"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-label={`Show ${project.title}`}
              aria-selected={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                index === activeIndex
                  ? "h-2 w-8 bg-primary"
                  : "h-2 w-2 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate(1)}
          disabled={projects.length < 2}
          aria-label="Next project"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-primary/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowRight size={19} />
        </button>
      </div>

      {projects.length > 0 && (
        <p
          aria-live="polite"
          className="mt-4 text-center font-mono text-xs tracking-widest text-muted"
        >
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      )}
    </div>
  );
}
