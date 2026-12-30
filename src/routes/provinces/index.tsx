import { createFileRoute, Link } from "@tanstack/react-router";
import { provinces } from "@/data/provinces";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/provinces/")({ component: ProvincesPage });

function ProvincesPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>Thirteen systems</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Apply in the province, not in the abstract.</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">
          Ontario splits universities and colleges. Quebec splits CEGEP and university. The Atlantic provinces mostly do not share a form.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {provinces.map((province) => (
            <li key={province.code}>
              <Link
                to="/provinces/$code"
                params={{ code: province.code }}
                className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-ink"
              >
                <h2 className="font-display text-3xl">{province.name}</h2>
                <p className="mt-2 text-sm font-semibold text-maple-deep">{province.equalDate}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{province.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Disclaimer />
      </div>
    </Shell>
  );
}
