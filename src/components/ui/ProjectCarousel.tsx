"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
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

const spring = { type: "spring", stiffness: 265, damping: 30, mass: 0.85 } as const;

type CoverflowCardProps = {
  project: Project;
  count: number;
  offset: number;
  travel: number;
  layout: CarouselLayout;
  cardWidth: string;
  reduced: boolean;
  navigate: (offset: number) => void;
  onViewDetails: (project: Project) => void;
};

function CoverflowCard({
  project, count, offset, travel, layout, cardWidth, reduced, navigate, onViewDetails,
}: CoverflowCardProps) {
  const present = useIsPresent();
  const absoluteOffset = Math.abs(offset);
  // In an even collection the two opposite ends can share one project.
  const isMirror = offset * 2 === -count;

  const isCenter = offset === 0;
  const isOuter = absoluteOffset === 2;
  const scale = isCenter ? 1 : isOuter ? 0.7 : layout === "mobile" ? 0.82 : 0.88;
  const rotation = isOuter ? 19 : 10;
  const brightness = isCenter ? 1 : isOuter ? 0.62 : 0.8;

  // Place each outside edge relative to the stage (cqw), subtracting
  // half the scaled card width (%). Reserve room for perspective.
  const edge = layout !== "desktop" ? 49 : isOuter ? 46 : 35;
  const direction = Math.sign(offset);
  const x = layout === "compact" ? 0 : `calc(${direction * edge}cqw - ${direction * scale * 50}%)`;

  return (
    <motion.div
      inert={!present}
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
        if (!isCenter) navigate(offset);
      }}
      initial={reduced ? false : {
        x: layout === "compact" ? travel * 42 : x,
        opacity: 0,
        scale: scale * 0.97,
        rotateY: layout === "desktop" ? -direction * rotation : 0,
      }}
      animate={{
        z: layout === "desktop" ? -absoluteOffset * 12 : 0,
        x,
        scale,
        opacity: isCenter ? 1 : isOuter ? 0.72 : layout === "desktop" ? 1 : 0.82,
        rotateY: layout === "desktop" ? -direction * rotation : 0,
        filter:
          layout === "desktop"
            ? `brightness(${brightness})`
            : "none",
      }}
      variants={{
        leaving: (step: number) => ({
          opacity: 0,
          ...(layout === "compact" ? { x: -step * 42 } : {}),
          transition: { duration: reduced ? 0 : 0.16, ease: "easeOut" },
        }),
      }}
      exit="leaving"
      transition={reduced ? { duration: 0 } : spring}
      style={{
        zIndex: present ? 10 - absoluteOffset : 0,
      }}
      className={`relative col-start-1 row-start-1 min-w-0 ${
        isCenter ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
      } ${cardWidth}`}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isCenter ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.2 }}
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl ring-1 ring-primary/30"
      />
      <ProjectCard
        project={project}
        onViewDetails={onViewDetails}
        detailsEnabled={isCenter}
      />
    </motion.div>
  );
}

export default function ProjectCarousel({
  projects,
  onViewDetails,
}: ProjectCarouselProps) {
  // Keep positions continuous so a visible instance keeps its key across wraparound.
  const [{ position, travel }, setPosition] = useState({ position: 0, travel: 1 });
  const [layout, setLayout] = useState<CarouselLayout>("desktop");
  const reduceMotion = useReducedMotion();
  const dragX = useMotionValue(0);
  const gesture = useRef<{
    id: number;
    x: number;
    y: number;
    time: number;
    dragging: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  useLayoutEffect(() => {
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
    if (projects.length < 2 || offset === 0) return;
    setPosition((current) => ({
      position: current.position + offset,
      travel: Math.sign(offset),
    }));
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (projects.length < 2 || event.button !== 0 || gesture.current) return;
    suppressClick.current = false;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      dragging: false,
    };
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || event.pointerId !== start.id) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.dragging) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        gesture.current = null;
        return;
      }

      // Capture only after horizontal intent so taps still reach buttons and links.
      if (event.nativeEvent.isTrusted) event.currentTarget.setPointerCapture(start.id);
      start.dragging = true;
      suppressClick.current = true;
      dragX.stop();
    }

    if (!reduceMotion) dragX.set(80 * Math.tanh(dx / 120));
  }

  function finishGesture(event: ReactPointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || event.pointerId !== start.id) return;
    gesture.current = null;
    if (!start.dragging) return;

    if (!reduceMotion) animate(dragX, 0, spring);
    const dx = event.clientX - start.x;
    const distance = Math.abs(dx);
    const speed = distance / Math.max(1, event.timeStamp - start.time);
    if (event.type === "pointerup" && (distance >= 48 || (distance >= 24 && speed > 0.55))) {
      navigate(-Math.sign(dx));
    }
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

  return (
    <motion.div
      initial={{ opacity: 0.8 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <motion.div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishGesture}
        onPointerCancel={finishGesture}
        onLostPointerCapture={(event) => {
          if (event.target === event.currentTarget) finishGesture(event);
        }}
        onPointerLeave={(event) => {
          if (!gesture.current?.dragging) finishGesture(event);
        }}
        onDragStartCapture={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        className="grid select-none touch-pan-y grid-cols-1 justify-items-center py-5 [container-type:inline-size] max-[480px]:min-h-[clamp(460px,calc(820px-90vw),530px)] max-[480px]:content-center"
        style={{ x: dragX, perspective: layout === "desktop" ? "2200px" : undefined }}
      >
        <AnimatePresence key={layout} initial={false} custom={travel}>
          {Array.from({ length: 2 * radius + 1 }, (_, slot) => {
            const offset = slot - radius;
            const instance = position + offset;
            const project = projects[circularIndex(instance, projects.length)];
            return (
              <CoverflowCard
                key={`${project.id}:${instance}`}
                project={project}
                count={projects.length}
                offset={offset}
                travel={travel}
                layout={layout}
                cardWidth={cardWidth}
                reduced={!!reduceMotion}
                navigate={navigate}
                onViewDetails={onViewDetails}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>

      <div className="mt-2 flex items-center justify-center gap-2 min-[360px]:gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          disabled={projects.length < 2}
          aria-label="Previous project"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors focus-visible:ring-2 focus-visible:ring-accent motion-safe:active:scale-95 hover:border-primary/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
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
              className={`cursor-pointer rounded-full transition-all duration-300 motion-reduce:transition-none motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors focus-visible:ring-2 focus-visible:ring-accent motion-safe:active:scale-95 hover:border-primary/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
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
    </motion.div>
  );
}
