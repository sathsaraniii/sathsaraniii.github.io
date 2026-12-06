"use client";

import { motion, MotionConfig } from "motion/react";

import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import HeroVisual from "@/components/sections/HeroVisual";

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32"
    >
        {/* Decorative background */}
            <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            >
            {/* Purple glow */}
            <div className="absolute -right-20 top-20 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />

            {/* Blue glow */}
            <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-secondary/15 blur-[120px]" />

            {/* Grid pattern */}
            <div className="hero-grid absolute inset-0" />
            </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* Left column: Hero content */}
        <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
            duration: 0.7,
            ease: "easeOut",
        }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent" />

            <p className="font-mono text-sm tracking-widest text-accent">
              HELLO, WORLD
            </p>
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            I&apos;m Sathsarani
            <span className="block bg-linear-to-r from-accent to-secondary bg-clip-text text-transparent">
              Amarasinghe.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-foreground sm:text-2xl">
            Software Engineering × Agentic AI
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Computer Science and Engineering undergraduate
            at the University of Moratuwa, passionate about
            building meaningful software and exploring
            intelligent systems.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30"
            >
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium transition-all duration-300 hover:border-accent hover:bg-white/10"
            >
              Contact me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center gap-5">
            <a
              href="https://github.com/sathsaraniii"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <FaGithub size={22} />
            </a>

            {/* <a
              href="mailto:sathsarani.22@cse.mrt.ac.lk"
              aria-label="Send me an email"
              className="text-muted transition-colors hover:text-accent"
            >
              <Mail size={22} />
            </a> */}

            <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sathsarani.22@cse.mrt.ac.lk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send me an email"
            className="text-muted transition-colors hover:text-accent"
            >
                <Mail size={22} />
            </a>
          </div>

        </motion.div>

        {/* Right column: Creative visual */}
        <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
            duration: 0.8,
            delay: 0.2,
            ease: "easeOut",
        }}
        className="flex items-center justify-center"
        >
            <HeroVisual />
        </motion.div>

      </div>
    </section>
     </MotionConfig>
  );
}
