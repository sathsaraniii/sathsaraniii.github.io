import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";

import type { Certification } from "@/data/certifications";
import styles from "./CertificationCard.module.css";

// Check optional downloads at build time so a missing file never creates a dead link.
function availablePdf(path?: string) {
  return path && /^\/[\w/-]+\.pdf$/i.test(path) &&
    existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}

export default function CertificationCard({ item }: { item: Certification }) {
  const Logo = item.logo ?? Award;
  const url = item.credentialUrl;
  const credential = url && URL.canParse(url) && new URL(url).protocol === "https:" ? url : undefined;
  const pdf = availablePdf(item.certificatePdf);

  return (
    <article className={`${styles.card} flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-4 sm:gap-5 sm:p-5`}>
      <div aria-hidden="true" className="flex w-12 shrink-0 items-center justify-center text-accent sm:w-16 lg:w-20">
        {typeof Logo === "string" ? (
          <Image src={Logo} alt="" width={64} height={64} className="size-11 object-contain sm:size-14 lg:size-16" />
        ) : (
          <Logo color={item.logoColor} className="h-auto w-full" />
        )}
      </div>
      <div className="min-w-0 break-words">
        <h3 className="text-base font-semibold leading-snug text-accent sm:text-lg">{item.title}</h3>
        <p className="mt-1 text-sm font-medium text-foreground">{item.organization}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 empty:hidden">
          {item.period && <span className="text-sm text-muted">{item.period}</span>}
          {item.status === "Ongoing" ? (
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-accent">
              Ongoing
            </span>
          ) : (
            <>
              {credential && <CredentialLink href={credential} title={item.title} label="View credential" />}
              {pdf && <CredentialLink href={pdf} title={item.title} label="Preview certificate" />}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

function CredentialLink({ href, title, label }: { href: string; title: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} for ${title} (opens in a new tab)`}
      className="-my-2 inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {label}
      <ExternalLink size={15} aria-hidden="true" />
    </a>
  );
}
