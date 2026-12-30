import { createFileRoute, Link } from "@tanstack/react-router";
import { fields } from "@/data/fields";
import { filterInstitutions } from "@/data/index";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/programs/")({ component: ProgramsPage });

function ProgramsPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>Fields, not rankings</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">What you want to study changes the file.</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          Law is usually a second degree. Medicine is not a Grade 12 entry. Nursing is. The field page says which.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {fields.map((field) => {
            const count = filterInstitutions({ field: field.slug }).length;
            return (
              <li key={field.slug}>
                <Link to="/programs/$slug" params={{ slug: field.slug }} className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-ink">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-display text-2xl">{field.name}</h2>
                    <span className="text-sm text-muted">{count}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{field.blurb}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <Disclaimer />
      </div>
    </Shell>
  );
}
