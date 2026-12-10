"use client";

import { motion, MotionConfig, useReducedMotion } from "motion/react";

import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import HeroVisual from "@/components/sections/HeroVisual";

import EmailLink from "@/components/ui/EmailLink";
import { contact } from "@/data/contact";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* Left column: Hero content */}
        <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
            duration: 0.7,
            ease: "easeOut",
        }}
        className="hero-entrance"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent" />

            <p className="font-mono text-sm tracking-widest text-accent">
              HELLO, WORLD
            </p>
          </div>

          <motion.h1
            initial="rest"
            whileHover={reduceMotion ? undefined : "hover"}
            variants={{ rest: {}, hover: {} }}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
          >
            I&apos;m Sathsarani
            <motion.span
              variants={{
                rest: { filter: "brightness(1)" },
                hover: {
                  filter:
                    "brightness(1.1) drop-shadow(0 0 16px rgba(139, 92, 246, 0.22)) drop-shadow(0 0 24px rgba(96, 165, 250, 0.12))",
                },
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: "easeOut",
              }}
              className="block bg-linear-to-r from-accent to-secondary bg-clip-text text-transparent"
            >
              Amarasinghe.
            </motion.span>
          </motion.h1>

          <h2 className="mt-6 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
            Passionate about AI. Driven by Engineering.
          </h2>

          <div className="mt-5 max-w-xl space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I&apos;m a final-year Computer Science and Engineering
              undergraduate at the University of Moratuwa, specializing in
              Data Science and Engineering. My interests lie at the intersection of Agentic AI, Machine
              Learning and Software Engineering. 
            </p>
          </div>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30"
            >
              Explore My Work
            </a>

            <a
              href={contact.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-white/10"
            >
              Download CV
              <Download aria-hidden="true" size={18} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center gap-6">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <FaGithub size={22} />
            </a>

            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted transition-colors hover:text-accent"
              >
                <FaLinkedin size={22} />
              </a>
            )}

            <EmailLink className="text-muted transition-colors hover:text-accent">
              <Mail size={22} />
            </EmailLink>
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
        className="hero-entrance flex items-center justify-center"
        >
            <HeroVisual />
        </motion.div>

      </div>
    </section>
     </MotionConfig>
  );
}
