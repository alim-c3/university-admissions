import { createFileRoute } from "@tanstack/react-router";
import { provinces } from "@/data/provinces";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/costs")({ component: CostsPage });

function CostsPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Money</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Tuition is a table. Aid is a separate file.</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Domestic undergraduate tuition at public universities is regulated and often lands in a band that is much lower than international tuition. Quebec residents, other Canadians in Quebec, and international students are three different bills. We do not reprint last year’s number as if it were yours.
        </p>
        <section className="mt-8">
          <h2 className="font-display text-3xl">What to open besides the offer</h2>
          <ul className="mt-3 grid gap-3 text-ink-soft">
            <li>The institution’s fee table for your program and your legal status.</li>
            <li>Residence and meal plans, which are not in tuition.</li>
            <li>A provincial student-aid application. An entrance scholarship does not replace it.</li>
            <li>Automatic entrance awards, usually tied to the admission average, versus scholarships that need their own essay.</li>
          </ul>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-3xl">Provincial aid</h2>
          <ul className="mt-4 grid gap-3">
            {provinces.map((province) => (
              <li key={province.code} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-2">
                <span className="font-semibold">{province.name}</span>
                <a href={province.aidUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4">
                  {province.aidName}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <Disclaimer />
      </article>
    </Shell>
  );
}
