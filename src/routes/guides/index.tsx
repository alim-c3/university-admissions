import { createFileRoute, Link } from "@tanstack/react-router";
import { guides } from "@/data/guides";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/guides/")({ component: GuidesPage });

function GuidesPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Read before you pay a fee</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Guides</h1>
        <ul className="mt-8 grid gap-4">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link to="/guides/$slug" params={{ slug: guide.slug }} className="block rounded-2xl border border-line bg-card p-5 hover:border-ink">
                <h2 className="font-display text-2xl">{guide.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{guide.dek}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Disclaimer />
      </div>
    </Shell>
  );
}
