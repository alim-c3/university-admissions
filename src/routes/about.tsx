import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>universityadmissions.ca</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">What this desk is</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          University Admissions is an independent guide to Canadian universities and colleges. It exists so a student can see which portal to use, what kind of file a program actually reads, and where the official link is.
        </p>
        <section className="mt-8">
          <h2 className="font-display text-3xl">What we will not do</h2>
          <ul className="mt-3 grid gap-2 text-ink-soft">
            <li>We do not rank schools.</li>
            <li>We do not print acceptance rates. Most Canadian programs do not publish a rate that survives contact with the faculty.</li>
            <li>We do not predict your offer.</li>
            <li>We do not sit in the middle of the application fee.</li>
            <li>We are not OUAC, a province, or a university.</li>
          </ul>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-3xl">How the notes are written</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Systems, languages, and the shape of admission (faculty versus program, portfolio versus grades, CEGEP versus high school) come from how those institutions publicly describe themselves. Dollar amounts and cutoffs move every cycle, so they stay on the official fee and admissions pages. Where a date is the usual public date, we say “usually.”
          </p>
          <p className="mt-3 leading-relaxed text-ink-soft">
            The beta covers the public universities and a first set of colleges, CEGEPs, and polytechnics, plus a clearly labelled set of private universities. More campuses will be added. A missing campus is a gap, not a judgement.
          </p>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-3xl">If we are wrong</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            The school’s page wins. If a program closes, a portal changes, or a private university’s aid status shifts, trust the official site you are about to pay. This desk is a map, not the decision.
          </p>
        </section>
        <Disclaimer />
      </article>
    </Shell>
  );
}
