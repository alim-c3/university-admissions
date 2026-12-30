import type { Field } from "@/data/types";

export const fields: Field[] = [
  {
    slug: "engineering",
    name: "Engineering",
    blurb:
      "Direct-entry at most Canadian universities. The offer is for a discipline, a common first year, or a faculty — read which one.",
    watch:
      "Calculus, chemistry, and physics prerequisites are the usual gate. Waterloo, U of T, and UBC also read a form or a personal profile.",
  },
  {
    slug: "business",
    name: "Business and commerce",
    blurb:
      "Some schools admit you straight into a business faculty. Others, notably Western's Ivey, admit you to first year and decide later.",
    watch:
      "A supplemental essay is common for Commerce, Schulich, Smith, Rotman, and Sauder. Advanced functions is often required; calculus is sometimes required.",
  },
  {
    slug: "computer-science",
    name: "Computing",
    blurb:
      "Computer science may sit in a faculty of science, mathematics, or engineering. Those are different applications.",
    watch:
      "Competitive campuses ask for high mathematics marks. A supplementary form is used at Waterloo and some U of T pathways. It is not universal.",
  },
  {
    slug: "health",
    name: "Health sciences",
    blurb:
      "Health sciences is an undergraduate faculty. Medicine is almost never a direct-from-high-school degree in Canada.",
    watch:
      "McMaster Health Sciences, Queen's Health Sciences, and similar programs weigh a supplementary file. Do not plan on a high-school MD offer.",
  },
  {
    slug: "nursing",
    name: "Nursing",
    blurb:
      "A direct-entry bachelor of nursing is offered across the country. Seats are capped and clinical placements drive the cap.",
    watch:
      "Deadlines are often earlier than the general date. Some schools use Casper or a personal statement. Confirm this year's test before you book it.",
  },
  {
    slug: "science",
    name: "Sciences",
    blurb:
      "General science is usually a broader door than a named major. Life sciences at large urban campuses is the competitive version.",
    watch:
      "Biology, chemistry, and math prerequisites differ by major. A university average is not the same thing as being admitted to a capped major in second year.",
  },
  {
    slug: "arts",
    name: "Arts and humanities",
    blurb:
      "Arts is often the widest admissions door on a campus, and still program-specific once you are inside.",
    watch:
      "English is almost always required. A portfolio is the real file at art schools, not a side note.",
  },
  {
    slug: "social-sciences",
    name: "Social sciences",
    blurb:
      "Psychology, political science, economics, and sociology may share one faculty application or be separate programs.",
    watch:
      "Economics often wants stronger math than the rest of the faculty. Psychology can be a capped major after first year.",
  },
  {
    slug: "education",
    name: "Education",
    blurb:
      "Concurrent education admits you from high school at some Ontario universities. Consecutive BEd programs are after a first degree.",
    watch:
      "A supplementary experience form is typical for concurrent education. Teachable subjects matter later, not always at the offer.",
  },
  {
    slug: "law",
    name: "Law",
    blurb:
      "The Canadian JD is a second degree almost everywhere. McGill's BCL/JD is the main exception in how it treats CEGEP and undergraduate entry.",
    watch:
      "Do not apply to undergraduate 'pre-law' as if it were law school. There is no required pre-law major.",
  },
  {
    slug: "design",
    name: "Art and design",
    blurb:
      "OCAD, Emily Carr, NSCAD, and Alberta University of the Arts admit on a portfolio. Design inside a university may as well.",
    watch:
      "Portfolio instructions change every cycle. Build the portfolio to the brief, not to a generic art-school idea.",
  },
  {
    slug: "agriculture",
    name: "Agriculture and food",
    blurb:
      "Guelph, Manitoba, Saskatchewan, Alberta, Dalhousie, and Laval are the main public homes for agriculture and food science.",
    watch:
      "Some diplomas live at colleges and polytechnics (Olds, Lakeland, NSCC) and ladder into degrees. Ask about the ladder before you choose the shorter credential.",
  },
  {
    slug: "environment",
    name: "Environment",
    blurb:
      "Environmental science, studies, and forestry are different programs. Forestry is concentrated, not offered everywhere.",
    watch:
      "Field courses and co-op intakes can have their own deadlines. A science entrance may require more chemistry than an environmental-studies entrance.",
  },
  {
    slug: "kinesiology",
    name: "Kinesiology",
    blurb:
      "Often a direct-entry bachelor's with a lab or activity component. It is not medical school and it is not always a path to physiotherapy.",
    watch:
      "Biology is a common prerequisite. A few schools ask for a statement or a physical-activity form.",
  },
  {
    slug: "music",
    name: "Music",
    blurb:
      "Auditioned music is a separate file from the academic average. Both have to pass.",
    watch:
      "Book the audition early. Recorded auditions and live auditions are not interchangeable; read the current instructions.",
  },
  {
    slug: "media",
    name: "Media and journalism",
    blurb:
      "Journalism, film, and communications sit in universities and in colleges. The credential is not the same thing.",
    watch:
      "A portfolio or a written assignment shows up often. College programs may start more than once a year.",
  },
  {
    slug: "trades",
    name: "Skilled trades",
    blurb:
      "Apprenticeship and trade certificates are a college and polytechnic path. They are not a failed university application.",
    watch:
      "Seats in electrical, plumbing, welding, and motive power move with local employers. Ask who the co-op employers are this year.",
  },
  {
    slug: "indigenous",
    name: "Indigenous pathways",
    blurb:
      "First Nations University, NVIT, and dedicated access pathways at public universities are different doors with their own rules.",
    watch:
      "Citizenship or community documentation is sometimes part of a pathway and not part of a general application. Read the category you are actually using.",
  },
  {
    slug: "aviation",
    name: "Aviation",
    blurb:
      "Flight training is offered at a short list of colleges and universities, often with a flight school partner and an extra medical.",
    watch:
      "Transport Canada medicals and extra flight fees sit outside tuition. Confirm both before you treat the program as affordable.",
  },
  {
    slug: "culinary",
    name: "Culinary and hospitality",
    blurb:
      "Mostly a college credential. A few universities offer hospitality degrees that are not chef training.",
    watch:
      "Knife kits, uniforms, and unpaid stages are real costs that fee tables skip.",
  },
  {
    slug: "community",
    name: "Community and social services",
    blurb:
      "Social service worker, child and youth care, and community development are core college programs with field placements.",
    watch:
      "A vulnerable-sector check and a placement in your city are part of the program, not an afterthought.",
  },
];

export const fieldSlugs = fields.map((field) => field.slug);

export function getField(slug: string) {
  return fields.find((field) => field.slug === slug);
}
