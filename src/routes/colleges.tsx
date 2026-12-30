import { createFileRoute } from "@tanstack/react-router";
import { Directory } from "@/components/directory";
import { parseDirectorySearch } from "@/data/index";

export const Route = createFileRoute("/colleges")({
  validateSearch: (search) => parseDirectorySearch(search as Record<string, unknown>),
  component: CollegesPage,
});

function CollegesPage() {
  const search = Route.useSearch();
  return <Directory search={{ ...search, sector: "college" }} lockedSector="college" route="/colleges" />;
}
