
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { contact } from "@/data/contact";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 pb-8 pt-4">
      <div className="mx-auto max-w-6xl">

        {/* Social links */}
        <div className="mb-6 flex items-center justify-center gap-6">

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

          <a
            href="#home"
            aria-label="Back to top"
            className="text-muted transition-all hover:-translate-y-1 hover:text-accent"
          >
            <ArrowUp size={22} />
          </a>

        </div>

        {/* Copyright and technology information */}
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">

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
