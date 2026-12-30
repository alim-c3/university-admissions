import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/international")({ component: InternationalPage });

function InternationalPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>From outside Canada</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Admission is not a study permit.</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          The university can admit you. Immigration, Refugees and Citizenship Canada decides the permit. A consultant who claims to sell both in one fee is a reason to slow down.
        </p>
        <section className="mt-8">
          <h2 className="font-display text-3xl">The academic file</h2>
          <ul className="mt-3 grid gap-3 text-ink-soft">
            <li>Apply in the international category the form names. Out-of-province Canadian is a different category.</li>
            <li>Order transcripts and translations early. Some campuses assess credentials themselves. Do not pay WES until the page tells you to.</li>
            <li>Check the language-test waiver before you book IELTS or TOEFL. French-language universities want French, not a higher English score.</li>
            <li>Read the deposit as a contract. Many international deposits are large and only partly refundable.</li>
          </ul>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-3xl">The permit file</h2>
          <p className="mt-3 leading-relaxed text-ink-soft">
            You will need a letter of acceptance from a designated learning institution, proof of funds, and whatever provincial attestation the current IRCC instructions require. Those instructions have changed more than once. Use the IRCC page, not a screenshot.
          </p>
          <p className="mt-3 leading-relaxed text-ink-soft">
            Private universities on this desk are labelled private. Designation for a permit, and whether a program makes you eligible for a post-graduation work permit, has to be checked on the IRCC list for that program. A degree and a PGWP are not the same promise.
          </p>
          <p className="mt-3">
            <a className="font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4" href="https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html" target="_blank" rel="noopener noreferrer">
              IRCC: study in Canada
            </a>
          </p>
        </section>
        <p className="mt-6 text-sm">
          <Link to="/guides/$slug" params={{ slug: "international-applicants" }} className="font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4">
            Longer note on international files
          </Link>
        </p>
        <Disclaimer />
      </article>
    </Shell>
  );
}
