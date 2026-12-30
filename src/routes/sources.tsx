import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Disclaimer, Eyebrow } from "@/components/ui";

const sources = [
  { name: "OUAC", url: "https://www.ouac.on.ca", note: "Ontario university applications. 101 and 105." },
  { name: "ontariocolleges.ca", url: "https://www.ontariocolleges.ca", note: "Ontario public college applications." },
  { name: "EducationPlannerBC", url: "https://www.educationplannerbc.ca", note: "Most public BC universities and colleges." },
  { name: "ApplyAlberta", url: "https://www.applyalberta.ca", note: "Alberta public institutions and transcripts." },
  { name: "SRAM", url: "https://www.sram.qc.ca", note: "Many Montreal-area public CEGEPs." },
  { name: "Aide financière aux études", url: "https://www.quebec.ca/education/aide-financiere-aux-etudes", note: "Quebec student aid." },
  { name: "OSAP", url: "https://www.ontario.ca/page/osap-ontario-student-assistance-program", note: "Ontario student aid." },
  { name: "StudentAid BC", url: "https://studentaidbc.ca", note: "British Columbia student aid." },
  { name: "Alberta Student Aid", url: "https://studentaid.alberta.ca", note: "Alberta student aid." },
  { name: "IRCC study permits", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html", note: "Study permits and designated learning institutions. Rules change." },
  { name: "Universities Canada", url: "https://www.univcan.ca", note: "Membership association. Not an application centre." },
];

export const Route = createFileRoute("/sources")({ component: SourcesPage });

function SourcesPage() {
  return (
    <Shell>
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>Primary sources</Eyebrow>
        <h1 className="mt-2 font-display text-4xl">Where the facts live</h1>
        <p className="mt-4 text-ink-soft">
          School pages on this desk also link to that school’s own admissions site. If a portal and a campus disagree, use the campus page for the program and the portal page for the form.
        </p>
        <ul className="mt-6 grid gap-3">
          {sources.map((source) => (
            <li key={source.url} className="rounded-2xl border border-line bg-card p-4">
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-maple-deep underline decoration-maple-soft underline-offset-4">
                {source.name}
              </a>
              <p className="mt-1 text-sm text-ink-soft">{source.note}</p>
            </li>
          ))}
        </ul>
        <Disclaimer />
      </div>
    </Shell>
  );
}
