import type { Guide } from "@/data/types";

export const guides: Guide[] = [
  {
    slug: "ouac-101-105",
    title: "OUAC 101 and 105",
    dek: "Ontario's university portal has two forms. Using the wrong one costs weeks, not minutes.",
    sections: [
      {
        heading: "Who is a 101",
        paragraphs: [
          "You are a 101 applicant if you are currently finishing an Ontario secondary school diploma and your school transmits grades to OUAC. That includes most students at Ontario day schools.",
          "You apply to a limited set of program choices. The equal-consideration date for fall is usually 15 January. Universities may look at later applications, but they do not have to treat them the same.",
        ],
      },
      {
        heading: "Who is a 105",
        paragraphs: [
          "Everyone else uses 105: another province, another country, a gap year, university transfer, college transfer, mature applicants, and Ontario students whose school is not transmitting 101 grades.",
          "105 is not a lesser file. It is a different pipe. You order your own transcripts. Deadlines belong to the university program, and competitive programs do not wait for spring.",
        ],
      },
      {
        heading: "What OUAC does not do",
        paragraphs: [
          "OUAC does not admit you, house you, or fund you. Offers come from the university. Residence is a separate portal. OSAP is a separate government file.",
          "Colleges are not on OUAC. If you want Sheridan, Seneca, Humber, or any other public college, that application lives on ontariocolleges.ca.",
        ],
      },
    ],
  },
  {
    slug: "grades-and-prereqs",
    title: "Grades, prerequisites, and averages",
    dek: "Canada does not run on a single GPA or a published acceptance rate. The file is program-shaped.",
    sections: [
      {
        heading: "There is no national average",
        paragraphs: [
          "An Ontario university might read your top six 4U/M courses, including required ones. A BC university might read specific Grade 12 courses. Alberta reads a different set. Quebec reads the DEC cote de rendement, which is not a percentage.",
          "A number you saw on a forum is not a cutoff. Published ranges are last year's competitive band, and they move.",
        ],
      },
      {
        heading: "Prerequisites fail files quietly",
        paragraphs: [
          "Missing chemistry for nursing, or calculus for engineering, is not something an essay repairs. Read the prerequisite list for the program, not for the university as a whole.",
          "A repeated course is treated differently at different schools. If you repeated, disclose it the way the form asks. Do not assume the higher mark automatically replaces the lower one.",
        ],
      },
      {
        heading: "We do not print acceptance rates",
        paragraphs: [
          "Most Canadian universities do not publish a single acceptance rate that means what American rankings pretend it means. Admission is by program, by applicant category, and by year. This desk will not invent a percentage.",
        ],
      },
    ],
  },
  {
    slug: "english-and-french",
    title: "English and French tests",
    dek: "A test is required only when the university says your schooling did not already prove the language of instruction.",
    sections: [
      {
        heading: "When you can skip the test",
        paragraphs: [
          "Several years of full-time study in English, in a country the university lists, often waives IELTS or TOEFL. The list is the university's, not a global one. U of T, UBC, and McGill do not keep identical lists.",
          "French-language universities waive or require a French test on their own rules. An IELTS score does not admit you to Université de Montréal.",
        ],
      },
      {
        heading: "Which tests show up",
        paragraphs: [
          "IELTS Academic, TOEFL iBT, the Duolingo English Test, CAEL, and PTE are the names you will see. A school may accept three of them and refuse one. Read the current page before you pay.",
          "Scores expire, usually after two years. A score sent to the wrong campus account is a common, boring reason for a delayed offer.",
        ],
      },
    ],
  },
  {
    slug: "supplements",
    title: "Supplementary applications",
    dek: "At a handful of programs the extra form is half the file. Everywhere else it does not exist. Check.",
    sections: [
      {
        heading: "Where it actually matters",
        paragraphs: [
          "Plan on a real supplement for Waterloo engineering, math, and computer science (the AIF), UBC's personal profile, McMaster Health Sciences, Queen's Commerce and Health Sciences, Rotman Commerce, architecture and design portfolios, and auditioned music.",
          "A generic 'why this university' essay sent nowhere is wasted work. Write to the prompt that program published this cycle.",
        ],
      },
      {
        heading: "Timing",
        paragraphs: [
          "The supplement deadline can be the same day as the application or two weeks later. Put it on the same list as the fee. Programs do not chase you.",
        ],
      },
    ],
  },
  {
    slug: "quebec-cegep",
    title: "Quebec, CEGEP, and freshman year",
    dek: "If you are not from Quebec, do not apply as if Grade 12 and a DEC were the same credential.",
    sections: [
      {
        heading: "The Quebec path",
        paragraphs: [
          "Students in Quebec go from Secondary V to CEGEP. A two-year pre-university DEC is the ordinary door into a Quebec bachelor's, which is then often three years rather than four.",
          "Career DECs (nursing, technology, and so on) are three-year college programs with their own job market. They are not a failed pre-university path.",
        ],
      },
      {
        heading: "Coming from another province",
        paragraphs: [
          "McGill, Concordia, and Bishop's consider out-of-province high school applicants, often into a freshman or preparatory year. Université de Montréal, Laval, and Sherbrooke generally expect a DEC or a recognized equivalent, plus French.",
          "Your category has to be selected correctly on the form. Applying as a CEGEP student when you are not one will stall the file.",
        ],
      },
    ],
  },
  {
    slug: "offers-deposits-residence",
    title: "Offers, deposits, and residence",
    dek: "An offer is a contract with a deadline. Residence is a second contract. Aid is a third file.",
    sections: [
      {
        heading: "Offers arrive in waves",
        paragraphs: [
          "Ontario universities release offers from late winter through spring and into the summer for 101 applicants. There is no single Canadian decision day. Early offers happen. So do May offers. Neither one reveals your worth.",
          "A conditional offer depends on final marks. A sharp drop can withdraw it. Read the condition before you decline every other campus.",
        ],
      },
      {
        heading: "Money you pay to hold a seat",
        paragraphs: [
          "Deposits are sometimes credited to tuition and sometimes not. They are often non-refundable after a date. International deposits can be large. Pay only on the official portal, never to a person who emailed you a wire template.",
          "Residence applications often open before you have chosen the offer. Apply where you are seriously considering living, and read the cancellation date.",
        ],
      },
    ],
  },
  {
    slug: "college-to-university",
    title: "College, polytechnic, then university",
    dek: "A diploma is a credential and, sometimes, a bridge. The bridge is an agreement, not a vibe.",
    sections: [
      {
        heading: "What actually transfers",
        paragraphs: [
          "Universities grant transfer credit course by course or by a published pathway (for example a college diploma into a specific bachelor's). Grade requirements sit on the pathway. A 60 does not have to transfer.",
          "Ontario colleges and Ontario universities do not share one application. You apply to the college now. You apply to the university later, usually through OUAC 105, if you still want the degree.",
        ],
      },
      {
        heading: "When the college is the better door",
        paragraphs: [
          "Trades, practical nursing, medical laboratory, paramedic, culinary, and a lot of design and media work are built as college programs. Starting there is not a consolation prize. It is the program.",
        ],
      },
    ],
  },
  {
    slug: "international-applicants",
    title: "Studying in Canada from abroad",
    dek: "Admission and a study permit are two governments. The university cannot issue your visa.",
    sections: [
      {
        heading: "The academic file",
        paragraphs: [
          "Apply as an international applicant in the category the form names. Send transcripts with any required translation. Meet the language test the campus actually accepts.",
          "Credential evaluation (WES or the university's own assessment) is sometimes required and sometimes done in house. Do not pay an evaluation company until the admissions page tells you to.",
        ],
      },
      {
        heading: "The permit file",
        paragraphs: [
          "A study permit application to IRCC needs a letter of acceptance from a designated learning institution, proof of funds, and usually a provincial attestation or the current equivalent. Rules have been tight and they change. Read the IRCC page dated this year, not a consultant's screenshot.",
          "This desk does not sell permit advice. If your case is complicated, use a licensed consultant or a lawyer, and check them on the official college-of-consultants register before you pay.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
