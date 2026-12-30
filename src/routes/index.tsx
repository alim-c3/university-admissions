import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { institutions } from "@/data/index";
import { provinces } from "@/data/provinces";
import { Disclaimer, Eyebrow, btnClass } from "@/components/ui";
import { Shell } from "@/components/shell";
import { SchoolCard } from "@/components/directory";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const navigate = useNavigate();
  const featured = institutions.filter((school) => school.featured);
  const counts = {
    universities: institutions.filter((school) => school.sector === "university").length,
    colleges: institutions.filter((school) => school.sector === "college").length,
  };

  return (
    <Shell>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-12 md:py-16">
          <div className="md:col-span-7">
            <Eyebrow>Fall 2027 · Independent desk</Eyebrow>
            <h1 className="mt-3 font-display text-4xl leading-tight text-ink md:text-6xl">
              Ontario’s equal-consideration date is 15 January.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              University Admissions maps Canadian universities, the college systems beside them, and the official place to apply. No rankings. No invented acceptance rates.
            </p>
            <form
              action="/universities"
              method="get"
              className="mt-6 flex flex-col gap-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const q = String(data.get("q") ?? "").trim();
                void navigate({ to: "/universities", search: { q: q || undefined } });
              }}
            >
              <label className="flex-1">
                <span className="sr-only">Search schools</span>
                <input
                  name="q"
                  placeholder="Try nursing, McGill, Saskatoon"
                  className="min-h-12 w-full rounded-full border border-line bg-card px-4"
                />
              </label>
              <button type="submit" className={btnClass("primary")}>
                Search
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/deadlines" className={btnClass("ink")}>
                January deadlines
              </Link>
              <Link to="/guides/$slug" params={{ slug: "ouac-101-105" }} className={btnClass("ghost")}>
                OUAC 101 vs 105
              </Link>
            </div>
          </div>
          <aside className="md:col-span-5">
            <div className="rounded-2xl border border-line bg-card p-5">
              <h2 className="font-display text-2xl">This month</h2>
              <ol className="mt-4 grid gap-4">
                <li>
                  <p className="text-sm font-semibold text-maple-deep">Now</p>
                  <p className="font-semibold">Finish Ontario university files</p>
                  <p className="text-sm text-ink-soft">101 applicants should be complete by 15 January, including supplements.</p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-maple-deep">15 January</p>
                  <p className="font-semibold">UBC and many Quebec files</p>
                  <p className="text-sm text-ink-soft">UBC’s personal profile is part of the application, not a follow-up.</p>
                </li>
                <li>
                  <p className="text-sm font-semibold text-maple-deep">1 February</p>
                  <p className="font-semibold">Ontario colleges</p>
                  <p className="text-sm text-ink-soft">ontariocolleges.ca, not OUAC. Competitive programs use this date.</p>
                </li>
              </ol>
              <Link to="/plan" className="mt-5 inline-flex font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4">
                Open the nine-step plan
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Often searched</Eyebrow>
            <h2 className="mt-2 font-display text-3xl">Not a ranking. A short list people actually open.</h2>
          </div>
          <p className="text-sm text-muted">
            {counts.universities} universities · {counts.colleges} colleges in this beta
          </p>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {featured.map((school) => (
            <li key={school.slug}>
              <SchoolCard school={school} />
            </li>
          ))}
        </ul>
      </section>
      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <Eyebrow>Where the form lives</Eyebrow>
          <h2 className="mt-2 font-display text-3xl">Pick the province before the campus.</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {provinces.map((province) => (
              <li key={province.code}>
                <Link
                  to="/provinces/$code"
                  params={{ code: province.code }}
                  className="block min-h-24 rounded-2xl border border-line bg-paper p-4 hover:border-ink"
                >
                  <p className="font-display text-2xl">{province.name}</p>
                  <p className="mt-1 text-sm text-ink-soft">{province.equalDate}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-line p-5">
            <h2 className="font-display text-2xl">Systems, not slogans</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              OUAC does not admit you. EducationPlannerBC does not admit you. The faculty does. We say which door you are walking through.
            </p>
          </article>
          <article className="rounded-2xl border border-line p-5">
            <h2 className="font-display text-2xl">No fake rates</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Canadian offers are program-specific. A single acceptance rate would be a made-up number. We will not print one.
            </p>
          </article>
          <article className="rounded-2xl border border-line p-5">
            <h2 className="font-display text-2xl">Official links only</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Apply buttons go to the school or the provincial portal. We are not in the middle of your fee.
            </p>
          </article>
        </div>
        <Disclaimer />
      </section>
    </Shell>
  );
}
