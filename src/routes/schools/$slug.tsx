import { createFileRoute, Link } from "@tanstack/react-router";
import { deadlinesFor, getInstitution } from "@/data/index";
import { getField } from "@/data/fields";
import { provinceName } from "@/data/provinces";
import { systemLabel } from "@/data/systems";
import { SchoolActions } from "@/components/school-actions";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow, OutLink, btnClass } from "@/components/ui";

export const Route = createFileRoute("/schools/$slug")({
  component: SchoolPage,
  head: ({ params }) => {
    const school = getInstitution(params.slug);
    return {
      meta: [
        { title: school ? `${school.name} admissions` : "School not found" },
        {
          name: "description",
          content: school ? school.summary : "This school is not on the desk.",
        },
      ],
    };
  },
});

function SchoolPage() {
  const { slug } = Route.useParams();
  const school = getInstitution(slug);
  if (!school) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-display text-4xl">We don’t have that school.</h1>
          <Link to="/universities" className={`mt-6 ${btnClass("primary")}`}>
            Back to the directory
          </Link>
        </div>
      </Shell>
    );
  }
  const deadlines = deadlinesFor(school);
  return (
    <Shell>
      <article className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>
          {provinceName[school.province]} · {school.language} · {school.category}
        </Eyebrow>
        <div className="mt-3 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl leading-tight md:text-5xl">{school.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{school.summary}</p>
            <div className="mt-5">
              <SchoolActions slug={school.slug} />
            </div>
            <section className="mt-8">
              <h2 className="font-display text-3xl">How admission works</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{school.admissions}</p>
              <p className="mt-3 leading-relaxed text-ink-soft">{school.systemNote}</p>
              <ul className="mt-4 grid gap-2">
                {school.whatTheyWeigh.map((item) => (
                  <li key={item} className="rounded-xl border border-line bg-card px-3 py-2 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="mt-8">
              <h2 className="font-display text-3xl">What to watch</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{school.competitiveNote}</p>
              {school.supplementary ? <p className="mt-3 leading-relaxed text-ink-soft">{school.supplementary}</p> : null}
              {school.campusNote ? <p className="mt-3 leading-relaxed text-ink-soft">{school.campusNote}</p> : null}
              {school.internationalNote ? <p className="mt-3 leading-relaxed text-ink-soft">{school.internationalNote}</p> : null}
            </section>
            <section className="mt-8">
              <h2 className="font-display text-3xl">Programs to start from</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {school.programs.map((program) => (
                  <li key={program} className="rounded-full border border-line bg-card px-3 py-2 text-sm">
                    {program}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-3 text-sm">
                {school.fieldSlugs.map((field) => {
                  const match = getField(field);
                  return (
                    <li key={field}>
                      <Link to="/programs/$slug" params={{ slug: field }} className="font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4">
                        {match?.name ?? field}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-line bg-card p-5">
              <p className="text-sm font-semibold uppercase tracking-widest text-muted">Apply</p>
              <p className="mt-2 font-display text-2xl">{systemLabel[school.system]}</p>
              <div className="mt-4 flex flex-col gap-2">
                <OutLink href={school.applyUrl}>Official application</OutLink>
                <a href={school.website} target="_blank" rel="noopener noreferrer" className={btnClass("ghost")}>
                  School site
                </a>
              </div>
              <dl className="mt-5 grid gap-3 text-sm">
                <div>
                  <dt className="font-semibold">City</dt>
                  <dd className="text-ink-soft">{school.city}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Size</dt>
                  <dd className="text-ink-soft capitalize">{school.size}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Governance</dt>
                  <dd className="text-ink-soft capitalize">{school.governance}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-4 rounded-2xl border border-line bg-card p-5">
              <h2 className="font-display text-2xl">Dates to plan with</h2>
              <ul className="mt-3 grid gap-3">
                {deadlines.map((deadline) => (
                  <li key={deadline.label}>
                    <p className="text-sm font-semibold text-maple-deep">{deadline.when}</p>
                    <p className="font-semibold">{deadline.label}</p>
                    <p className="text-sm text-ink-soft">{deadline.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line p-5">
            <h2 className="font-display text-2xl">Tuition</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{school.tuitionNote}</p>
          </div>
          <div className="rounded-2xl border border-line p-5">
            <h2 className="font-display text-2xl">Aid</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{school.aidNote}</p>
          </div>
        </section>
        <p className="mt-6 text-sm">
          <Link to="/provinces/$code" params={{ code: school.province }} className="font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4">
            {provinceName[school.province]} application system
          </Link>
        </p>
        <Disclaimer />
      </article>
    </Shell>
  );
}
