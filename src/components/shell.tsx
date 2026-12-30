import { Link, useRouterState } from "@tanstack/react-router";
import { Bookmark, Menu, Scale, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDesk } from "@/lib/desk-store";

const links = [
  { to: "/universities", label: "Universities" },
  { to: "/colleges", label: "Colleges" },
  { to: "/provinces", label: "Provinces" },
  { to: "/programs", label: "Programs" },
  { to: "/deadlines", label: "Deadlines" },
  { to: "/guides", label: "Guides" },
] as const;

function DeskHydrator() {
  useEffect(() => {
    void useDesk.persist.rehydrate();
  }, []);
  return null;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const saved = useDesk((state) => state.saved.length);
  const compare = useDesk((state) => state.compare.length);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <DeskHydrator />
      <div className="bg-ink text-paper">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 text-sm">
          <span className="font-semibold">Fall 2027</span>
          <span className="text-maple-soft">Ontario equal consideration is usually January 15.</span>
          <Link to="/deadlines" className="underline decoration-maple underline-offset-4">
            See the month
          </Link>
        </p>
      </div>
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-ink font-display text-xl text-paper">
              U
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl text-ink">University Admissions</span>
              <span className="block text-sm text-muted">universityadmissions.ca</span>
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-full px-3 py-2 text-sm font-semibold ${
                  pathname.startsWith(link.to) ? "bg-ink text-paper" : "text-ink-soft hover:bg-card hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <Link to="/saved" className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-ink">
              <Bookmark className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Saved</span>
              {saved > 0 ? <span className="text-maple-deep">{saved}</span> : null}
            </Link>
            <Link to="/compare" className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-ink">
              <Scale className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">Compare</span>
              {compare > 0 ? <span className="text-maple-deep">{compare}</span> : null}
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <nav className="border-t border-line px-4 py-3 lg:hidden" aria-label="Mobile">
            <ul className="grid gap-1">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="flex min-h-11 items-center rounded-lg px-2 font-semibold">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/plan" className="flex min-h-11 items-center rounded-lg px-2 font-semibold">
                  Plan
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>
      <main>{children}</main>
      <footer className="mt-16 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl">University Admissions</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              An independent desk for Canadian universities and colleges. Official links, no rankings.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted">Look up</p>
            <ul className="mt-3 grid gap-2 text-sm">
              <li><Link to="/universities" className="hover:text-maple-deep">Universities</Link></li>
              <li><Link to="/colleges" className="hover:text-maple-deep">Colleges</Link></li>
              <li><Link to="/programs" className="hover:text-maple-deep">Programs</Link></li>
              <li><Link to="/provinces" className="hover:text-maple-deep">Provinces</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted">Use</p>
            <ul className="mt-3 grid gap-2 text-sm">
              <li><Link to="/plan" className="hover:text-maple-deep">Fall 2027 plan</Link></li>
              <li><Link to="/deadlines" className="hover:text-maple-deep">Deadlines</Link></li>
              <li><Link to="/international" className="hover:text-maple-deep">International</Link></li>
              <li><Link to="/costs" className="hover:text-maple-deep">Costs and aid</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-muted">The desk</p>
            <ul className="mt-3 grid gap-2 text-sm">
              <li><Link to="/about" className="hover:text-maple-deep">About and method</Link></li>
              <li><Link to="/sources" className="hover:text-maple-deep">Sources</Link></li>
              <li><Link to="/privacy" className="hover:text-maple-deep">Privacy</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function NotFound() {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-maple-deep">Missing page</p>
        <h1 className="mt-3 font-display text-4xl">That page is not on the desk.</h1>
        <p className="mt-4 text-lg text-ink-soft">Try the directory, or go back to the front page.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/" className="inline-flex min-h-11 items-center rounded-full bg-maple-deep px-4 text-sm font-semibold text-paper">
            Home
          </Link>
          <Link to="/universities" className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 text-sm font-semibold">
            Universities
          </Link>
        </div>
      </div>
    </Shell>
  );
}
