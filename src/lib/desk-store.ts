import { create } from "zustand";
import { persist } from "zustand/middleware";

interface DeskState {
  saved: string[];
  compare: string[];
  checks: Record<string, boolean>;
  note: string;
  toggleSaved: (slug: string) => void;
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  toggleCheck: (id: string) => void;
  setNote: (note: string) => void;
}

export const useDesk = create<DeskState>()(
  persist(
    (set, get) => ({
      saved: [],
      compare: [],
      checks: {},
      note: "",
      toggleSaved: (slug) => {
        const saved = get().saved;
        set({
          saved: saved.includes(slug) ? saved.filter((item) => item !== slug) : [...saved, slug],
        });
      },
      toggleCompare: (slug) => {
        const compare = get().compare;
        if (compare.includes(slug)) {
          set({ compare: compare.filter((item) => item !== slug) });
          return;
        }
        if (compare.length >= 3) {
          set({ compare: [...compare.slice(1), slug] });
          return;
        }
        set({ compare: [...compare, slug] });
      },
      clearCompare: () => set({ compare: [] }),
      toggleCheck: (id) => {
        const checks = get().checks;
        set({ checks: { ...checks, [id]: !checks[id] } });
      },
      setNote: (note) => set({ note }),
    }),
    { name: "ua-desk", skipHydration: true },
  ),
);

export const planSteps = [
  {
    id: "category",
    title: "Name your applicant category",
    detail: "Ontario 101, Ontario 105, BC, Alberta, Quebec DEC, out-of-province to Quebec, or international.",
  },
  {
    id: "list",
    title: "Make a list of six",
    detail: "Two programs that feel ambitious, two that match your current marks, two that are safer. All six must be real prerequisites you can meet.",
  },
  {
    id: "portal",
    title: "Open the right portal",
    detail: "OUAC, ontariocolleges.ca, EducationPlannerBC, ApplyAlberta, or the university's own form. Not all of them.",
  },
  {
    id: "transcripts",
    title: "Order transcripts",
    detail: "If your school does not transmit them, order them this week. Translations too, if the page asks.",
  },
  {
    id: "language",
    title: "Book a language test only if required",
    detail: "Check the waiver list first. Then book IELTS, TOEFL, Duolingo, CAEL, or a French test the campus accepts.",
  },
  {
    id: "supplement",
    title: "Write the supplements that exist",
    detail: "Personal profile, AIF, portfolio, audition, or health-sciences form. Ignore essays no one asked for.",
  },
  {
    id: "submit",
    title: "Submit before the equal-consideration date",
    detail: "15 January for most Ontario university files. Earlier if the program page says so.",
  },
  {
    id: "aid",
    title: "Open the student-aid account",
    detail: "OSAP or the equivalent in your province. Scholarships do not replace this file.",
  },
  {
    id: "offers",
    title: "Read conditions before you decline anything",
    detail: "Final-mark conditions, deposit dates, and residence dates are three different clocks.",
  },
] as const;
