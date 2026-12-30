import type { Deadline, System } from "@/data/types";

export const systemLabel: Record<System, string> = {
  OUAC: "OUAC",
  OntarioColleges: "ontariocolleges.ca",
  ApplyAlberta: "ApplyAlberta",
  EducationPlannerBC: "EducationPlannerBC",
  direct: "Apply on the school site",
  CEGEP: "CEGEP / regional service",
  other: "Check the school",
};

export const defaultDeadlines: Record<System, Deadline[]> = {
  OUAC: [
    {
      label: "Equal consideration",
      when: "Usually 15 January",
      detail:
        "For fall entry, OUAC's equal-consideration date is the point at which complete university applications are meant to be read together. A limited or supplementary program can close earlier.",
    },
    {
      label: "After 15 January",
      when: "Space permitting",
      detail:
        "Many programs stay open. Competitive ones may already be full. OUAC 105 files follow each university's own reading schedule.",
    },
  ],
  OntarioColleges: [
    {
      label: "Equal consideration",
      when: "Usually 1 February",
      detail:
        "Ontario college programs, including the competitive ones, use ontariocolleges.ca. Do not send a college application through OUAC.",
    },
    {
      label: "Other intakes",
      when: "Winter, spring, summer",
      detail:
        "Many colleges start programs more than once a year. Highly competitive programs and clinical placements still fill early.",
    },
  ],
  ApplyAlberta: [
    {
      label: "Fall priority",
      when: "Often 1 March, earlier for competitive programs",
      detail:
        "Alberta institutions publish their own deadlines on top of ApplyAlberta. Nursing, engineering, and other quota programs are regularly earlier than the general fall date.",
    },
  ],
  EducationPlannerBC: [
    {
      label: "Fall applications",
      when: "Often mid-January, then space permitting",
      detail:
        "UBC's January date is firm for many winter-session programs. Other BC institutions set their own dates inside EducationPlannerBC. A personal profile or portfolio can be due with the application.",
    },
  ],
  direct: [
    {
      label: "Institution deadline",
      when: "Check the admissions page",
      detail:
        "This school takes its own application. Competitive programs publish earlier dates than the general fall deadline.",
    },
  ],
  CEGEP: [
    {
      label: "SRAM / regional round",
      when: "Usually late winter for the fall term",
      detail:
        "Montreal-area public CEGEPs generally use SRAM. Other regions use their own regional admission service. Private CEGEPs often take a direct application.",
    },
  ],
  other: [
    {
      label: "Confirm the channel",
      when: "Before you pay a fee",
      detail:
        "Use the link on the institution's own site. Private and specialized schools sometimes sit outside the provincial portal.",
    },
  ],
};
