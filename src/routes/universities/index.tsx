import { createFileRoute } from "@tanstack/react-router";
import { Directory } from "@/components/directory";
import { parseDirectorySearch } from "@/data/index";

export const Route = createFileRoute("/universities/")({
  validateSearch: (search) => parseDirectorySearch(search as Record<string, unknown>),
  component: UniversitiesPage,
});

function UniversitiesPage() {
  const search = Route.useSearch();
  return <Directory search={{ ...search, sector: "university" }} lockedSector="university" route="/universities" />;
}
