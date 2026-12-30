import { createFileRoute, Link } from "@tanstack/react-router";
import { filterInstitutions } from "@/data/index";
import { getProvince, provinceName } from "@/data/provinces";
import type { ProvinceCode } from "@/data/types";
import { SchoolCard } from "@/components/directory";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow, btnClass } from "@/components/ui";

export const Route = createFileRoute("/provinces/$code")({
  component: ProvincePage,
  head: ({ params }) => ({
    meta: [{ title: `${provinceName[params.code as ProvinceCode] ?? "Province"} admissions` }],
  }),
});

function ProvincePage() {
  const { code } = Route.useParams();
  const province = getProvince(code);
  if (!province) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-display text-4xl">That province is not on the desk.</h1>
        </div>
      </Shell>
    );
  }
  const schools = filterInstitutions({ province: province.code });
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>{province.code}</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">{province.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">{province.summary}</p>
        <p className="mt-3 font-semibold text-maple-deep">{province.equalDate}</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {province.systems.map((system) => (
            <article key={system.name} className="rounded-2xl border border-line bg-card p-5">
              <h2 className="font-display text-2xl">{system.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{system.detail}</p>
              <a href={system.url} target="_blank" rel="noopener noreferrer" className={`mt-4 ${btnClass("ghost")}`}>
                Open {system.name}
              </a>
            </article>
          ))}
        </div>
        <section className="mt-8">
          <h2 className="font-display text-3xl">Order of operations</h2>
          <ol className="mt-4 grid gap-3">
            {province.steps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl border border-line bg-card p-4">
                <span className="font-display text-2xl text-maple-deep">{index + 1}</span>
                <p className="leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">{province.watch}</p>
        <p className="mt-4 text-sm">
          Student aid:{" "}
          <a href={province.aidUrl} className="font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4" target="_blank" rel="noopener noreferrer">
            {province.aidName}
          </a>
        </p>
        <section className="mt-10">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-3xl">Schools on this desk</h2>
            <Link
              to="/universities"
              search={{ province: province.code }}
              className="text-sm font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4"
            >
              Filter the directory
            </Link>
          </div>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {schools.map((school) => (
              <li key={school.slug}>
                <SchoolCard school={school} />
              </li>
            ))}
          </ul>
        </section>
        <Disclaimer />
      </div>
    </Shell>
  );
}
