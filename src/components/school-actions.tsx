import { Bookmark, Scale } from "lucide-react";
import { useEffect, useState } from "react";
import { useDesk } from "@/lib/desk-store";

export function SchoolActions({ slug }: { slug: string }) {
  const [ready, setReady] = useState(false);
  const saved = useDesk((state) => state.saved);
  const compare = useDesk((state) => state.compare);
  const toggleSaved = useDesk((state) => state.toggleSaved);
  const toggleCompare = useDesk((state) => state.toggleCompare);

  useEffect(() => setReady(true), []);

  const isSaved = ready && saved.includes(slug);
  const inCompare = ready && compare.includes(slug);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => toggleSaved(slug)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm font-semibold ${
          isSaved ? "border-maple-deep bg-maple-soft text-maple-deep" : "border-line bg-paper text-ink"
        }`}
      >
        <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} aria-hidden />
        {isSaved ? "Saved" : "Save"}
      </button>
      <button
        type="button"
        onClick={() => toggleCompare(slug)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm font-semibold ${
          inCompare ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink"
        }`}
      >
        <Scale className="h-4 w-4" aria-hidden />
        {inCompare ? "In compare" : "Compare"}
      </button>
    </div>
  );
}
