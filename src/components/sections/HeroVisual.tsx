
import { Code2, BrainCircuit, Cpu, Braces } from "lucide-react";

export default function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-100"
    >
      {/* Background glow */}
      <div className="absolute inset-12 rounded-full bg-primary/20 blur-[80px]" />

      {/* Outer rings */}
      <div className="absolute inset-4 rounded-full border border-primary/15" />

      <div className="absolute inset-10 rounded-full border border-dashed border-accent/25" />

      {/* First orbit */}
      <div className="orbit absolute inset-16 rounded-full border border-primary/35">
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_20px_#c084fc]" />
      </div>

      {/* Second orbit */}
      <div className="orbit-reverse absolute inset-24 rounded-full border border-secondary/35">
        <div className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-secondary shadow-[0_0_20px_#60a5fa]" />
      </div>

      {/* Floating technology icons */}
      <div className="hero-float absolute left-2 top-16 rounded-2xl border border-white/10 bg-surface/80 p-4 text-accent backdrop-blur-xl">
        <BrainCircuit size={28} />
      </div>

      <div className="hero-float absolute right-2 top-28 rounded-2xl border border-white/10 bg-surface/80 p-4 text-secondary backdrop-blur-xl">
        <Cpu size={28} />
      </div>

      <div className="hero-float absolute bottom-6 left-16 rounded-2xl border border-white/10 bg-surface/80 p-4 text-accent backdrop-blur-xl">
        <Braces size={28} />
      </div>

      {/* Center icon */}
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl border border-primary/50 bg-surface shadow-[0_0_60px_#8b5cf640]">
        <Code2 size={48} className="text-accent" />
      </div>

    </div>
  );
}
