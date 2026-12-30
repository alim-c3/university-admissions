import { createFileRoute, Link } from "@tanstack/react-router";
import { getGuide } from "@/data/guides";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow, btnClass } from "@/components/ui";

export const Route = createFileRoute("/guides/$slug")({
  component: GuidePage,
  head: ({ params }) => ({
    meta: [{ title: getGuide(params.slug)?.title ?? "Guide" }],
  }),
});

function GuidePage() {
  const { slug } = Route.useParams();
  const guide = getGuide(slug);
  if (!guide) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-display text-4xl">That guide is not written yet.</h1>
          <Link to="/guides" className={`mt-6 ${btnClass("ghost")}`}>
            All guides
          </Link>
        </div>
      </Shell>
    );
  }
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Guide</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-lg text-ink-soft">{guide.dek}</p>
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="font-display text-3xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <Disclaimer />
      </article>
    </Shell>
  );
}
