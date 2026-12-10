"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Extracurriculars", href: "#leadership" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5">

        <nav
            aria-label="Main navigation"
            className="site-navbar-glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-surface/70 px-6 py-4 shadow-lg backdrop-blur-xl"
        >

            {/* Personal logo */}
            <a
                href="#home"
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold tracking-tight text-accent"
                >
                My Portfolio.
            </a>

            {/* Desktop navigation links */}
            <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
                <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted transition-colors duration-300 hover:text-accent"
                >
                {link.label}
                </a>
            ))}
            </div>

            {/* Desktop contact button */}
                <a
                    href="#contact"
                    className="hidden rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 md:inline-flex"
                >
                    Let&apos;s talk
                </a>
            {/* Mobile menu toggle */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    className="rounded-lg p-2 text-foreground transition-colors hover:bg-white/10 md:hidden"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

            {/* Mobile navigation */}
                <div
                id="mobile-navigation"
                hidden={!isOpen}
                className="mt-4 border-t border-white/10 pt-4 md:hidden"
                >
                <div className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-accent"
                    >
                        {link.label}
                    </a>
                    ))}

                    <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="mt-2 rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-5 py-3 text-center text-sm font-medium text-white"
                    >
                    Let&apos;s talk
                    </a>
                </div>
                </div>

            {/* Contact button */}
            {/* <a
            href="#contact"
            className="rounded-xl bg-linear-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
            >
            Let's talk
            </a> */}

        </nav>

        </header>
    );
}
