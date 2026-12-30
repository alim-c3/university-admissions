import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { planSteps, useDesk } from "@/lib/desk-store";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

export const Route = createFileRoute("/plan")({ component: PlanPage });

function PlanPage() {
  const [ready, setReady] = useState(false);
  const checks = useDesk((state) => state.checks);
  const note = useDesk((state) => state.note);
  const toggleCheck = useDesk((state) => state.toggleCheck);
  const setNote = useDesk((state) => state.setNote);
  useEffect(() => setReady(true), []);
  const done = planSteps.filter((step) => checks[step.id]).length;

  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Saved in this browser</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl">Fall 2027 plan</h1>
        <p className="mt-3 text-lg text-ink-soft">
          {ready ? `${done} of ${planSteps.length} done.` : "Nine steps."} Nothing here is sent to us.
        </p>
        <ol className="mt-6 grid gap-3">
          {planSteps.map((step, index) => {
            const on = ready && Boolean(checks[step.id]);
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => toggleCheck(step.id)}
                  className="flex w-full gap-3 rounded-2xl border border-line bg-card p-4 text-left"
                  aria-pressed={on}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${on ? "bg-maple-deep text-paper" : "bg-paper text-ink"}`}>
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{step.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{step.detail}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <label className="mt-6 block">
          <span className="mb-1 block text-sm font-semibold">A note only you can see</span>
          <textarea
            value={ready ? note : ""}
            onChange={(event) => setNote(event.target.value)}
            rows={4}
            className="w-full rounded-2xl border border-line bg-card p-3"
            placeholder="Portal logins, transcript orders, audition dates."
          />
        </label>
        <Disclaimer />
      </div>
    </Shell>
  );
}
