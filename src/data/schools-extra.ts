import type { Institution } from "@/data/types";

export const extraSchools: Institution[] = [
  {
    slug: "ambrose-university",
    name: "Ambrose University",
    short: "Ambrose",
    city: "Calgary",
    province: "AB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://ambrose.edu/",
    applyUrl: "https://ambrose.edu/admissions/how-to-apply",
    system: "ApplyAlberta",
    systemNote:
      "Private Christian university. Undergraduate applications are submitted through ApplyAlberta, then documents go to Ambrose. It is an independent academic institution, not a public university, so transfer credit, student aid, and visa rules can differ.",
    size: "small",
    summary:
      "Ambrose University is a private Christian university in Calgary. It is an Alberta independent academic institution, not a public comprehensive university. Undergraduate degrees include arts, behavioural science, business, biology, education, theology, and music, and the seminary has its own admissions stream. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply through ApplyAlberta and select Ambrose. Alberta high-school admission is built on five 30-level courses; Ambrose publishes a minimum average of 60 percent, which is a floor, not an acceptance rate. Business wants Math 30-1 or 30-2 at 60 percent or higher. Biology wants English 30-1, Math 30-1, Biology 30, and Chemistry 30. The Bachelor of Education is an after-degree with its own dates. Music requires an audition. Read the community life standards before you apply. Transfer credit is decided by Ambrose and can differ from a public university. Confirm Student Aid Alberta designation, and confirm the program on the IRCC designated learning institution list before you count on a loan, a study permit, or a post-graduation work permit.",
    whatTheyWeigh: [
      "Five Grade 12 30-level courses and the published minimum average",
      "Program prerequisites, especially mathematics, biology, and chemistry",
      "English language proficiency for applicants who need it",
      "Education after-degree documents, or a music audition, when the program requires one",
      "Willingness to study under Ambrose's community life standards",
    ],
    competitiveNote:
      "No public acceptance rate is available. The published 60 percent average is a minimum, not a picture of who is admitted. Education and music are narrower than open arts and science enrolment.",
    programs: [
      "Bachelor of Arts in Behavioural Science",
      "Bachelor of Arts in Psychology",
      "Bachelor of Arts in Business Administration",
      "Bachelor of Business Administration",
      "Bachelor of Science in Biology",
      "Bachelor of Education (after-degree)",
      "Bachelor of Theology",
      "Music programs (audition)",
      "Seminary graduate programs",
    ],
    fieldSlugs: [
      "arts",
      "social-sciences",
      "business",
      "science",
      "education",
      "music",
    ],
    tuitionNote:
      "Private-university tuition is set by Ambrose, not by a public-university schedule. Use the current fee table on ambrose.edu. This file does not quote a tuition figure.",
    aidNote:
      "Ask Student Aid Alberta and Ambrose whether your program is designated before you count on a loan or grant. Institutional awards and church sponsorships are separate, and they do not follow public-university scholarship rules. Transfer credit can also change what you pay.",
    supplementary:
      "Education uses early, regular, and late dates, and music holds auditions through the year. Seminary applicants use the seminary admissions contact, not only the undergraduate file.",
    campusNote:
      "One Calgary campus. Ambrose asks applicants to read the academic calendar and the community life standards.",
    internationalNote:
      "Applicants outside Canada and the United States have earlier document dates than domestic applicants. A private university's study-permit and PGWP position can differ from a public university. Check the IRCC list for this campus and program.",
    deadlines: [
      {
        label: "Canadian undergraduate, fall",
        when: "1 August",
        detail:
          "Ambrose's published fall deadline for Canadian undergraduate applicants. The Bachelor of Education uses earlier rounds.",
      },
      {
        label: "Canadian undergraduate, winter",
        when: "10 December",
        detail:
          "Published winter deadline for Canadian undergraduate applicants.",
      },
      {
        label: "Outside Canada and the United States, fall",
        when: "1 March",
        detail:
          "Application by 1 March and supporting documents by 31 March for fall entry. Winter dates are 1 July and 31 July.",
      },
    ],
  },
  {
    slug: "burman-university",
    name: "Burman University",
    short: "Burman",
    city: "Lacombe",
    province: "AB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://www.burmanu.ca/",
    applyUrl: "https://www.burmanu.ca/apply",
    system: "ApplyAlberta",
    systemNote:
      "Private Christian university. The Burman apply page sends undergraduate applicants into ApplyAlberta. Alberta high-school and post-secondary transcripts can move inside that system. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "small",
    summary:
      "Burman University is a private Seventh-day Adventist university in Lacombe, and the only four-year university based in central Alberta. It grants bachelor's degrees in business, arts, sciences, education, fine arts, humanities, and religious studies. It is not a public university. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Start at Burman's apply page, which continues in ApplyAlberta. After you submit, send any transcripts the system does not already deliver. International applicants, other than students from the United States, were told to have documents and financial clearance arranged by 10 May 2027 for fall intake, and students already in Canada on a permit by 30 July 2027. Those are institutional dates, not a promise about visas. Transfer credit is assessed by Burman. Confirm Student Aid Alberta designation, and confirm the program on the IRCC list, because a private campus can differ from a public university on loans, study permits, and post-graduation work permits.",
    whatTheyWeigh: [
      "High-school or post-secondary transcripts submitted through ApplyAlberta",
      "The academic preparation the specific bachelor's program publishes",
      "English language proficiency where required",
      "Passport and financial-clearance documents for international applicants",
    ],
    competitiveNote:
      "No acceptance rate is published here. Burman is a small residential campus. A complete file still has to meet the program's own prerequisites, and international clearance dates are earlier than a casual fall application.",
    programs: [
      "Bachelor of Business Administration",
      "Bachelor of Arts",
      "Sciences (bachelor's)",
      "Education",
      "Fine arts",
      "Religious studies",
    ],
    fieldSlugs: [
      "business",
      "arts",
      "science",
      "education",
      "music",
      "social-sciences",
    ],
    tuitionNote:
      "Tuition is set by this private university. Read the current Burman fee table. Do not use a public-university or third-party average.",
    aidNote:
      "Confirm with Student Aid Alberta whether the Burman program is designated. Private-university awards, denominational support, and transfer credit do not work like public-university aid.",
    campusNote:
      "Residential campus in Lacombe, between Calgary and Edmonton. Expect a small Christian university, not a large urban public campus.",
    internationalNote:
      "International files need a passport copy and an English-proficiency result as well as transcripts. Check IRCC's designated learning institution list before you assume a study permit or PGWP.",
    deadlines: [
      {
        label: "International fall documents",
        when: "10 May 2027",
        detail:
          "Burman asked international applicants, except students from the United States, to have fall documents and financial clearance arranged by 10 May 2027. Apply earlier than that date.",
      },
    ],
  },
  {
    slug: "the-kings-university",
    name: "The King's University",
    short: "King's",
    city: "Edmonton",
    province: "AB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://www.kingsu.ca/",
    applyUrl: "https://www.kingsu.ca/admissions/apply",
    system: "ApplyAlberta",
    systemNote:
      "Private Christian university in Edmonton. King's directs applicants to ApplyAlberta. This is not the University of King's College in Halifax. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "small",
    summary:
      "The King's University is a private Christian university in Edmonton, not the public University of King's College in Nova Scotia. Degrees include three- and four-year bachelor of arts and science programs, a bachelor of commerce, a bachelor of kinesiology, and a two-year bachelor of education after a first degree. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply through ApplyAlberta from the King's admissions page. King's can pull Alberta transcripts; other official transcripts have to be sent to the university. Canadian fall applications open 1 October and winter applications open 1 February. International fall files are due 15 June, and winter files 15 October, with earlier dates if you want the reduced fee King's advertises. The after-degree Bachelor of Education uses rounds on 31 January, 1 April, and 15 June. Transfer credit is a King's decision and can differ from the University of Alberta or Grant MacEwan. Confirm Student Aid Alberta designation and the IRCC list before you plan a loan, a study permit, or a post-graduation work permit.",
    whatTheyWeigh: [
      "High-school or transfer transcripts against the published program requirements",
      "English language proficiency for international applicants",
      "A prior degree and extra documents for the Bachelor of Education",
      "Course-by-course transfer credit, which King's assesses itself",
    ],
    competitiveNote:
      "No acceptance rate is cited. King's may still read a late file, but education rounds and international study-permit timing are the real constraints. A published requirement is a floor, not a guarantee of a seat.",
    programs: [
      "Bachelor of Arts (3-year and 4-year)",
      "Bachelor of Science (3-year and 4-year)",
      "Bachelor of Commerce",
      "Bachelor of Kinesiology",
      "Bachelor of Education (after-degree, elementary and secondary)",
    ],
    fieldSlugs: [
      "arts",
      "social-sciences",
      "science",
      "environment",
      "computer-science",
      "business",
      "kinesiology",
      "education",
      "music",
    ],
    tuitionNote:
      "Private tuition is set by King's. Use the fee table on kingsu.ca. This file does not invent a dollar amount.",
    aidNote:
      "Check Student Aid Alberta and the King's award list. Entrance awards at a private Christian university are not the same as public-university automatic scholarships, and transfer credit can change the cost.",
    supplementary:
      "Bachelor of Education applicants need the prior-degree file King's requests. Environmental studies, computing science, and commerce have subject prerequisites beyond general admission.",
    campusNote:
      "Single campus in southeast Edmonton. Arts majors include English, history, music, politics, psychology, and sociology. Science includes biology, chemistry, computing science, environmental studies, and psychology.",
    internationalNote:
      "International applicants send a passport copy and proof of English proficiency. Apply earlier than the posted deadline if you need a study permit. Confirm DLI and PGWP status on the IRCC list.",
    deadlines: [
      {
        label: "International fall",
        when: "15 June",
        detail:
          "King's publishes 15 June as the fall deadline for international students. A reduced application fee is advertised for files in earlier.",
      },
      {
        label: "Bachelor of Education rounds",
        when: "31 January, 1 April, 15 June",
        detail:
          "After-degree education is read in rounds. The first published date is 31 January.",
      },
      {
        label: "Document deadline, fall",
        when: "30 September",
        detail:
          "King's listed 30 September as the document deadline for fall applicants and 31 January for winter applicants. Do not wait until that date to apply.",
      },
    ],
  },
  {
    slug: "st-marys-university-calgary",
    name: "St. Mary's University",
    short: "St. Mary's Calgary",
    city: "Calgary",
    province: "AB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://stmu.ca/",
    applyUrl: "https://stmu.ca/admission/apply-now/",
    system: "ApplyAlberta",
    systemNote:
      "Private Catholic university in Calgary. Applications go through ApplyAlberta. Do not confuse it with Saint Mary's University in Halifax. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "small",
    summary:
      "St. Mary's University is a private Catholic liberal-arts university in Calgary. It is not Saint Mary's University in Halifax. The main credentials are a bachelor of arts, a bachelor of science, an after-degree bachelor of education, and a master of education in Catholic leadership. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply online through ApplyAlberta from the St. Mary's apply page. Arts, science, open studies, and transfer programs have fall, winter, and spring intakes. For fall 2027, St. Mary's published an international close of 1 May 2027 and a domestic close of 1 August 2027; the education after-degree is fall only and uses its own dates. The Master of Education in Catholic Leadership is a spring intake for applicants who already hold a bachelor of education and teaching experience. Transfer credit is assessed by St. Mary's, including its own transfer and open-studies routes. Confirm Student Aid Alberta designation and the IRCC list. Private-university loans, awards, and visas can differ from the University of Calgary or other public universities.",
    whatTheyWeigh: [
      "High-school, mature, transfer, or post-secondary admission category",
      "Program-specific preparation for arts, science, or education",
      "A completed bachelor's degree for the education after-degree",
      "A Bachelor of Education and teaching experience for the Master of Education",
      "English language proficiency where required",
    ],
    competitiveNote:
      "No acceptance rate is published. St. Mary's is a small liberal-arts campus. Education cohorts and the Catholic-leadership master's are narrower than open bachelor of arts admission. Meeting a general requirement does not reserve a seat.",
    programs: [
      "Bachelor of Arts",
      "Bachelor of Science",
      "Bachelor of Education (after-degree, elementary and secondary)",
      "Master of Education in Catholic Leadership",
    ],
    fieldSlugs: ["arts", "science", "education", "social-sciences"],
    tuitionNote:
      "Tuition is set by this private university. Use the current St. Mary's fee table. Do not copy a Halifax or public-Calgary number.",
    aidNote:
      "Confirm whether the program is designated for Student Aid Alberta. Catholic and institutional awards are separate from public-university aid, and transfer credit can change the length and cost of the degree.",
    supplementary:
      "Arts majors and concentrations include English, history, liberal studies, psychology, and social justice and Catholic studies. Biology is part of the science offering. Management is a minor, not a standalone commerce degree.",
    campusNote:
      "Calgary campus on Bannister Road SE. The university also offers transferable courses across a wide set of liberal-arts disciplines.",
    internationalNote:
      "International closes on the St. Mary's intake table are earlier than domestic closes. Check the IRCC designated learning institution list for this Calgary campus before you rely on a study permit or PGWP.",
    deadlines: [
      {
        label: "Fall 2027 arts and science, international",
        when: "1 May 2027",
        detail:
          "Published international application close for fall 2027 bachelor of arts, bachelor of science, open studies, and transfer programs.",
      },
      {
        label: "Fall 2027 arts and science, domestic",
        when: "1 August 2027",
        detail:
          "Published domestic close for those same fall 2027 programs. Education after-degree dates are separate.",
      },
    ],
  },
  {
    slug: "crandall-university",
    name: "Crandall University",
    short: "Crandall",
    city: "Moncton",
    province: "NB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://www.crandallu.ca/",
    applyUrl: "https://www.crandallu.ca/admissions/apply-now/",
    system: "direct",
    systemNote:
      "Private Christian university. Apply on the Crandall site. New Brunswick has no OUAC-style portal for this university. Transfer credit, student aid, and visa rules can differ from the public universities in the province.",
    size: "small",
    summary:
      "Crandall University is a private Christian liberal-arts university in Moncton. It offers degree programs in arts, science, business administration, education, theology, and management, including a Master of Management. It is not a public university. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply directly on crandallu.ca. There is no provincial application portal. Admission is academic plus a fit with a Christian university; read the current policy rather than assuming a public-university file is enough. The Master of Management is a graduate credential with its own prerequisites. Transfer credit is decided by Crandall and may not match the University of New Brunswick or Université de Moncton. Confirm New Brunswick student-aid designation, and confirm the campus and program on the IRCC list, because private-university loans and visas can differ from public universities.",
    whatTheyWeigh: [
      "High-school or post-secondary transcripts",
      "Program prerequisites in arts, science, business, education, theology, or management",
      "English language proficiency where required",
      "Graduate documents for the Master of Management",
    ],
    competitiveNote:
      "No acceptance rate is published. Crandall is a small campus. Education and graduate management are more document-heavy than general undergraduate admission. A complete public-university-style transcript is not, by itself, a decision.",
    programs: [
      "Arts",
      "Arts and Science",
      "Business Administration",
      "Science",
      "Education",
      "Organizational Management",
      "Theology",
      "Master of Management",
    ],
    fieldSlugs: ["arts", "science", "business", "education", "social-sciences"],
    tuitionNote:
      "Private tuition is set by Crandall. Use the university's own fee table. This file does not quote tuition.",
    aidNote:
      "Ask Crandall and New Brunswick student financial services whether the program is designated for provincial aid. Institutional and church-related awards are separate, and transfer credit can change the cost.",
    campusNote:
      "Campus at 333 Gorge Road, Moncton. Undergraduate study is in person; do not assume a large online catalogue.",
    internationalNote:
      "International applicants should confirm the DLI number and PGWP rules for this private campus on the IRCC list before paying a deposit or applying for a study permit.",
  },
  {
    slug: "booth-university-college",
    name: "Booth University College",
    short: "Booth UC",
    city: "Winnipeg",
    province: "MB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://boothuc.ca/",
    applyUrl: "https://boothuc.ca/",
    system: "direct",
    systemNote:
      "Private Christian university college of The Salvation Army. Apply through Booth, not a Manitoba provincial portal. The exact application form should be taken from the current Booth admissions instructions. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "small",
    summary:
      "Booth University College is a private Christian university college in downtown Winnipeg, connected to The Salvation Army. It grants undergraduate credentials in business, social work, behavioural sciences, psychology, humanities, and Christian studies, plus a Master of Business Administration. It is not a public university. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply directly to Booth. Do not send this application through a public-university portal. Undergraduate degrees include a core curriculum plus a major. Social work has a first-degree route and an after-degree route. The MBA asks for a bachelor's degree, a published GPA floor, a letter of interest, a résumé, recommendations, and an interview for shortlisted applicants. Transfer credit, including the Red River College Polytechnic business-completion route, is an institutional assessment. Confirm Manitoba Student Aid designation and the IRCC list. Student aid and visas at a private university college can differ from the University of Manitoba or the University of Winnipeg.",
    whatTheyWeigh: [
      "High-school graduation or post-secondary study against the program's published rules",
      "English language proficiency where required",
      "A prior degree for the social-work after-degree or the MBA",
      "References, a statement, and an interview for the MBA",
      "Transfer credit or a college pathway where Booth has one",
    ],
    competitiveNote:
      "No acceptance rate is published. Booth is a small urban campus. Social work and the MBA are not open enrolment even if a general undergraduate file looks straightforward.",
    programs: [
      "Bachelor of Business Administration",
      "Associate of Business Administration",
      "Social Work",
      "Social Work – After Degree",
      "Behavioural Sciences",
      "Psychology",
      "English and Film Studies",
      "Community and Urban Transformation",
      "Christian Studies",
      "Religion",
      "Associate of Arts",
      "Master of Business Administration",
    ],
    fieldSlugs: ["business", "social-sciences", "arts", "media", "community"],
    tuitionNote:
      "Tuition is set by Booth University College. Use the current fee table on boothuc.ca. Do not use a public Manitoba university average.",
    aidNote:
      "Confirm with Manitoba Student Aid whether Booth and the specific program are designated. Salvation Army and institutional awards are not public-university aid. Transfer credit can shorten the degree and change the cost.",
    campusNote:
      "Small campus in downtown Winnipeg. Some business students complete a degree after a Red River College Polytechnic credential. Confirm that pathway on the current Booth page.",
    internationalNote:
      "Booth publishes separate international application instructions. Check the IRCC designated learning institution list for this private college before you rely on a study permit or a post-graduation work permit.",
  },
  {
    slug: "yorkville-university",
    name: "Yorkville University",
    short: "Yorkville",
    city: "Fredericton",
    province: "NB",
    sector: "university",
    category: "specialized",
    language: "English",
    governance: "private",
    website: "https://www.yorkvilleu.ca/",
    applyUrl: "https://www.yorkvilleu.ca/",
    system: "direct",
    systemNote:
      "Private university. Apply on the Yorkville site for the specific campus and program. It is not an ApplyAlberta, EducationPlannerBC, or OUAC university. Many programs are online. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "medium",
    summary:
      "Yorkville University is a private university with many online programs and in-person options in Toronto and Vancouver. Provincial consent to offer degrees is held in New Brunswick, Ontario, and British Columbia. The Fredericton listing is the virtual campus used for fully online students. Credentials include the Bachelor of Business Administration, MBA, Bachelor of Interior Design, Bachelor of Creative Arts, counselling degrees, and education master's and graduate certificates. Transfer credit, student aid, and visa rules can differ from public universities. DLI and PGWP status must be checked on the IRCC list for the exact campus and program.",
    admissions:
      "Apply directly to the campus and credential you actually want. Online study through New Brunswick is not the same application, or the same visa outcome, as a Toronto or Vancouver in-person program. Yorkville emphasizes transfer credit and several start dates. Graduate programs publish their own GPA, résumé, and reference rules. Transfer credit can shorten a degree, but Yorkville decides what counts, and that decision can differ from a public university. Do not assume a student loan, a study permit, or a post-graduation work permit. Confirm student-aid designation with the province that will assess you, and confirm the campus and program on the current IRCC designated learning institution list.",
    whatTheyWeigh: [
      "The admission rules of the specific credential and campus",
      "Official transcripts and any transfer-credit evaluation",
      "English language proficiency where required",
      "Graduate documents such as a résumé, statement, and references",
      "Whether the program is online, hybrid, or on campus",
    ],
    competitiveNote:
      "No acceptance rate is published, and a marketing claim is not one. Programs start more than once a year, but a complete file is still program-specific. Online delivery does not make a file eligible for a study permit or a PGWP.",
    programs: [
      "Bachelor of Business Administration",
      "Master of Business Administration",
      "Bachelor of Interior Design",
      "Bachelor of Creative Arts",
      "Master of Arts in Counselling Psychology",
      "Doctor of Counselling and Psychotherapy",
      "Education master's and graduate certificates",
    ],
    fieldSlugs: ["business", "design", "arts", "education", "social-sciences"],
    tuitionNote:
      "Private tuition is charged by program and often by credit. Read the current Yorkville fee table for that campus. This file does not quote a price.",
    aidNote:
      "Student aid for a private, and especially an online, program can be refused even when a public university would qualify. Ask the relevant province and Yorkville before you enrol. Institutional bursaries are not a substitute for a government loan. Transfer credit changes the number of credits you pay for.",
    supplementary:
      "Interior design is a distinct professional degree with a practicum. Counselling and the doctorate have practicum and graduate admissions rules that the BBA does not.",
    campusNote:
      "In-person campuses in Toronto and Vancouver, and a virtual campus in Fredericton for students who are fully online. Confirm which campus is printed on the offer.",
    internationalNote:
      "Yorkville says it is a designated learning institution in Ontario and British Columbia. That sentence is not a substitute for the IRCC list. Fully online study is often ineligible for a study permit, and PGWP rules depend on the campus, full-time status, and how much of the program is in person. Check IRCC before you apply, pay, or plan to stay and work.",
  },
  {
    slug: "university-canada-west",
    name: "University Canada West",
    short: "UCW",
    city: "Vancouver",
    province: "BC",
    sector: "university",
    category: "specialized",
    language: "English",
    governance: "private",
    website: "https://www.ucanwest.ca/",
    applyUrl: "https://www.ucanwest.ca/",
    system: "direct",
    systemNote:
      "Private university in Vancouver. Apply on the UCW site. It does not use EducationPlannerBC. Several intakes run through the year, including online and hybrid delivery. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "medium",
    summary:
      "University Canada West is a private university in Vancouver focused on business and business communication. Degrees offered with provincial consent include an Associate of Arts, a Bachelor of Commerce, a Bachelor of Arts in Business Communication, and an MBA. Study is organized in several terms a year and can be online or hybrid. Transfer credit, student aid, and visa rules can differ from public universities. DLI and PGWP status must be checked on the IRCC list for the specific program.",
    admissions:
      "Apply directly to UCW. Do not file this university through EducationPlannerBC. Fall, winter, spring, and summer intakes each have their own dates, and UCW marks those dates as subject to change. The MBA requires provincial consent for the general degree and for any specialization, so read the current program page rather than an old elective list. Transfer credit is UCW's decision and can differ from UBC, SFU, or a public college. Confirm StudentAid BC designation only for the program you were offered. Confirm the IRCC designated learning institution list before you assume a study permit or a post-graduation work permit. Private and online or hybrid delivery can fail one of those tests even when the university is real.",
    whatTheyWeigh: [
      "Academic preparation for the associate, bachelor's, or MBA",
      "English language proficiency at the level the program publishes",
      "Transcripts for a transfer-credit assessment",
      "The intake you select, and whether it is online or hybrid",
    ],
    competitiveNote:
      "No acceptance rate is published. Multiple intakes are not the same thing as open admission. An associate degree has different PGWP rules from a bachelor's or master's degree, so the credential level matters.",
    programs: [
      "Associate of Arts",
      "Bachelor of Commerce",
      "Bachelor of Arts in Business Communication",
      "Master of Business Administration",
    ],
    fieldSlugs: ["business", "media", "arts"],
    tuitionNote:
      "UCW sets private tuition by program. Use the current table on ucanwest.ca. This file intentionally does not repeat a fee.",
    aidNote:
      "A private university in BC is not automatically designated for StudentAid BC. Confirm the program. Transfer credit and the number of terms you attend will change the cost. Do not treat a public-university aid estimate as if it applies here.",
    campusNote:
      "Vancouver campus, with online and hybrid options. The university publishes separate domestic and international deadline lines for each term.",
    internationalNote:
      "Check the current IRCC DLI list and PGWP rules for University Canada West and for the exact credential. Not every program at a designated institution is PGWP-eligible, and field-of-study or language rules can still apply. Confirm this before you pay a deposit.",
  },
  {
    slug: "pacific-coast-university-for-workplace-health-sciences",
    name: "Pacific Coast University for Workplace Health Sciences",
    short: "PCU-WHS",
    city: "Port Alberni",
    province: "BC",
    sector: "university",
    category: "specialized",
    language: "English",
    governance: "private",
    website: "https://www.pcu-whs.ca/",
    applyUrl: "https://www.pcu-whs.ca/",
    system: "direct",
    systemNote:
      "Private statutory university. Apply through the PCU-WHS site, not EducationPlannerBC. Degree study is online. Transfer credit, student aid, and visa rules can differ from public universities, and in this case the differences are large.",
    size: "small",
    summary:
      "Pacific Coast University for Workplace Health Sciences is a private, statutory, not-for-profit university in Port Alberni, created to grant degrees in workplace health, disability management, and return to work. The degree it offers is the Bachelor of Disability Management. Courses are online. It is not a public university. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply directly through the university's own portal. Intake is continuous: once admitted, you start in a following term. Many students enter year 3 of the 120-credit degree with about 57 to 60 transfer credits from a diploma, associate degree, or other relevant study, or through prior-learning assessment. Students who start the full four-year degree are expected to earn a block of elective credits elsewhere or by PLAR. Transfer credit is therefore the centre of the admission decision, and it will not match a public university's first-year intake. The university has said its exclusively online programs are not eligible for Canada Student Loans or provincial student loans. Confirm that before you enrol. Also confirm IRCC rules: an online-only private program often will not support a study permit or a post-graduation work permit.",
    whatTheyWeigh: [
      "Transcripts and a credit assessment toward the 120-credit degree",
      "Eligibility for direct entry to year 3, if that is the route you want",
      "Prior learning, trades-to-academic, or transfer credit for electives",
      "Readiness to study entirely online",
    ],
    competitiveNote:
      "No acceptance rate is published. Admission is an assessment of credits and fit for a narrow professional degree, not a competition against a high-school average. A scholarship for BC residents, when offered, is not general student aid.",
    programs: [
      "Bachelor of Disability Management",
      "Advanced Certificate in Return to Work",
    ],
    fieldSlugs: ["health"],
    tuitionNote:
      "Tuition is set by PCU-WHS for an online professional degree. Use the current academic calendar or fee page. This file does not quote an amount.",
    aidNote:
      "PCU-WHS has stated that programs offered exclusively online are not eligible for Canada Student Loans or provincial student loans. Confirm that in writing before you enrol. A workforce scholarship, if you qualify, is not the same thing as student aid. Transfer credit and PLAR change how many courses you still pay for.",
    supplementary:
      "A separate PLAR assessment fee can apply when flexible admission uses prior-learning assessment. The degree's own courses are specialized; elective credits are often brought in from another institution.",
    campusNote:
      "The registered campus is 4755 Cherry Creek Road, Port Alberni. Instruction is online, including for students who do not live in Port Alberni.",
    internationalNote:
      "Do not plan on a Canadian study permit or a PGWP for this online private degree unless IRCC's current rules say otherwise. Check the designated learning institution list and the distance-learning rules before you apply.",
  },
  {
    slug: "university-of-niagara-falls-canada",
    name: "University of Niagara Falls Canada",
    short: "UNF",
    city: "Niagara Falls",
    province: "ON",
    sector: "university",
    category: "specialized",
    language: "English",
    governance: "private",
    website: "https://www.unfc.ca/",
    applyUrl: "https://www.unfc.ca/",
    system: "direct",
    systemNote:
      "Private university. Apply on the UNF site. This file does not treat it as an OUAC university. Transfer credit, student aid, and visa rules can differ from Ontario public universities.",
    size: "small",
    summary:
      "University of Niagara Falls Canada is a private university in Niagara Falls, Ontario, that began teaching in 2024. Confirmed credentials include an Honours Bachelor of Science in Biomedical Sciences and an Honours Bachelor of Business Administration. The university also advertises graduate and online programs; use the current site for those names. It is not a public university and it does not grant a Canadian medical degree. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply directly to UNF and match the program name on the current offer. The biomedical degree is a bachelor of science. A pre-med pathway, if you are shown one, continues at a partner medical school outside Canada after further admission there. It is not an Ontario MD. The business degree is an honours bachelor of business administration. Transfer credit is contractual and can differ from an Ontario public university or from an OUAC assessment. Confirm whether the program is designated for OSAP. Confirm the campus and program on the IRCC designated learning institution list before you count on a study permit or a post-graduation work permit.",
    whatTheyWeigh: [
      "Academic preparation for the specific honours bachelor's",
      "English language proficiency where required",
      "Any transfer-credit or pathway conditions printed on the offer",
      "A separate medical-school admission, if a pathway leaves Canada",
    ],
    competitiveNote:
      "No acceptance rate is published. This is a new private university, so program lists and intakes move. A bachelor of science is not a medical-school seat. Read the credential on the offer, not the pathway slogan.",
    programs: [
      "Honours Bachelor of Science in Biomedical Sciences",
      "Honours Bachelor of Business Administration",
    ],
    fieldSlugs: ["science", "health", "business"],
    tuitionNote:
      "Private tuition is set by UNF. Use the current fee table on unfc.ca. This file does not quote tuition.",
    aidNote:
      "OSAP designation is program-specific and is not guaranteed because a school uses the word university. Confirm it for the credential you were offered. Transfer credit and pathway arrangements can also change what you pay, and they are not public-university aid.",
    supplementary:
      "If a pre-med pathway is still offered, the medical degree is awarded by the partner school, not by UNF, and only if that school admits you.",
    campusNote:
      "Campus in Niagara Falls, Ontario. Confirm whether your intake is on campus or online. The university advertises more programs than the two degrees named here; verify any graduate program on the live site.",
    internationalNote:
      "Treat DLI and PGWP status as something you must check on the current IRCC list. A new private university can be designated for some programs and not for others, and rules change. Do not rely on a recruiter's summary.",
  },
  {
    slug: "international-business-university",
    name: "International Business University",
    short: "IBU",
    city: "Toronto",
    province: "ON",
    sector: "university",
    category: "specialized",
    language: "English",
    governance: "private",
    website: "https://www.ibu.ca/",
    applyUrl: "https://www.ibu.ca/admission/",
    system: "direct",
    systemNote:
      "Private university. IBU's admissions page says domestic and international applicants apply directly on its own form. It is not an OUAC application. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "small",
    summary:
      "International Business University is a private university in downtown Toronto, with a small Ottawa campus, authorized by Ontario to grant degrees. It teaches business degrees, including an honours Bachelor of Commerce in international management and technology, MBA pathways, and a Master of Science in applied artificial intelligence. It is not a public university. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply on the IBU admissions form for the exact bachelor's or master's program. IBU says applicants, including current Ontario university graduates and out-of-province students, apply directly rather than through a provincial undergraduate portal. Transfer credit is evaluated by IBU and can be substantial, which also means it can be refused. That assessment is not the same as a public university's transfer guide. Confirm OSAP designation for the specific credential. Confirm the campus and program on the IRCC designated learning institution list before you rely on a study permit or a post-graduation work permit.",
    whatTheyWeigh: [
      "The published academic requirements for the BCom or the graduate program",
      "Transcripts for a transfer-credit evaluation",
      "English language proficiency where required",
      "Graduate-only documents for MBA and MSc pathways",
    ],
    competitiveNote:
      "No acceptance rate is published. IBU is a specialized business university, not a general arts and science campus. Several MBA titles are advertised; the name on the offer is the program you are admitted to.",
    programs: [
      "Bachelor of Commerce (Honours) in International Management and Technology",
      "MBA in Technology, Innovation, and Entrepreneurship",
      "Master of Science in Applied Artificial Intelligence",
    ],
    fieldSlugs: ["business", "computer-science"],
    tuitionNote:
      "Tuition is set by this private university and can differ by program. Use the current IBU fee table. This file does not quote a number.",
    aidNote:
      "Confirm OSAP, or the aid program in your province, for this private university and for the credential you were offered. Transfer credit may reduce the number of courses you take, but it is not a grant. Public-university aid calculators will not price this file correctly.",
    campusNote:
      "Main campus in downtown Toronto, with a smaller Ottawa location. Confirm which campus is attached to your offer.",
    internationalNote:
      "Check the IRCC DLI list for International Business University and for the program city before you apply for a study permit. PGWP eligibility is not automatic for a private university and must be checked on the current IRCC rules.",
  },
  {
    slug: "providence-university-college",
    name: "Providence University College",
    short: "Providence",
    city: "Otterburne",
    province: "MB",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://www.prov.ca/",
    applyUrl:
      "https://www.prov.ca/admissions/applying-to-providence/otterburne-campus-admissions/",
    system: "direct",
    systemNote:
      "Private Christian university college. Apply on the Providence site for the Otterburne campus. There is no provincial portal. Transfer credit, student aid, and visa rules can differ from public universities. Theological seminary programs are a separate stream.",
    size: "small",
    summary:
      "Providence University College is a private Christian university college in Otterburne, Manitoba, south of Winnipeg. University-college degrees include aviation, biology, business, psychology, health science, humanities, education leadership, and a master of management. TESOL programs were paused for 2026-27. It is not a public university. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply directly and create a Providence applicant profile. You may apply during Grade 12 or as a transfer student. Manitoba applicants are asked for a high-school diploma with a published minimum average of 70 percent and 70 percent in English, using university-preparatory courses. Ontario applicants are asked for an OSSD with six Grade 12 U or M courses, including English, at a 70 percent average. Those figures are published minimums, not acceptance rates. The form asks for a reference. Aviation pairs Providence coursework with flight training at Harv's Air, so that route has extra licensing steps. Transfer credit is assessed by Providence and can differ from the University of Manitoba. Confirm Manitoba Student Aid designation and the IRCC list before you rely on a loan, a study permit, or a PGWP.",
    whatTheyWeigh: [
      "High-school courses and the published minimum average for your province",
      "A reference who has known you for at least three years",
      "Program fit, including science prerequisites or aviation licensing",
      "Official transcripts sent to Providence",
      "Transfer credit if you already studied elsewhere",
    ],
    competitiveNote:
      "No acceptance rate is published. The 70 percent figure is a minimum for many high-school applicants. Aviation, education leadership, and the master of management are narrower than a general bachelor of arts. Paused TESOL programs should not be treated as open.",
    programs: [
      "Aviation",
      "Biblical Studies",
      "Biology-Psychology",
      "Business Administration",
      "Church Ministries",
      "Criminal Justice",
      "Educational Leadership",
      "General Biology",
      "Health Science",
      "Humanities",
      "Interdisciplinary Studies",
      "Psychology",
      "Social Science",
      "Sociology",
      "Master of Management",
    ],
    fieldSlugs: [
      "aviation",
      "arts",
      "science",
      "business",
      "health",
      "education",
      "social-sciences",
    ],
    tuitionNote:
      "Private tuition is set by Providence. Flight training, if you take aviation, is an additional cost arranged with the flight school. Use the current Providence fee table rather than a public-university estimate.",
    aidNote:
      "Confirm Manitoba Student Aid designation for the Otterburne program. Institutional awards and on-campus housing support are not the same as public-university aid. Transfer credit and external flight costs both change what you pay.",
    supplementary:
      "Providence's early application date for awards is 1 January. Official transcripts are due by 15 August. Do not apply to TESOL or TTESOL for 2026-27 unless the university reopens them.",
    campusNote:
      "Residential campus in Otterburne. Aviation students also train at Harv's Air. Seminary study is part of the same institution but not the same application as every university-college major.",
    internationalNote:
      "International admission follows the same direct application, with earlier planning for a study permit. Check the IRCC list for this private campus and program. A flight-training component can have separate licensing and visa implications.",
    deadlines: [
      {
        label: "Early application",
        when: "1 January",
        detail:
          "Providence calls 1 January its early-bird application date. You can still apply later in Grade 12, but award timing may change.",
      },
      {
        label: "Final transcripts",
        when: "15 August",
        detail:
          "Official high-school or post-secondary transcripts must reach Providence by 15 August.",
      },
    ],
  },
  {
    slug: "briercrest-college-and-seminary",
    name: "Briercrest College and Seminary",
    short: "Briercrest",
    city: "Caronport",
    province: "SK",
    sector: "university",
    category: "undergraduate",
    language: "English",
    governance: "private",
    website: "https://www.briercrest.ca/",
    applyUrl: "https://www.briercrest.ca/",
    system: "direct",
    systemNote:
      "Private Christian college and seminary, chartered in Saskatchewan to grant degrees. Apply on the Briercrest site. It is not part of a provincial university portal. Transfer credit, student aid, and visa rules can differ from public universities.",
    size: "small",
    summary:
      "Briercrest College and Seminary is a private Christian degree-granting institution in Caronport, Saskatchewan. The province charters it to grant degrees, and current authorized bachelor of arts programs include biblical studies, business administration, psychology, and applied linguistics for TESOL. Seminary master's programs are a separate graduate stream. The humanities bachelor's is not listed here because new entry was suspended and that authorization window ran through 30 June 2026. Transfer credit, student aid, and visa rules can differ from public universities.",
    admissions:
      "Apply directly to Briercrest College or to the seminary, depending on the credential. This is not a University of Saskatchewan or University of Regina application, even where an affiliation or transfer arrangement exists. Admission uses the academic rules in the current calendar. Transfer credit is Briercrest's assessment and can differ from a public Saskatchewan university. Confirm Saskatchewan student-aid designation for the specific credential. Confirm the IRCC designated learning institution list before you plan a study permit or a post-graduation work permit. Do not apply to the humanities degree unless Briercrest has reopened it.",
    whatTheyWeigh: [
      "High-school or post-secondary transcripts for the bachelor of arts",
      "A prior degree and seminary prerequisites for master's study",
      "English language proficiency where required",
      "Transfer credit evaluated by Briercrest",
      "Fit with a Christian college and seminary",
    ],
    competitiveNote:
      "No acceptance rate is published. Briercrest is a small residential campus. Program authorization is specific: psychology, biblical studies, business, and TESOL should not be treated as a blanket approval of every older major.",
    programs: [
      "Bachelor of Arts in Biblical Studies",
      "Bachelor of Arts in Business Administration",
      "Bachelor of Arts in Psychology",
      "Bachelor of Arts in Applied Linguistics (TESOL)",
      "Seminary master's degrees",
    ],
    fieldSlugs: ["arts", "business", "social-sciences", "education"],
    tuitionNote:
      "Tuition is set by this private college and seminary. Use the current Briercrest fee table. This file does not quote tuition.",
    aidNote:
      "Ask Briercrest and Saskatchewan student aid whether the college or seminary credential is designated. Church support and institutional awards are separate from public-university aid. Transfer credit can change the number of courses you pay for.",
    supplementary:
      "College degrees and seminary degrees may be issued under different institutional names on the parchment. Confirm which school is granting the credential you want.",
    campusNote:
      "Campus in Caronport, between Moose Jaw and Regina. College and seminary share the site but have different academic calendars.",
    internationalNote:
      "Check the IRCC list for Briercrest before you apply for a study permit. A private Christian college is not in the same visa category as a large public university, even when the degree is authorized by the province.",
  },
];
