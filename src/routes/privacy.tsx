import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/privacy")({ component: PrivacyPage });

function PrivacyPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Privacy</Eyebrow>
        <h1 className="mt-2 font-display text-4xl">What stays on your machine</h1>
        <p className="mt-4 leading-relaxed text-ink-soft">
          There is no account. Saved schools, the compare list, the plan checklist, and the note are stored in this browser’s local storage. Clearing the browser clears them. We do not receive that list.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Search runs in the page. The words you type into a filter are not sent to us as a profile. Leaving the site for an official application means that other site’s privacy rules apply, including any account you create there.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          Do not put a social insurance number, passport number, or application password into the note field. It is convenient, and it is still a browser.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We do not sell student data. The beta does not run advertising pixels. If that changes, this page will say so before the change, not after.
        </p>
        <Disclaimer />
      </article>
    </Shell>
  );
}
