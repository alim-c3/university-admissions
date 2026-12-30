import { Link, useNavigate } from "@tanstack/react-router";
import { fields } from "@/data/fields";
import { filterInstitutions } from "@/data/index";
import { provinceName } from "@/data/provinces";
import { systemLabel } from "@/data/systems";
import type { DirectorySearch, Institution, Sector } from "@/data/types";
import { SchoolActions } from "@/components/school-actions";
import { Disclaimer, Eyebrow } from "@/components/ui";
import { Shell } from "@/components/shell";

const provinces = Object.entries(provinceName);

export function Directory({
  search,
  lockedSector,
  route,
}: {
  search: DirectorySearch;
  lockedSector?: Sector;
  route: "/universities" | "/colleges";
}) {
  const navigate = useNavigate();
  const active = { ...search, sector: lockedSector ?? search.sector };
  const results = filterInstitutions(active);
  const title = lockedSector === "college" ? "Colleges and CEGEPs" : lockedSector === "university" ? "Universities" : "All institutions";

  function update(next: Partial<DirectorySearch>) {
    const merged = { ...search, ...next };
    if (lockedSector) merged.sector = undefined;
    navigate({
      to: route,
      search: {
        q: merged.q || undefined,
        province: merged.province || undefined,
        language: merged.language || undefined,
        field: merged.field || undefined,
        governance: merged.governance || undefined,
        sector: lockedSector ? undefined : merged.sector || undefined,
      },
    });
  }

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>{lockedSector === "college" ? "Diplomas, degrees, trades" : "Public and named private"}</Eyebrow>
        <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          {results.length} schools. Filter by province, language, or field. Every card links to the official application, not to us.
        </p>
        <form
          className="mt-6 grid gap-3 md:grid-cols-12"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            update({ q: String(data.get("q") ?? "") });
          }}
        >
          <label className="md:col-span-5">
            <span className="mb-1 block text-sm font-semibold">Search</span>
            <input
              name="q"
              defaultValue={search.q ?? ""}
              placeholder="Name, city, or program"
              className="min-h-11 w-full rounded-xl border border-line bg-card px-3 text-ink"
            />
          </label>
          <label className="md:col-span-3">
            <span className="mb-1 block text-sm font-semibold">Province</span>
            <select
              value={search.province ?? ""}
              onChange={(event) => update({ province: (event.target.value || undefined) as DirectorySearch["province"] })}
              className="min-h-11 w-full rounded-xl border border-line bg-card px-3"
            >
              <option value="">All</option>
              {provinces.map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-semibold">Language</span>
            <select
              value={search.language ?? ""}
              onChange={(event) => update({ language: (event.target.value || undefined) as DirectorySearch["language"] })}
              className="min-h-11 w-full rounded-xl border border-line bg-card px-3"
            >
              <option value="">All</option>
              <option>English</option>
              <option>French</option>
              <option>Bilingual</option>
            </select>
          </label>
          <label className="md:col-span-2">
            <span className="mb-1 block text-sm font-semibold">Field</span>
            <select
              value={search.field ?? ""}
              onChange={(event) => update({ field: event.target.value || undefined })}
              className="min-h-11 w-full rounded-xl border border-line bg-card px-3"
            >
              <option value="">All</option>
              {fields.map((field) => (
                <option key={field.slug} value={field.slug}>
                  {field.name}
                </option>
              ))}
            </select>
          </label>
        </form>
        {!lockedSector ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {(["", "university", "college"] as const).map((sector) => (
              <button
                key={sector || "all"}
                type="button"
                onClick={() => update({ sector: sector || undefined })}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
                  (search.sector ?? "") === sector ? "bg-ink text-paper" : "border border-line bg-card"
                }`}
              >
                {sector === "" ? "All" : sector === "university" ? "Universities" : "Colleges"}
              </button>
            ))}
          </div>
        ) : null}
        {results.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-line bg-card p-6 text-ink-soft">
            Nothing matches. Clear a filter, or try a city.
          </p>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {results.map((school) => (
              <li key={school.slug}>
                <SchoolCard school={school} />
              </li>
            ))}
          </ul>
        )}
        <Disclaimer />
      </div>
    </Shell>
  );
}

export function SchoolCard({ school }: { school: Institution }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-muted">
            {provinceName[school.province]} · {school.city}
          </p>
          <h2 className="mt-1 font-display text-2xl">
            <Link to="/schools/$slug" params={{ slug: school.slug }} className="hover:text-maple-deep">
              {school.name}
            </Link>
          </h2>
        </div>
        <span className="rounded-full bg-maple-soft px-2 py-1 text-xs font-semibold text-maple-deep">
          {school.governance === "public" ? school.sector : school.governance}
        </span>
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{school.summary}</p>
      <p className="mt-3 text-sm font-semibold text-ink">{systemLabel[school.system]}</p>
      <div className="mt-4">
        <SchoolActions slug={school.slug} />
      </div>
    </article>
  );
}
