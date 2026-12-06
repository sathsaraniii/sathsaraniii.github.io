
"use client";

import type { ReactNode } from "react";

import { contact } from "@/data/contact";
import { openEmail } from "@/utils/email";

type EmailLinkProps = {
  children: ReactNode;
  className?: string;
};

export default function EmailLink({
  children,
  className = "",
}: EmailLinkProps) {
  return (
    <a
      href={`mailto:${contact.email}`}
      onClick={(event) => {
        event.preventDefault();
        openEmail(contact.email);
      }}
      aria-label="Send me an email"
      className={className}
    >
      {children}
    </a>
  );
}
