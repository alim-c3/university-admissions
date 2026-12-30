import { createFileRoute, Link } from "@tanstack/react-router";
import { getField } from "@/data/fields";
import { filterInstitutions } from "@/data/index";
import { SchoolCard } from "@/components/directory";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow, btnClass } from "@/components/ui";

export const Route = createFileRoute("/programs/$slug")({
  component: FieldPage,
  head: ({ params }) => ({
    meta: [{ title: getField(params.slug)?.name ?? "Program" }],
  }),
});

function FieldPage() {
  const { slug } = Route.useParams();
  const field = getField(slug);
  if (!field) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-display text-4xl">That field is not listed.</h1>
          <Link to="/programs" className={`mt-6 ${btnClass("ghost")}`}>
            All fields
          </Link>
        </div>
      </Shell>
    );
  }
  const schools = filterInstitutions({ field: field.slug });
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>Field</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">{field.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">{field.blurb}</p>
        <p className="mt-3 max-w-3xl leading-relaxed">{field.watch}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {schools.map((school) => (
            <li key={school.slug}>
              <SchoolCard school={school} />
            </li>
          ))}
        </ul>
        <Disclaimer />
      </div>
    </Shell>
  );
}
