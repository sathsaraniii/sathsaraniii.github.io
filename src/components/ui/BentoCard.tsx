
"use client";

import type { ReactNode, PointerEvent } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
};

export default function BentoCard({
  children,
  className = "",
}: BentoCardProps) {
  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`bento-spotlight group relative overflow-hidden
        rounded-2xl border border-border bg-surface p-6
        transition-all duration-300
        hover:border-primary/50
        hover:shadow-lg hover:shadow-primary/10
        ${className}`}
    >
      {children}
    </div>
  );
}
