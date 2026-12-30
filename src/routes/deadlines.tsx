import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { defaultDeadlines } from "@/data/systems";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/deadlines")({ component: DeadlinesPage });

function DeadlinesPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Fall 2027</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Dates worth putting on a wall.</h1>
        <p className="mt-4 text-lg text-ink-soft">
          These are the usual public dates, written so you can plan. A program page can overrule them. If it does, the program page wins.
        </p>
        <ol className="mt-8 grid gap-4">
          <Item when="Now through 15 January" title="Ontario universities" body="OUAC equal consideration for fall. Finish supplements in the same week.">
            <Link to="/guides/$slug" params={{ slug: "ouac-101-105" }} className={linkClass}>
              OUAC guide
            </Link>
          </Item>
          <Item when="Around 15 January" title="UBC winter session" body="The personal profile is due with the application for most programs.">
            <Link to="/schools/$slug" params={{ slug: "university-of-british-columbia" }} className={linkClass}>
              UBC page
            </Link>
          </Item>
          <Item when="Around 15 January" title="Many Quebec universities" body="McGill and others cluster here. CEGEP rounds follow SRAM, not this date.">
            <Link to="/guides/$slug" params={{ slug: "quebec-cegep" }} className={linkClass}>
              Quebec guide
            </Link>
          </Item>
          <Item when="1 February" title="Ontario colleges" body="ontariocolleges.ca equal consideration for competitive programs.">
            <Link to="/colleges" className={linkClass}>
              College directory
            </Link>
          </Item>
          <Item when="Earlier than the general date" title="Quota programs" body="Nursing, aviation, design portfolios, and auditions often close first.">
            <Link to="/programs/$slug" params={{ slug: "nursing" }} className={linkClass}>
              Nursing
            </Link>
          </Item>
          <Item when="Often 1 March" title="Alberta general fall" body="ApplyAlberta institutions still set earlier dates for competitive faculties.">
            <Link to="/provinces/$code" params={{ code: "AB" }} className={linkClass}>
              Alberta
            </Link>
          </Item>
          <Item when="Before you accept" title="Deposits and residence" body="Three clocks. Read each date on the offer, not in a group chat.">
            <Link to="/guides/$slug" params={{ slug: "offers-deposits-residence" }} className={linkClass}>
              Offers guide
            </Link>
          </Item>
        </ol>
        <section className="mt-10">
          <h2 className="font-display text-3xl">How each portal behaves after the date</h2>
          <ul className="mt-4 grid gap-3">
            {Object.entries(defaultDeadlines).map(([system, deadlines]) => (
              <li key={system} className="rounded-xl border border-line p-4">
                <p className="font-semibold">{system}</p>
                <p className="mt-1 text-sm text-ink-soft">{deadlines[0]?.detail}</p>
              </li>
            ))}
          </ul>
        </section>
        <Disclaimer />
      </div>
    </Shell>
  );
}

const linkClass = "mt-3 inline-flex font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4";

function Item({
  when,
  title,
  body,
  children,
}: {
  when: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <li className="rounded-2xl border border-line bg-card p-5">
      <p className="text-sm font-semibold text-maple-deep">{when}</p>
      <h2 className="mt-1 font-display text-2xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
      {children}
    </li>
  );
}
