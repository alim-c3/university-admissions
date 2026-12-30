import type { ProvinceCode, ProvinceGuide } from "@/data/types";

export const provinceName: Record<ProvinceCode, string> = {
  AB: "Alberta",
  BC: "British Columbia",
  MB: "Manitoba",
  NB: "New Brunswick",
  NL: "Newfoundland and Labrador",
  NS: "Nova Scotia",
  NT: "Northwest Territories",
  NU: "Nunavut",
  ON: "Ontario",
  PE: "Prince Edward Island",
  QC: "Quebec",
  SK: "Saskatchewan",
  YT: "Yukon",
};

export const provinces: ProvinceGuide[] = [
  {
    code: "ON",
    name: "Ontario",
    summary:
      "Universities and colleges do not share an application. Current Ontario high school students use OUAC 101 for universities. Everyone else uses OUAC 105. Colleges go through ontariocolleges.ca.",
    equalDate: "Universities usually 15 January. Colleges usually 1 February.",
    systems: [
      {
        name: "OUAC",
        url: "https://www.ouac.on.ca",
        detail:
          "The Ontario Universities' Application Centre forwards your file. It does not make offers. 101 is for current Ontario secondary students. 105 is for out-of-province, international, mature, transfer, and anyone else.",
      },
      {
        name: "ontariocolleges.ca",
        url: "https://www.ontariocolleges.ca",
        detail:
          "The public college portal. A base fee covers a set of program choices. Universities will not see this application.",
      },
    ],
    steps: [
      "Decide 101 or 105 before you create the OUAC account. The wrong form is a real delay.",
      "Pick programs, not just universities. U of T, Waterloo, and Western admit by faculty or program.",
      "Send transcripts the way the system asks. Ontario high schools transmit grades. 105 applicants order them.",
      "Open every supplementary form the same week you add the choice. Commerce, engineering, health sciences, architecture, and concurrent education often have one.",
      "Apply for OSAP separately. An admission offer does not start your aid file.",
    ],
    aidName: "OSAP",
    aidUrl: "https://www.ontario.ca/page/osap-ontario-student-assistance-program",
    watch:
      "January 15 is an equal-consideration date, not a magic close for every program. Nursing, design, and a few other quotas can shut earlier. Offers come in waves through the spring, not on a single national day.",
  },
  {
    code: "BC",
    name: "British Columbia",
    summary:
      "Most public universities and colleges take applications through EducationPlannerBC. UBC still expects its own personal profile. The portal is a pipe, not the decision.",
    equalDate: "UBC winter session is often 15 January. Other schools publish their own dates.",
    systems: [
      {
        name: "EducationPlannerBC",
        url: "https://www.educationplannerbc.ca",
        detail:
          "One profile can feed several public institutions. Check that the campus you want is actually on it this cycle.",
      },
    ],
    steps: [
      "Create the EducationPlannerBC profile and confirm the institution list before you pay.",
      "Complete UBC's personal profile if you apply there. Grades alone are not the file.",
      "Order transcripts from every school you have attended. BC high school marks can transmit; out-of-province marks usually do not.",
      "Apply for StudentAid BC after you have a real start date in view.",
    ],
    aidName: "StudentAid BC",
    aidUrl: "https://studentaidbc.ca",
    watch:
      "SFU, UVic, and the teaching universities do not use UBC's personal profile. Do not write one essay and paste it everywhere.",
  },
  {
    code: "AB",
    name: "Alberta",
    summary:
      "ApplyAlberta handles the application and, for Alberta students, transcript movement to participating institutions. Each university still sets its own average and its own program deadline.",
    equalDate: "General fall dates are often 1 March. Quota programs are earlier.",
    systems: [
      {
        name: "ApplyAlberta",
        url: "https://www.applyalberta.ca",
        detail:
          "Use it for the public universities and most public colleges. Competitive programs publish a separate date on the faculty site.",
      },
    ],
    steps: [
      "Apply to the faculty, not vaguely to the university.",
      "Watch nursing, engineering, and education dates. They move ahead of the general fall deadline.",
      "Alberta Student Aid is a separate account from ApplyAlberta.",
    ],
    aidName: "Alberta Student Aid",
    aidUrl: "https://studentaid.alberta.ca",
    watch:
      "Athabasca is an open, continuous-intake university. Do not treat its dates like the University of Alberta's.",
  },
  {
    code: "SK",
    name: "Saskatchewan",
    summary:
      "The University of Saskatchewan and the University of Regina take their own applications. There is no OUAC-style centre. First Nations University has its own admissions path and also works with the two universities.",
    equalDate: "Each campus publishes a fall deadline. Competitive colleges inside the university can be earlier.",
    systems: [
      {
        name: "University of Saskatchewan",
        url: "https://admissions.usask.ca",
        detail: "Direct application. College-level averages are published as competitive, not as a promise.",
      },
      {
        name: "University of Regina",
        url: "https://www.uregina.ca/admissions/",
        detail: "Direct application, including for students headed to the federated colleges.",
      },
    ],
    steps: [
      "Apply to the college inside the university (Arts and Science, Engineering, Edwards, and so on).",
      "Saskatchewan Polytechnic is a separate application if you want a diploma.",
      "File Saskatchewan Student Aid on its own site.",
    ],
    aidName: "Saskatchewan Student Aid",
    aidUrl: "https://www.saskatchewan.ca/residents/education-and-learning/student-loans",
    watch:
      "A published minimum average and a competitive average are not the same number. Use the competitive figure for planning.",
  },
  {
    code: "MB",
    name: "Manitoba",
    summary:
      "Manitoba universities take direct applications. The University of Manitoba calculates an admission average from a set of senior-level courses. Colleges are separate.",
    equalDate: "Fall dates are published per faculty. Limited-enrolment programs close when full.",
    systems: [
      {
        name: "University of Manitoba",
        url: "https://umanitoba.ca/admissions",
        detail: "Direct. Limited-enrolment programs are explicit about it.",
      },
      {
        name: "University of Winnipeg",
        url: "https://www.uwinnipeg.ca/future-student/",
        detail: "Direct. Smaller campus, faculty-level requirements.",
      },
    ],
    steps: [
      "Read the faculty average, not a single university cut-off. There isn't one.",
      "RRC Polytech and Assiniboine are college applications, not a back door into the university unless a ladder agreement says so.",
      "Manitoba Student Aid is separate.",
    ],
    aidName: "Manitoba Student Aid",
    aidUrl: "https://www.edu.gov.mb.ca/msa/",
    watch:
      "Université de Saint-Boniface is the French-language university. Do not assume a Manitoba university application covers it.",
  },
  {
    code: "QC",
    name: "Quebec",
    summary:
      "Quebec students usually finish a CEGEP DEC before university. Out-of-province high school students are a different category: some English universities offer a freshman year, and French universities often expect the DEC or an equivalent.",
    equalDate: "University dates cluster around 15 January for many fall programs. CEGEP rounds are on the regional service calendar.",
    systems: [
      {
        name: "SRAM",
        url: "https://www.sram.qc.ca",
        detail: "Regional admission service for many Montreal-area public CEGEPs. Not the university application.",
      },
      {
        name: "McGill admissions",
        url: "https://www.mcgill.ca/undergraduate-admissions",
        detail: "Direct. Freshman and CEGEP-transfer applicants are different categories.",
      },
      {
        name: "Université de Montréal",
        url: "https://admission.umontreal.ca",
        detail: "Direct, and the path for several affiliated schools. French proficiency is required.",
      },
    ],
    steps: [
      "Name your basis of admission: Quebec DEC, out-of-province high school, IB, French bac, or transfer. The form changes.",
      "If the university teaches in French, plan the French test early. An English score does not replace it.",
      "Aide financière aux études is the provincial aid program.",
    ],
    aidName: "Aide financière aux études",
    aidUrl: "https://www.quebec.ca/education/aide-financiere-aux-etudes",
    watch:
      "Quebec residents, out-of-province Canadians, and international students pay three different tuition structures. The gap is large. Confirm which legal status you are actually claiming.",
  },
  {
    code: "NB",
    name: "New Brunswick",
    summary:
      "UNB, Mount Allison, St. Thomas, Université de Moncton, and Crandall each take their own application. There is no provincial university portal.",
    equalDate: "General fall deadlines are often in March, with scholarship dates earlier.",
    systems: [
      {
        name: "UNB admissions",
        url: "https://www.unb.ca/admissions/",
        detail: "Direct. Fredericton and Saint John are different campuses.",
      },
      {
        name: "Université de Moncton",
        url: "https://www.umoncton.ca",
        detail: "French-language. Three campuses.",
      },
    ],
    steps: [
      "Apply to the campus, not just the university name.",
      "Scholarship applications at the smaller universities are often earlier than the admission deadline.",
      "NBCC and CCNB are the college systems and use their own forms.",
    ],
    aidName: "Student Financial Services New Brunswick",
    aidUrl: "https://www2.gnb.ca/content/gnb/en/departments/post-secondary_education_training_and_labour/Students.html",
    watch:
      "St. Thomas degrees are granted through an arrangement that sits beside UNB. Read whose parchment you will hold if that matters to you.",
  },
  {
    code: "NS",
    name: "Nova Scotia",
    summary:
      "Dalhousie, Saint Mary's, Acadia, StFX, Cape Breton, MSVU, King's, and NSCAD each admit directly. King's undergraduate humanities students also register through Dalhousie for the broader degree structure.",
    equalDate: "Fall deadlines are typically late winter. Scholarship consideration is earlier at the smaller universities.",
    systems: [
      {
        name: "Dalhousie admissions",
        url: "https://www.dal.ca/admissions",
        detail: "Direct. The largest research university in the region.",
      },
    ],
    steps: [
      "Apply to each university yourself. There is no shared Atlantic form that replaces this.",
      "If you are looking at King's, read the Dalhousie relationship before you assume it is a fully separate faculty for every subject.",
      "NSCC is the provincial college and is a separate application.",
    ],
    aidName: "Nova Scotia Student Assistance",
    aidUrl: "https://novascotia.ca/studentassistance/",
    watch:
      "Residence at the small towns (Wolfville, Antigonish) fills with the offer. Apply for housing when the portal opens, not in August.",
  },
  {
    code: "PE",
    name: "Prince Edward Island",
    summary:
      "UPEI is the province's university and takes a direct application. Holland College is the public college beside it.",
    equalDate: "UPEI publishes its own fall and scholarship dates.",
    systems: [
      {
        name: "UPEI admissions",
        url: "https://www.upei.ca/admissions",
        detail: "Direct undergraduate application.",
      },
      {
        name: "Holland College",
        url: "https://www.hollandcollege.com",
        detail: "Public college. Separate application, including for applied degree programs.",
      },
    ],
    steps: [
      "Choose university or college first. They do not share a form.",
      "File PEI Student Financial Assistance separately.",
    ],
    aidName: "PEI Student Financial Assistance",
    aidUrl: "https://www.princeedwardisland.ca/en/topic/student-financial-assistance",
    watch:
      "Veterinary medicine at UPEI is not a direct high-school program. The Atlantic Veterinary College takes students after university prerequisites, with regional seats.",
  },
  {
    code: "NL",
    name: "Newfoundland and Labrador",
    summary:
      "Memorial is the public university, with the St. John's campus and the Grenfell Campus in Corner Brook. College of the North Atlantic is the public college. Applications are separate and direct.",
    equalDate: "Memorial publishes program deadlines. Competitive professional programs are earlier.",
    systems: [
      {
        name: "Memorial admissions",
        url: "https://www.mun.ca/undergrad/",
        detail: "Direct. Grenfell programs are chosen as Grenfell programs.",
      },
      {
        name: "College of the North Atlantic",
        url: "https://www.cna.nl.ca",
        detail: "Public college, many campuses.",
      },
    ],
    steps: [
      "Decide St. John's or Grenfell. The student life is not interchangeable.",
      "Marine, engineering, and nursing have their own prerequisite lists.",
      "Newfoundland and Labrador Student Aid is a separate file.",
    ],
    aidName: "Newfoundland and Labrador Student Aid",
    aidUrl: "https://www.gov.nl.ca/education/studentaid/",
    watch:
      "Memorial's Marine Institute is a distinct campus in St. John's with technical and degree programs. Search it by name.",
  },
  {
    code: "YT",
    name: "Yukon",
    summary:
      "Yukon University is the territory's university, grown from Yukon College. It offers degrees, diplomas, and trades on a northern calendar.",
    equalDate: "Program dates are on the Yukon University site and do not follow OUAC.",
    systems: [
      {
        name: "Yukon University",
        url: "https://www.yukonu.ca",
        detail: "Direct application to the program.",
      },
    ],
    steps: [
      "Read whether the program is a Yukon University degree or a partnered degree from a southern university.",
      "Housing in Whitehorse is part of the admissions decision even though it is not an academic requirement.",
    ],
    aidName: "Yukon student funding",
    aidUrl: "https://yukon.ca/en/education-and-schools/student-financial-assistance",
    watch:
      "Partner degrees mean you may need to meet a second institution's rules. Ask whose name is on the parchment.",
  },
  {
    code: "NT",
    name: "Northwest Territories",
    summary:
      "Aurora College is the public college, with a long-running transformation toward a polytechnic university. Treat current credential names as current, not as the future brand.",
    equalDate: "Program intakes are set by Aurora College.",
    systems: [
      {
        name: "Aurora College",
        url: "https://www.auroracollege.nt.ca",
        detail: "Direct. Campuses in several communities, not one city.",
      },
    ],
    steps: [
      "Confirm the campus that actually runs the program.",
      "Ask which programs are still certificates and which are degrees this year.",
    ],
    aidName: "NWT Student Financial Assistance",
    aidUrl: "https://www.ece.gov.nt.ca/en/services/student-financial-assistance",
    watch:
      "Do not describe Aurora as a full university in an application essay. Use the legal name on the form.",
  },
  {
    code: "NU",
    name: "Nunavut",
    summary:
      "Nunavut Arctic College is the public college, with programs delivered across the territory. University degrees are often brokered with southern partners.",
    equalDate: "Intakes follow the college calendar and community delivery, not a southern equal-consideration date.",
    systems: [
      {
        name: "Nunavut Arctic College",
        url: "https://www.arcticcollege.ca",
        detail: "Direct, community by community.",
      },
    ],
    steps: [
      "Confirm where the program is delivered this year. A program name can rotate among communities.",
      "If a degree partner is involved, read both admission rules.",
    ],
    aidName: "Nunavut financial assistance for students",
    aidUrl: "https://www.gov.nu.ca/education",
    watch:
      "Application windows can be short because seats are tied to a community delivery. Check this year's notice, not last year's blog post.",
  },
];

export function getProvince(code: string) {
  return provinces.find((province) => province.code === code);
}
