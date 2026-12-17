"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/data/projects";

type ProjectCarouselProps = {
  projects: Project[];
  onViewDetails: (project: Project) => void;
};

type CarouselLayout = "compact" | "mobile" | "tablet" | "desktop";

function circularIndex(position: number, length: number) {
  return ((position % length) + length) % length;
}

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
  // Keep positions continuous so a visible instance keeps its key across wraparound.
  const [position, setPosition] = useState(0);
  const [layout, setLayout] = useState<CarouselLayout>("desktop");
  const reduceMotion = useReducedMotion();
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const isDragging = useRef(false);
  const suppressClickUntil = useRef(0);

  useEffect(() => {
    const compactQuery = window.matchMedia("(max-width: 479px)");
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const tabletQuery = window.matchMedia("(max-width: 1023px)");

    function updateLayout() {
      if (compactQuery.matches) setLayout("compact");
      else if (mobileQuery.matches) setLayout("mobile");
      else if (tabletQuery.matches) setLayout("tablet");
      else setLayout("desktop");
    }

    updateLayout();
    compactQuery.addEventListener("change", updateLayout);
    mobileQuery.addEventListener("change", updateLayout);
    tabletQuery.addEventListener("change", updateLayout);

    return () => {
      compactQuery.removeEventListener("change", updateLayout);
      mobileQuery.removeEventListener("change", updateLayout);
      tabletQuery.removeEventListener("change", updateLayout);
    };
  }, []);

  function navigate(offset: number) {
    if (projects.length < 2) return;

    setPosition((current) => current + offset);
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
        No projects match this filter yet.
      </div>
    );
  }

  const activeIndex = circularIndex(position, projects.length);
  const layoutRadius = layout === "desktop" ? 2 : layout === "compact" ? 0 : 1;
  const radius = Math.min(layoutRadius, Math.floor(projects.length / 2));
  const cardWidth = {
    compact: "w-full",
    mobile: "w-[72%]",
    tablet: "w-[60%] max-w-[480px]",
    desktop: "w-[40%] max-w-[520px]",
  }[layout];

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
        className="grid touch-pan-y grid-cols-1 justify-items-center py-5 [container-type:inline-size] max-[480px]:min-h-[clamp(460px,calc(820px-90vw),530px)] max-[480px]:content-center"
        style={layout === "desktop" ? { perspective: "2200px" } : undefined}
      >
        {Array.from({ length: 2 * radius + 1 }, (_, slot) => {
          const offset = slot - radius;
          const instance = position + offset;
          const project = projects[circularIndex(instance, projects.length)];
          const absoluteOffset = Math.abs(offset);
          // In an even collection the two opposite ends can share one project.
          const isMirror = offset * 2 === -projects.length;

          const isCenter = offset === 0;
          const isOuter = absoluteOffset === 2;
          const scale = isCenter ? 1 : isOuter ? 0.7 : layout === "mobile" ? 0.82 : 0.88;
          const rotation = isOuter ? 19 : 10;
          const brightness = isCenter ? 1 : isOuter ? 0.62 : 0.8;

          // Place each outside edge relative to the stage (cqw), subtracting
          // half the scaled card width (%). Reserve room for perspective.
          const edge = layout !== "desktop" ? 49 : isOuter ? 46 : 35;
          const direction = Math.sign(offset);
          const x = `calc(${direction * edge}cqw - ${direction * scale * 50}%)`;

          return (
            <motion.div
              key={instance}
              aria-hidden={isMirror || undefined}
              role={isMirror ? undefined : isCenter ? "group" : "button"}
              aria-label={
                isMirror ? undefined : isCenter
                  ? `${project.title}, active project`
                  : `Bring ${project.title} into focus`
              }
              aria-current={isCenter ? "true" : undefined}
              tabIndex={isMirror ? undefined : isCenter ? 0 : -1}
              onClick={() => {
                if (Date.now() < suppressClickUntil.current) return;
                if (!isCenter) navigate(offset);
              }}
              animate={{
                x,
                scale,
                opacity: isCenter ? 1 : isOuter ? 0.72 : layout === "desktop" ? 1 : 0.82,
                rotateY: layout === "desktop" ? -direction * rotation : 0,
                filter:
                  layout === "desktop"
                    ? `brightness(${brightness})`
                    : "none",
              }}
              transition={spring}
              initial={false}
              style={{
                zIndex: 10 - absoluteOffset,
              }}
              className={`relative col-start-1 row-start-1 min-w-0 cursor-${
                isCenter ? "default" : "pointer"
              } ${cardWidth}`}
            >
              <ProjectCard
                project={project}
                onViewDetails={onViewDetails}
                detailsEnabled={isCenter}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-2 flex items-center justify-center gap-2 min-[360px]:gap-4">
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
          className="flex items-center gap-1.5 min-[360px]:gap-2"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-label={`Show ${project.title}`}
              aria-selected={index === activeIndex}
              onClick={() => navigate(circularOffset(index, activeIndex, projects.length))}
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
