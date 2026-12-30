import type { DirectorySearch, Institution, ProvinceCode } from "@/data/types";
import { fieldSlugs } from "@/data/fields";
import { colleges } from "@/data/schools-colleges";
import { extraSchools } from "@/data/schools-extra";
import { ontarioUniversities } from "@/data/schools-on";
import { quebecAtlanticUniversities } from "@/data/schools-qc-atl";
import { westernUniversities } from "@/data/schools-west";
import { defaultDeadlines } from "@/data/systems";

export const institutions: Institution[] = [
  ...ontarioUniversities,
  ...westernUniversities,
  ...quebecAtlanticUniversities,
  ...extraSchools,
  ...colleges,
];

const seen = new Set<string>();
for (const school of institutions) {
  if (seen.has(school.slug)) {
    throw new Error(`Duplicate slug: ${school.slug}`);
  }
  seen.add(school.slug);
  for (const field of school.fieldSlugs) {
    if (!fieldSlugs.includes(field)) {
      throw new Error(`Unknown field ${field} on ${school.slug}`);
    }
  }
}

export function getInstitution(slug: string) {
  return institutions.find((school) => school.slug === slug);
}

export function deadlinesFor(school: Institution) {
  return school.deadlines?.length ? school.deadlines : defaultDeadlines[school.system];
}

export function filterInstitutions(search: DirectorySearch) {
  const query = search.q?.trim().toLowerCase() ?? "";
  return institutions
    .filter((school) => {
      if (search.province && school.province !== search.province) return false;
      if (search.sector && school.sector !== search.sector) return false;
      if (search.language && school.language !== search.language) return false;
      if (search.governance && school.governance !== search.governance) return false;
      if (search.field && !school.fieldSlugs.includes(search.field)) return false;
      if (!query) return true;
      const blob = [school.name, school.short, school.city, school.province, ...school.programs]
        .join(" ")
        .toLowerCase();
      return blob.includes(query);
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function isProvinceCode(value: string | undefined): value is ProvinceCode {
  return (
    value === "AB" ||
    value === "BC" ||
    value === "MB" ||
    value === "NB" ||
    value === "NL" ||
    value === "NS" ||
    value === "NT" ||
    value === "NU" ||
    value === "ON" ||
    value === "PE" ||
    value === "QC" ||
    value === "SK" ||
    value === "YT"
  );
}

export function parseDirectorySearch(search: Record<string, unknown>): DirectorySearch {
  const text = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : undefined);
  const province = text(search.province);
  const language = text(search.language);
  const sector = text(search.sector);
  const governance = text(search.governance);
  const field = text(search.field);
  return {
    q: text(search.q),
    province: isProvinceCode(province) ? province : undefined,
    sector: sector === "university" || sector === "college" ? sector : undefined,
    language: language === "English" || language === "French" || language === "Bilingual" ? language : undefined,
    governance: governance === "public" || governance === "private" || governance === "indigenous" ? governance : undefined,
    field: field && fieldSlugs.includes(field) ? field : undefined,
  };
}
