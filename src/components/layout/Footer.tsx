
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { contact } from "@/data/contact";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          {/* Personal branding */}
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight text-accent"
            >
              SA.
            </a>

            <p className="mt-2 text-sm text-muted">
              Designed & built by {contact.name}.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">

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

            <a
              href={`mailto:${contact.email}`}
              aria-label="Send me an email"
              className="text-muted transition-colors hover:text-accent"
            >
              <Mail size={22} />
            </a>

            {/* Back to top */}
            <a
              href="#home"
              aria-label="Back to top"
              className="rounded-xl border border-border bg-surface p-3 text-accent transition-all hover:-translate-y-1 hover:border-primary"
            >
              <ArrowUp size={20} />
            </a>

          </div>

        </div>

        {/* Footer bottom */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">

          <p>
            © {currentYear} {contact.name}. All rights reserved.
          </p>

          <p>
            Built with Next.js & Tailwind CSS.
          </p>

        </div>

      </div>
    </footer>
  );
}
