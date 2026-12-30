export type ProvinceCode =
  | "AB"
  | "BC"
  | "MB"
  | "NB"
  | "NL"
  | "NS"
  | "NT"
  | "NU"
  | "ON"
  | "PE"
  | "QC"
  | "SK"
  | "YT";

export type Sector = "university" | "college";

export type Category =
  | "medical-doctoral"
  | "comprehensive"
  | "undergraduate"
  | "teaching"
  | "specialized"
  | "polytechnic"
  | "college"
  | "cegep";

export type Language = "English" | "French" | "Bilingual";

export type Governance = "public" | "private" | "indigenous";

export type System =
  | "OUAC"
  | "OntarioColleges"
  | "ApplyAlberta"
  | "EducationPlannerBC"
  | "direct"
  | "CEGEP"
  | "other";

export type Size = "small" | "medium" | "large";

export interface Deadline {
  label: string;
  when: string;
  detail: string;
}

export interface Institution {
  slug: string;
  name: string;
  short: string;
  city: string;
  province: ProvinceCode;
  sector: Sector;
  category: Category;
  language: Language;
  governance: Governance;
  website: string;
  applyUrl: string;
  system: System;
  systemNote: string;
  size: Size;
  summary: string;
  admissions: string;
  whatTheyWeigh: string[];
  competitiveNote: string;
  programs: string[];
  fieldSlugs: string[];
  tuitionNote: string;
  aidNote: string;
  supplementary?: string;
  campusNote?: string;
  internationalNote?: string;
  featured?: boolean;
  deadlines?: Deadline[];
}

export interface Field {
  slug: string;
  name: string;
  blurb: string;
  watch: string;
}

export interface ProvinceGuide {
  code: ProvinceCode;
  name: string;
  summary: string;
  equalDate: string;
  systems: { name: string; url: string; detail: string }[];
  steps: string[];
  aidName: string;
  aidUrl: string;
  watch: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
}

export interface Guide {
  slug: string;
  title: string;
  dek: string;
  sections: GuideSection[];
}

export interface DirectorySearch {
  q?: string;
  province?: ProvinceCode;
  sector?: Sector;
  language?: Language;
  field?: string;
  governance?: Governance;
}
