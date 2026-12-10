
"use client";

import { useState, useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import EmailLink from "@/components/ui/EmailLink";

import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import SectionHeading from "@/components/ui/SectionHeading";
import BentoCard from "@/components/ui/BentoCard";
import Reveal from "@/components/ui/Reveal";

import { contact } from "@/data/contact";

function ContactHoverCard({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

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
      {children}
    </motion.div>
  );
}

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  }

  useEffect(() => {
    if (copyStatus === "idle") return;

    const timeout = window.setTimeout(() => {
      setCopyStatus("idle");
    }, 2500);

    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  const socialLinks = [
    {
      name: "GitHub",
      description: "Explore my code and projects.",
      href: contact.github,
      icon: FaGithub,
      color: "text-accent",
    },
    {
      name: "LinkedIn",
      description: "Connect with me professionally.",
      href: contact.linkedin,
      icon: FaLinkedin,
      color: "text-secondary",
    },
  ];

  return (
    <section
      id="contact"
      className="relative scroll-mt-6 overflow-hidden px-6 pt-24 pb-10 sm:scroll-mt-[-8px] sm:pt-32 sm:pb-12"
    >
      {/* Decorative background */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div> */}

      <div className="relative mx-auto max-w-6xl">

        <Reveal>
          <SectionHeading
            number="05"
            label="LET'S CONNECT"
            title="Let's build something together."
            description="I'm open to career opportunities, interesting projects, research collaborations, and conversations about technology."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {/* Main email card */}
          <Reveal delay={0.1}>
            <ContactHoverCard>
            <BentoCard className="flex h-full flex-col justify-center motion-reduce:transition-none">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                <Mail size={28} className="text-accent" />
              </div>

              <h3 className="text-2xl font-semibold">
                Get in touch.
              </h3>

              <p className="mt-3 leading-relaxed text-muted">
                Have an opportunity, a question, or an idea
                you would like to discuss? Feel free to reach
                out to me.
              </p>

              {/* Email address and copy button */}
              <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background p-4">

                <span className="min-w-0 select-all break-all text-sm">
                  {contact.email}
                </span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-xs text-accent transition-colors hover:bg-primary/20"
                >
                  {copyStatus === "success" ? (
                    <Check size={16} />
                  ) : (
                    <Copy size={16} />
                  )}

                  {copyStatus === "success" ? "Copied!" : "Copy"}
                </button>

              </div>

              {/* Copy feedback */}
              <p
                role="status"
                className="mt-2 min-h-5 text-xs text-muted"
              >
                {copyStatus === "success" &&
                  "Email address copied to clipboard."}

                {copyStatus === "error" &&
                  "Unable to copy. Please select and copy the email manually."}
              </p>

              {/* Email action */}
                <EmailLink
                className="relative mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-6 py-3 font-medium text-white transition-all hover:shadow-lg hover:shadow-primary/30"
                >
                    Send an email
                    <ArrowUpRight size={18} />
                </EmailLink>

            </BentoCard>
            </ContactHoverCard>
          </Reveal>

          {/* Social links and location */}
          <div className="grid gap-5">

            {socialLinks
              .filter((social) => social.href)
              .map((social, index) => {
                const Icon = social.icon;

                return (
                  <Reveal
                    key={social.name}
                    delay={0.1 + index * 0.1}
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      <ContactHoverCard>
                      <BentoCard className="h-full motion-reduce:transition-none">

                        <div className="flex items-center justify-between gap-4">

                          <div className="flex items-center gap-4">

                            <div className="rounded-xl border border-primary/20 bg-primary/10 p-3">
                              <Icon
                                size={26}
                                className={social.color}
                              />
                            </div>

                            <div>
                              <h3 className="text-lg font-semibold">
                                {social.name}
                              </h3>

                              <p className="mt-1 text-sm text-muted">
                                {social.description}
                              </p>
                            </div>

                          </div>

                          <ArrowUpRight
                            size={22}
                            className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                          />

                        </div>

                      </BentoCard>
                      </ContactHoverCard>
                    </a>
                  </Reveal>
                );
              })}

            {/* Location */}
            <Reveal delay={0.2}>
              <ContactHoverCard>
              <BentoCard className="h-full motion-reduce:transition-none">

                <div className="flex items-center gap-4">

                  <div className="rounded-xl border border-primary/20 bg-primary/10 p-3">
                    <MapPin
                      size={26}
                      className="text-accent"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      Based in
                    </h3>

                    <p className="mt-1 text-sm text-muted">
                      {contact.location}
                    </p>
                  </div>

                </div>

              </BentoCard>
              </ContactHoverCard>
            </Reveal>

          </div>

        </div>
      </div>
    </section>
  );
}
