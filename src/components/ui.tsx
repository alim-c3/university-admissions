import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maple";

export function btnClass(kind: "primary" | "ghost" | "ink" = "primary") {
  if (kind === "ghost") return `${base} border border-line bg-card text-ink hover:border-ink`;
  if (kind === "ink") return `${base} bg-ink text-paper hover:bg-ink-raised`;
  return `${base} bg-maple-deep text-paper hover:bg-ink`;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-widest text-maple-deep">{children}</p>
  );
}

export function Disclaimer() {
  return (
    <p className="mt-10 border-t border-line pt-4 text-sm leading-relaxed text-muted">
      Independent desk for universityadmissions.ca. Not affiliated with OUAC, a province, or any
      school. Dates are planning notes for the Fall 2027 cycle and change. Only the institution can
      admit you. We do not publish acceptance rates.
    </p>
  );
}

export function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={btnClass("primary")}>
      {children}
    </a>
  );
}

