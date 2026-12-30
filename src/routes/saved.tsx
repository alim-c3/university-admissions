import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getInstitution } from "@/data/index";
import { useDesk } from "@/lib/desk-store";
import { SchoolCard } from "@/components/directory";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow, btnClass } from "@/components/ui";

export const Route = createFileRoute("/saved")({ component: SavedPage });

function SavedPage() {
  const [ready, setReady] = useState(false);
  const saved = useDesk((state) => state.saved);
  useEffect(() => setReady(true), []);
  const schools = ready ? saved.map((slug) => getInstitution(slug)).filter((school) => school !== undefined) : [];

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>This browser only</Eyebrow>
        <h1 className="mt-2 font-display text-4xl">Saved schools</h1>
        {!ready || schools.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-line bg-card p-6">
            <p className="text-ink-soft">Nothing saved yet. Open a school and use Save.</p>
            <Link to="/universities" className={`mt-4 ${btnClass("primary")}`}>
              Browse universities
            </Link>
          </div>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {schools.map((school) => (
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
