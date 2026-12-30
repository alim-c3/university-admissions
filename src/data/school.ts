import type { Institution } from "@/data/types";

const domestic =
  "Domestic tuition is set by program under provincial rules. Use the institution's own fee table, not a third-party average.";

const aid =
  "File for provincial student aid even if you expect a scholarship. Many entrance awards are automatic from the admission average; large scholarships usually need their own application.";

type Seed = Omit<
  Institution,
  "sector" | "language" | "governance" | "tuitionNote" | "aidNote" | "featured"
> &
  Partial<
    Pick<
      Institution,
      "sector" | "language" | "governance" | "tuitionNote" | "aidNote" | "featured"
    >
  >;

export function school(seed: Seed): Institution {
  return {
    sector: "university",
    language: "English",
    governance: "public",
    tuitionNote: domestic,
    aidNote: aid,
    featured: false,
    ...seed,
  };
}
