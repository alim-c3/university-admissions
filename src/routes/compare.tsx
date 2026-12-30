import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { deadlinesFor, getInstitution } from "@/data/index";
import { provinceName } from "@/data/provinces";
import { systemLabel } from "@/data/systems";
import { useDesk } from "@/lib/desk-store";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow, btnClass } from "@/components/ui";

export const Route = createFileRoute("/compare")({ component: ComparePage });

function ComparePage() {
  const [ready, setReady] = useState(false);
  const slugs = useDesk((state) => state.compare);
  const clearCompare = useDesk((state) => state.clearCompare);
  useEffect(() => setReady(true), []);
  const schools = ready ? slugs.map((slug) => getInstitution(slug)).filter((school) => school !== undefined) : [];

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Up to three</Eyebrow>
            <h1 className="mt-2 font-display text-4xl">Compare</h1>
          </div>
          {schools.length > 0 ? (
            <button type="button" onClick={clearCompare} className={btnClass("ghost")}>
              Clear
            </button>
          ) : null}
        </div>
        {schools.length === 0 ? (
          <p className="mt-6 text-ink-soft">Add schools from any card. The fourth one replaces the oldest.</p>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="border-b border-line p-3 font-semibold"> </th>
                  {schools.map((school) => (
                    <th key={school.slug} className="border-b border-line p-3 font-display text-2xl font-normal">
                      <Link to="/schools/$slug" params={{ slug: school.slug }} className="hover:text-maple-deep">
                        {school.short}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <Row label="City" values={schools.map((school) => `${school.city}, ${provinceName[school.province]}`)} />
                <Row label="Language" values={schools.map((school) => school.language)} />
                <Row label="System" values={schools.map((school) => systemLabel[school.system])} />
                <Row label="Governance" values={schools.map((school) => school.governance)} />
                <Row label="Watch" values={schools.map((school) => school.competitiveNote)} />
                <Row label="First date" values={schools.map((school) => deadlinesFor(school)[0]?.when ?? "See the school")} />
              </tbody>
            </table>
          </div>
        )}
        <Disclaimer />
      </div>
    </Shell>
  );
}

function Row({ label, values }: { label: string; values: string[] }) {
  return (
    <tr>
      <th className="border-b border-line p-3 align-top font-semibold">{label}</th>
      {values.map((value, index) => (
        <td key={`${label}-${index}`} className="border-b border-line p-3 align-top leading-relaxed text-ink-soft">
          {value}
        </td>
      ))}
    </tr>
  );
}
