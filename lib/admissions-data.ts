/**
 * Static admission data for the 14 B.Ed degree-subject pages (10 teaching subjects)
 * offered at JKKN College of Education.
 *
 * Used by /admission/[course]/page.tsx (course-wise admission pages).
 *
 * Common admission fields (timeline, documents, scholarships, application steps)
 * are kept as shared constants to avoid duplication; course-specific fields
 * (eligibility nuances, career outcomes, USPs, FAQs) live per course.
 */

export interface FeeBreakdown {
  label: string;
  amount: string;
  note?: string;
}

export interface TimelineEvent {
  phase: string;
  date: string;
  status: 'upcoming' | 'active' | 'closed';
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CourseAdmission {
  slug: string;
  name: string;            // Short subject name e.g. "Tamil"
  fullName: string;        // "B.Ed Tamil"
  longName: string;        // "Bachelor of Education in Tamil"
  tagline: string;
  heroDescription: string;
  iconLetter: string;
  bgImage?: string;

  // Core stats
  duration: string;
  durationDetail: string;
  totalSeats: number;
  semesters: number;
  mode: string;
  affiliation: string;
  approval: string;
  medium: string;

  // Eligibility
  eligibilityHeadline: string;
  eligibilityCriteria: {
    title: string;
    detail: string;
  }[];
  subjectRequirement: string;

  // Career
  careerRoles: string[];

  topRecruiters: string[];

  // Optional links to the other pages about this subject (GL6-381).
  relatedLinks?: { href: string; label: string }[];

  // USPs
  whyChooseThis: {
    title: string;
    description: string;
  }[];

  // FAQs course-specific
  faqs: FAQItem[];
}

// ─────────── Shared admission constants ───────────

// FEE STRUCTURE - only ONE number survives here, and it is the only one with a source.
//
// CORRECTED 2026-08-27 after the user named the authoritative document: the JKKN course fee
// sheet. Its Education row reads "EDUCATION B.ED - 35000" - the dash is the GQ column, 35000 is
// the MQ column. Tuition is therefore 35,000 and it stays.
//
// FIVE OTHER FIGURES WERE REMOVED, all of which rendered live on 14 /admissions/<subject> pages:
//   University Registration Fee  2,500          not in the fee sheet, no source anywhere
//   Examination Fee              3,000/semester not in the fee sheet, no source anywhere
//   Caution Deposit              5,000          not in the fee sheet, no source anywhere
//   Transport Fee                15,000-25,000  not in the fee sheet, no source anywhere
//   Hostel Fee                   45,000/year    not in the fee sheet AND CONTRADICTED by our own
//                                               hostel record, which puts Education at 65,000
//                                               classic mess or 80,000 premium - so the page was
//                                               understating a real cost by 20,000 to 35,000
//
// The user's instruction was explicit: what is not in that sheet does not go on the page. The
// rows below still answer the question - they name who sets each charge and tell the reader to
// ask - they just stop inventing the amount. A wrong fee is worse than no fee, because a parent
// budgets on it and finds out at the counter.
//
// 2026-12-04: the hostel and bus rows now carry amounts, because they are sourced: the user confirmed
// the hostel room and mess fees for ALL JKKN colleges on 2026-12-03 (MyJKKN Campus Living > Fee Config),
// and the same figures plus the Rs 5,500 bus fee are live on https://www.jkkn.ac.in/fee-structure
// (read 2026-12-04). The other three removed figures stay removed.
/** Fees stay labelled 2026-27 until the college announces the next ones (2026-12-23). */
export const NEXT_YEAR_FEE_NOTE = 'Fees for 2027-28 will be added here when they are announced.';

export const FEE_STRUCTURE: FeeBreakdown[] = [
  {
    label: 'Tuition Fee (per year)',
    amount: '₹35,000',
    note: 'Management quota, as published in the JKKN course fee structure',
  },
  {
    label: 'University Examination Fee',
    amount: 'Set by TNTEU',
    note: 'Charged by the university, not by the college. Current figures are on the TNTEU exam fees page',
  },
  {
    label: 'Hostel (Optional)',
    amount: '₹27,500 - ₹72,500 a year',
    note: 'Room, by room type. Mess is separate: ₹42,500 or ₹62,500 a year. The same for girls and boys',
  },
  {
    label: 'Transport (Optional)',
    amount: '₹5,500 a year',
    note: 'College bus, the same on every route. Ask the admission office for your stop',
  },
];

// ADMISSION SEQUENCE - deliberately carries NO calendar date.
//
// Until 2026-08-25 this array published six invented dates across 15 live URLs, including
// "Application Deadline: June 30, 2026" still flagged upcoming almost two months after that
// date had passed, and "Application Opens: March 2026" flagged `active`, which renders a
// green LIVE badge. Tamil Nadu B.Ed dates are set by the state, not by this college, and no
// verified 2026-27 date exists in our own records - config/admission-windows.json in the SEO
// project carries "verified": false and states that no such date may be published, quoted to
// a parent, or written into a page.
//
// The `date` field therefore names WHO announces that step, never WHEN. If a verified date
// ever arrives from the admission office or an official notification, it goes here with its
// source recorded in the same commit - never as a guess, never as a "typical year".
//
// CORRECTION 2026-08-25, same day, hours after the first version shipped. The first version
// of this array credited TNGASA with announcing B.Ed dates. THAT WAS WRONG and it was live on
// 15 URLs for about an hour. tngasa.in was read directly and it is the Tamil Nadu Government
// ARTS AND SCIENCE Colleges Admissions portal - "a unified portal ... for one or more colleges
// among the 181 Government Arts and Science Colleges in Tamil Nadu". Its three registration
// links are UG, PG and M.Ed. There is no B.Ed route on it. The Government of Tamil Nadu runs
// B.Ed admission on a SEPARATE portal, tnbed.co.in, whose 2026 dashboard is headed "GOVERNMENT
// OF TAMIL NADU / TAMIL NADU B.ED ADMISSION 2026". Never name an authority on a page without
// opening its own site first.
export const ADMISSION_TIMELINE: TimelineEvent[] = [
  {
    phase: 'Application Opens',
    date: 'Announced by the state',
    status: 'upcoming',
    description:
      'Government and government-aided colleges of education open through the Tamil Nadu B.Ed admission portal. JKKN admission for 2026-27 is closed; enquire below for 2027-28.',
  },
  {
    phase: 'Application Deadline',
    date: 'Announced by the state',
    status: 'upcoming',
    description:
      'The state notification carries the last date. Call our admission office for the current cut-off on self-financing seats.',
  },
  {
    phase: 'Document Verification',
    date: 'After you apply',
    status: 'upcoming',
    description:
      'Original certificates are verified at the college admission office once your application is submitted.',
  },
  {
    phase: 'Counselling & Seat Allotment',
    date: 'Announced by the state',
    status: 'upcoming',
    description:
      'Merit-based counselling for the state route. Specialization preference is confirmed at this stage.',
  },
  {
    phase: 'Admission Confirmation',
    date: 'After seat allotment',
    status: 'upcoming',
    description: 'Fee payment and seat confirmation, followed by the welcome induction programme.',
  },
  {
    phase: 'Classes Commence',
    date: 'Per the TNTEU academic calendar',
    status: 'upcoming',
    description:
      'The academic year begins on the calendar published by Tamil Nadu Teachers Education University.',
  },
];

// Where the real dates are published. Every entry was opened and read on 2026-08-25, not
// assumed from its name - see the CORRECTION note above for why that rule now exists here.
export const ADMISSION_DATE_SOURCES = [
  {
    label: 'Tamil Nadu B.Ed admission - the state portal (2026-27 cycle)',
    href: 'https://bed26status.tnbed.co.in/',
    note: 'Government of Tamil Nadu. Application status, counselling and grievance for the state route.',
  },
  {
    label: 'TNTEU - the university that awards the degree',
    href: 'https://tnteu.ac.in/',
    note: 'Tamil Nadu Teachers Education University. Academic calendar and examination schedule.',
  },
];

export const DOCUMENTS_REQUIRED = [
  '10th Standard mark sheet & certificate',
  '12th Standard / HSC mark sheet & certificate',
  'Graduation degree certificate (Provisional / Original)',
  'All semester/year mark sheets of Bachelor’s degree',
  'Transfer Certificate (TC) from last institution attended',
  'Conduct Certificate from previous college',
  'Community / Caste Certificate (for reserved categories)',
  'Income Certificate (for scholarship applicants)',
  'Aadhaar Card (mandatory) & PAN Card (optional)',
  'Migration Certificate (if from another university)',
  '4 recent passport-size colour photographs',
  'Medical Fitness Certificate from registered practitioner',
];

export const APPLICATION_STEPS = [
  {
    step: 1,
    title: 'Online Application',
    description: 'Visit our admission portal and complete the online application form with personal, academic, and contact details.',
  },
  {
    step: 2,
    title: 'Upload Documents',
    description: 'Scan and upload your 10th, 12th, and graduation mark sheets, photograph, signature, and ID proof.',
  },
  {
    step: 3,
    title: 'Pay Application Fee',
    description: 'Pay the non-refundable application fee online (UPI, Net Banking, Debit/Credit Card).',
  },
  {
    step: 4,
    title: 'Counselling Call',
    description: 'Shortlisted candidates receive a counselling call. Choose your B.Ed specialization based on merit & availability.',
  },
  {
    step: 5,
    title: 'Document Verification',
    description: 'Visit campus with originals on the scheduled date for verification by the admission committee.',
  },
  {
    step: 6,
    title: 'Fee Payment & Joining',
    description: 'Pay the first semester fee, collect ID card, and join the academic year induction programme.',
  },
];

export const SCHOLARSHIPS = [
  {
    name: 'Post Matric Scholarship (PMSS)',
    eligibility: 'SC / SCA / ST / BC-CC candidates, government quota',
    benefit: 'Amount is set by the Tamil Nadu government and changes each year - see the scholarships page',
  },
  {
    name: 'Maintenance Scholarship',
    eligibility: 'SC / SCA / ST / BC-CC candidates, management quota',
    benefit: 'Amount is set by the Tamil Nadu government and changes each year - see the scholarships page',
  },
  {
    name: 'JKKN Trust Scholarship (Merit Based)',
    eligibility: 'BC / MBC / DNC / BCM candidates, management or government quota',
    benefit: 'Awarded on merit - current figures are on the scholarships page',
  },
  {
    name: 'All Community Scholarship',
    eligibility: 'Students from Government or Government-Aided schools, Classes 6-12',
    benefit: 'Monthly support - current figure is on the scholarships page',
  },
];

// GL6-378, 2026-10-01: the list carried percentage weightages (degree 50%, 12th 20%, 10th 10%,
// counselling interaction 20%) that no document on this site or any official source supports. They
// were removed by the user's decision; only criteria that NCTE Regulations 2014 Appendix-4 and the
// state reservation rules state are kept.
// 2026-10-29: the marks line now follows G.O.(D) No.144 (18.06.2026), which sets community-wise minimums
// for self-financing colleges too, and selection is merit-only (no entrance test).
export const SELECTION_CRITERIA = [
  'Minimum marks by community: 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC), 40% (SC/SC(A)/ST); a P.G. with 50% for Economics, Commerce and Political Science',
  'Selection is on merit from your degree marks, with weightage for higher degrees - there is no entrance test',
  'Your degree subject decides the B.Ed teaching subject you can take',
  'Category & community-based reservation as per TN Govt. norms',
];

// Sources, all re-checked 2026-09-16 against documents this site itself publishes:
//  - NCTE continuation-of-recognition order (public/pdf/NCTE-Approval.pdf): B.Ed recognised
//    from academic session 2016-17 for "2 basic units of 100 students" annual intake.
//  - TNTEU faculty return (public/pdf/Faculty-Details.pdf): 16 staff listed.
//  - 10 teaching subjects: the TNTEU faculty return (public/pdf/Faculty-Details.pdf) and the enquiry
//    form's CRM programme list; the 14 pages are degree subjects (G.O.(D) No.144, 18-06-2026).
// Removed for having no source at all: '98%' Placement Rate, '5000+' Successful Alumni
// Educators. Removed as refuted by the NCTE order: '700+' B.Ed Seats per Year (sanctioned
// intake is 100, a 7x overstatement) and '36+' Years of Educational Excellence (this college
// dates from 2016; 1952 belongs to the trust, not to it). '50+' Experienced Faculty is
// refuted by the college's own TNTEU return, which lists 16.
// 2026-10-29: '2016 NCTE Recognised Since' -> TNTEU college code 36108 (TNTEU affiliated-colleges list).
// The NCTE list types the 2016 order 'Revised Recognition', so the first recognition year is not proven.
// Do not add a figure back here without a document that states it.
export const TRUST_SIGNALS = [
  { metric: '36108', label: 'TNTEU College Code' },
  { metric: '100', label: 'NCTE Sanctioned Intake per Year' },
  { metric: '10', label: 'B.Ed Teaching Subjects' },
  { metric: '16', label: 'Faculty and Staff' },
];

// ─────────── Per-course admission data ───────────

export const ADMISSIONS_DATA: Record<string, CourseAdmission> = {
  tamil: {
    slug: 'tamil',
    name: 'Tamil',
    fullName: 'B.Ed Tamil',
    longName: 'Bachelor of Education in Tamil',
    tagline: 'Preserve Tamil heritage — shape the next generation of language educators',
    heroDescription: 'Become a passionate Tamil language teacher with deep classical literature knowledge and modern pedagogical skills. Our 2-year NCTE-recognised programme combines Sangam-era classics, contemporary Tamil literature, and innovative teaching methodologies.',
    iconLetter: 'த',
    duration: '2 Years',
    durationDetail: '4 semesters of integrated theory, practicum & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'Tamil & English',
    eligibilityHeadline: 'U.G. degree with Tamil as the main (Part-III) subject',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.A. / B.Litt Tamil, i.e. a U.G. degree with Tamil as the main (Part-III) subject. A P.G. in Tamil with at least 50% also qualifies. Tamil studied only as the Part-I language does not count.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Language Proficiency', detail: 'Fluency in Tamil (reading, writing, speaking) is mandatory. English working knowledge preferred.' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government norms for OC, BC, BC(M), MBC/DNC, SC, SC(A) and ST communities, plus 5% of seats for differently abled candidates.' },
    ],
    subjectRequirement: 'Tamil as the main (Part-III) subject of your U.G. degree',
    careerRoles: [
      'Tamil Language Teacher (State Board / Matric / CBSE)',
      'Higher Secondary Tamil Lecturer',
      'Tamil Content Writer & Editor',
      'Translator (Tamil ⇄ English)',
      'TET / TRB Government School Teacher',
      'Tamil Curriculum Developer',
      'Tamil Educational Content Creator (Digital)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Sangam to Modern Tamil', description: 'Comprehensive coverage from Tholkappiyam to contemporary Tamil literature.' },
      { title: 'Native Tamil Faculty', description: 'Learn from PhD-qualified Tamil scholars with 15+ years of teaching experience.' },
      { title: 'Cultural Immersion', description: 'Visits to Tamil heritage sites — Madurai, Thanjavur, Mahabalipuram included in curriculum.' },
      { title: 'Digital Tamil Pedagogy', description: 'Modern tools — Tamil typing, e-learning content creation, digital classroom strategies.' },
      { title: 'Govt. Teacher Coaching', description: 'Free TET / TRB coaching included as part of placement support.' },
    ],
    faqs: [
      { question: 'Can I apply for B.Ed Tamil if I have BA English with Tamil as second language?', answer: 'No. The 2026-27 Tamil Nadu guidelines count only the main (Part-III) subjects of your U.G. degree, so Tamil studied as the Part-I language does not qualify. A B.A. English graduate can apply for B.Ed English instead.' },
      { question: 'Is the Tamil B.Ed recognized for TET / TRB exams?', answer: 'Absolutely. Our B.Ed Tamil is NCTE-recognised and TNTEU-affiliated, fully eligible for TET, TRB-PG, and TRB-TGT examinations.' },
      { question: 'Do I need to know Sangam Tamil to apply?', answer: 'No prior expertise required. The curriculum builds up from Sangam classics to modern Tamil systematically with expert guidance.' },
      { question: 'Are there opportunities to teach Tamil abroad after B.Ed?', answer: 'Yes — Singapore, Malaysia, Sri Lanka, and Gulf countries actively recruit Tamil-medium teachers.' },
    ],
  },

  english: {
    slug: 'english',
    name: 'English',
    fullName: 'B.Ed English',
    longName: 'Bachelor of Education in English',
    tagline: 'Master English Language Teaching with global pedagogical standards',
    heroDescription: 'Train as an English language educator equipped with Communicative Language Teaching (CLT), Task-Based Learning, and digital pedagogy. Our programme blends literary analysis with practical ELT methodologies aligned to NEP 2020.',
    iconLetter: 'E',
    duration: '2 Years',
    durationDetail: '4 semesters with intensive ELT methodology training',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English',
    eligibilityHeadline: 'U.G. degree with English as the main (Part-III) subject',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.A. English Literature / B.A. English Language, i.e. a U.G. degree with English as the main (Part-III) subject. A P.G. in English with at least 50% also qualifies. English studied only as the Part-II language does not count.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Language Proficiency', detail: 'Demonstrated proficiency in written and spoken English. IELTS/TOEFL scores accepted as additional credential (optional).' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government reservation policy.' },
    ],
    subjectRequirement: 'English as the main (Part-III) subject of your U.G. degree',
    careerRoles: [
      'English Teacher (CBSE/ICSE/State Board)',
      'IELTS / TOEFL Instructor',
      'Spoken English Trainer',
      'Content Developer (EdTech)',
      'Corporate Soft Skills Trainer',
      'English Language Examiner',
      'Educational Editor / Proofreader',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Modern ELT Methodology', description: 'Communicative language teaching, phonetics and classroom language pedagogy as per the TNTEU B.Ed syllabus.' },
      { title: 'Phonetics & Pronunciation Lab', description: 'State-of-the-art language lab with audio-visual phonetics training.' },
      { title: 'Literature & Linguistics Balance', description: 'Equal focus on literary appreciation and linguistic theory for well-rounded teaching.' },
      { title: 'International Placement', description: 'Tie-ups with international schools in Middle East and South-East Asia.' },
      { title: 'Communication Skills Coaching', description: 'Personality development, public speaking, and interview prep included.' },
    ],
    faqs: [
      { question: 'Is English literature background mandatory for B.Ed English?', answer: 'You need English as the main (Part-III) subject of your U.G. degree; English studied only as the Part-II language does not count. A literature or a language stream both qualify when English is the major.' },
      { question: 'Will I get IELTS/TOEFL training as part of the course?', answer: 'Yes, free IELTS preparation modules are included in the placement training programme during the final semester.' },
      { question: 'Can I teach in international schools after B.Ed English?', answer: 'Definitely. Our English B.Ed graduates are placed in CBSE, ICSE, IB schools in India and abroad.' },
      { question: 'What is the medium of instruction for B.Ed English?', answer: 'Entirely English. All theory papers, discussions, and submissions are in English to ensure native fluency.' },
    ],
  },

  maths: {
    slug: 'maths',
    name: 'Mathematics',
    fullName: 'B.Ed Mathematics',
    longName: 'Bachelor of Education in Mathematics',
    tagline: 'Transform numbers into life skills — become a problem-solving mentor',
    heroDescription: 'Equip yourself to teach mathematics with activity-based learning, problem-solving pedagogy, and conceptual clarity. Curriculum aligned to NCERT, NCF 2023, and NEP 2020 with focus on demystifying math for school students.',
    iconLetter: '∑',
    duration: '2 Years',
    durationDetail: '4 semesters with mathematical pedagogy, lab work & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'U.G. degree in Mathematics or Applied Mathematics, or a B.E./B.Tech',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc / B.A. Mathematics or Applied Mathematics (Mathematics as the main Part-III subject). B.E./B.Tech graduates of any branch can also choose Mathematics; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Mathematics or Applied Mathematics as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government reservation policy applies.' },
    ],
    subjectRequirement: 'Mathematics / Applied Mathematics as U.G. major, or any B.E./B.Tech (55%)',
    careerRoles: [
      'Mathematics Teacher (CBSE/ICSE/State Board)',
      'Higher Secondary Maths Lecturer',
      'Math Olympiad Coach',
      'JEE / NEET Foundation Trainer',
      'EdTech Math Content Creator',
      'Quantitative Aptitude Trainer',
      'Curriculum Designer (STEM)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Math Pedagogy Lab', description: 'Dedicated lab with manipulatives, GeoGebra, and digital math teaching tools.' },
      { title: 'Olympiad-Level Mentoring', description: 'Faculty includes RMO/INMO trainers — learn to teach beyond textbooks.' },
      { title: 'STEM Integration', description: 'Cross-disciplinary modules linking math with science, coding, and real-world problems.' },
      { title: 'High Demand & Salary', description: 'Math teachers command 20-30% higher salaries than average school teaching roles.' },
      { title: 'EdTech-Ready Skills', description: 'Training in video lesson creation, interactive whiteboards, and online math platforms.' },
    ],
    faqs: [
      { question: 'I have a B.Tech / B.E. — am I eligible for B.Ed Mathematics?', answer: 'Yes. The 2026-27 Tamil Nadu guidelines let B.E./B.Tech graduates of any branch take Mathematics or Physical Science with at least 55% marks. Only 5% of the seats in each of these subjects are for engineering graduates.' },
      { question: 'Will this help me become an IIT-JEE coach?', answer: 'Yes. Competitive-exam coaching institutes recruit subject teachers, and our placement cell shares openings with graduates. Selection is by each institute’s own process.' },
      { question: 'Is BCA accepted as eligibility for B.Ed Maths?', answer: 'No. The guidelines list BCA (Computer Application) for B.Ed Computer Science, not Mathematics. For Mathematics you need a U.G. degree in Mathematics or Applied Mathematics, or a B.E./B.Tech.' },
      { question: 'Do you cover digital math teaching tools like GeoGebra?', answer: 'Absolutely. GeoGebra, Desmos, and other digital math platforms are integrated throughout the curriculum.' },
    ],
  },

  physics: {
    slug: 'physics',
    name: 'Physics',
    fullName: 'B.Ed Physics',
    longName: 'Bachelor of Education in Physics',
    tagline: 'Spark curiosity, ignite scientific minds through experimental teaching',
    heroDescription: 'Train as a Physics educator with hands-on lab pedagogy, demonstration-based teaching, and inquiry-driven learning. Curriculum includes mechanics, optics, electromagnetism, modern physics — all linked to school-level teaching strategies.',
    iconLetter: 'Φ',
    duration: '2 Years',
    durationDetail: '4 semesters with extensive lab experiments & teaching practice',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'U.G. degree in Physics or an equivalent subject, or a B.E./B.Tech',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc Physics, or a U.G. degree in Applied / Theoretical Physics, Geo-Physics, Bio-Physics or Electronics. B.E./B.Tech graduates of any branch can also choose Physical Science; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Physics or one of the equivalent subjects above as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government policy.' },
    ],
    subjectRequirement: 'Physics or a listed equivalent as U.G. major, or any B.E./B.Tech (55%)',
    careerRoles: [
      'Physics Teacher (CBSE/ICSE/State)',
      'Higher Secondary Physics Lecturer',
      'JEE / NEET Physics Coach',
      'STEM Lab Coordinator',
      'EdTech Physics Content Creator',
      'Science Curriculum Developer',
      'Physics Demonstrator (Research Labs)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Modern Physics Lab', description: 'Well-equipped lab with optics, mechanics, electronics & spectroscopy setups.' },
      { title: 'Demonstration Pedagogy', description: 'Train in 100+ low-cost physics demonstrations using household materials.' },
      { title: 'Inquiry-Based Learning', description: 'NEP 2020 aligned methods — moving beyond rote to discovery learning.' },
      { title: 'Entrance Exam Coaching Path', description: 'Strong pipeline to JEE / NEET coaching institutes nationwide.' },
      { title: 'Research-Linked Teaching', description: 'Optional research projects with collaborating engineering colleges.' },
    ],
    faqs: [
      { question: 'I have a B.Sc Computer Science with Physics ancillary — am I eligible?', answer: 'Not for Physics. The guidelines ask for a U.G. degree with Physics or an equivalent subject as the major. A B.Sc Computer Science graduate can apply for B.Ed Computer Science instead.' },
      { question: 'Do you have a well-equipped physics lab?', answer: 'Yes — our lab has equipment for mechanics, optics, electricity, magnetism, modern physics, and electronics demonstrations.' },
      { question: 'Can I become a NEET/JEE physics coach after this?', answer: 'Yes. A B.Ed in Physics is a recognised teaching qualification, and competitive-exam coaching institutes recruit subject teachers. Recruitment is by the institute’s own selection process.' },
      { question: 'Are research opportunities available during the course?', answer: 'Yes, students can opt for mini-research projects with our partner engineering institutions in Year 2.' },
    ],
  },

  chemistry: {
    slug: 'chemistry',
    name: 'Chemistry',
    fullName: 'B.Ed Chemistry',
    longName: 'Bachelor of Education in Chemistry',
    tagline: 'From molecules to medicines — teach chemistry that matters',
    heroDescription: 'Become a Chemistry educator skilled in lab-based learning, real-world applications, and inquiry pedagogy. Curriculum covers organic, inorganic, physical chemistry with strong emphasis on safe, engaging classroom experiments.',
    iconLetter: '⚗',
    duration: '2 Years',
    durationDetail: '4 semesters with extensive practical chemistry training',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'U.G. degree in Chemistry or Applied Chemistry, or a B.E./B.Tech',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc Chemistry or Applied Chemistry (Chemistry as the main Part-III subject). B.E./B.Tech graduates of any branch can also choose Physical Science; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Chemistry or Applied Chemistry as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government norms.' },
    ],
    subjectRequirement: 'Chemistry / Applied Chemistry as U.G. major, or any B.E./B.Tech (55%)',
    careerRoles: [
      'Chemistry Teacher (CBSE/ICSE/State)',
      'Higher Secondary Chemistry Lecturer',
      'NEET / JEE Chemistry Coach',
      'Pharmaceutical Trainer',
      'Lab Technician Supervisor',
      'Science Content Developer',
      'Industrial Trainer (FMCG/Pharma)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Safe Lab Practices', description: 'Modern, well-ventilated lab with strict safety SOPs — essential for school teaching.' },
      { title: 'Real-World Chemistry', description: 'Curriculum bridges textbook chemistry with food, cosmetics, pharma applications.' },
      { title: 'NEET-Ready Skills', description: 'Strong NEET-aligned pedagogy makes you industry-ready for medical coaching.' },
      { title: 'Demonstration Toolkit', description: 'Learn 80+ classroom demonstrations using safe, low-cost materials.' },
      { title: 'Green Chemistry Module', description: 'Emerging sustainable chemistry pedagogy — first such course in the region.' },
    ],
    faqs: [
      { question: 'Is B.Pharm accepted for B.Ed Chemistry admission?', answer: 'B.Pharm is not in the list of equivalent subjects in the 2026-27 Tamil Nadu guidelines. Such a degree is considered only if you produce a Government order of equivalence, so call the admission office before you apply.' },
      { question: 'Do you cover NEET-pattern chemistry pedagogy?', answer: 'Yes. Our placement coaching includes NEET-aligned teaching techniques for those targeting medical entrance coaching roles.' },
      { question: 'Are lab chemicals safe for school demonstration training?', answer: 'Absolutely — we train you on safe, age-appropriate experiments approved for school chemistry labs.' },
      { question: 'Can I work in pharmaceutical training after this course?', answer: 'Corporate training divisions do recruit science graduates who hold a teaching qualification. Recruitment is by each company’s own selection process, not through the college.' },
    ],
  },

  botany: {
    slug: 'botany',
    name: 'Botany',
    fullName: 'B.Ed Botany',
    longName: 'Bachelor of Education in Botany',
    tagline: 'Teach the science of life — from cells to ecosystems',
    heroDescription: 'Train as a Biological Science teacher specializing in Botany, with strong field study orientation, environmental awareness, and modern biology pedagogy. Aligned with NEP 2020 and NCERT Class 9-12 biology curriculum.',
    iconLetter: '🌿',
    duration: '2 Years',
    durationDetail: '4 semesters with field trips, herbarium work & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'U.G. degree in Botany or an equivalent biological science',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc Botany, or a U.G. degree in Plant Biology and Plant Bio-Technology, Environmental Science or Micro-Biology. B.E./B.Tech in a Bio-Technology branch can also choose Biological Science; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Botany or one of the equivalent subjects above as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government norms apply.' },
    ],
    subjectRequirement: 'Botany or a listed equivalent as U.G. major',
    careerRoles: [
      'Biology Teacher (CBSE/ICSE/State Board)',
      'Higher Secondary Botany Lecturer',
      'NEET Biology Coach',
      'Environmental Educator',
      'Herbarium Curator',
      'Biology Content Developer',
      'Field Researcher / Naturalist',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Live Field Studies', description: 'Mandatory field trips to Western Ghats, mangroves, and botanical gardens.' },
      { title: 'Herbarium & Lab', description: 'Maintain your own herbarium collection — practical asset for school teaching.' },
      { title: 'NEET-Aligned Biology', description: 'Biology pedagogy mapped to NEET syllabus for medical coaching career path.' },
      { title: 'Environmental Education', description: 'NEP 2020 emphasizes environmental literacy — be ready for the new curriculum.' },
      { title: 'Research Linkages', description: 'Internships with Salim Ali Centre and Tamil Nadu Forest Department.' },
    ],
    faqs: [
      { question: 'Can I teach Zoology too after B.Ed Botany?', answer: 'In schools, biology is often taught as a single subject. Your B.Ed Botany qualifies you to teach combined biology up to Class 10; for Classes 11-12, specialization matters.' },
      { question: 'Are field trips compulsory?', answer: 'Yes, field studies are an integral part of botany pedagogy and assessment. Costs are included in the course fee.' },
      { question: 'Can I become a NEET biology coach?', answer: 'Yes — Botany B.Ed gives strong foundation for NEET coaching. Most coaching institutes recruit our graduates.' },
      { question: 'Will I learn modern tools like DNA isolation or microscopy?', answer: 'Yes, basic molecular biology and advanced microscopy training are part of the curriculum.' },
    ],
  },

  zoology: {
    slug: 'zoology',
    name: 'Zoology',
    fullName: 'B.Ed Zoology',
    longName: 'Bachelor of Education in Zoology',
    tagline: 'Bring the animal kingdom to life in every classroom',
    heroDescription: 'Become a Zoology educator with strong dissection alternatives, comparative anatomy understanding, and ecological perspective. Curriculum integrates animal behaviour, evolution, human physiology, and modern biology pedagogy.',
    iconLetter: '🐅',
    duration: '2 Years',
    durationDetail: '4 semesters with specimen studies, field work & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'U.G. degree in Zoology or an equivalent biological science',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc Zoology, or a U.G. degree in Advanced Zoology and Bio-Technology, Environmental Science or Micro-Biology. B.E./B.Tech in a Bio-Technology branch can also choose Biological Science; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Zoology or one of the equivalent subjects above as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government norms.' },
    ],
    subjectRequirement: 'Zoology or a listed equivalent as U.G. major',
    careerRoles: [
      'Biology / Zoology Teacher',
      'Higher Secondary Zoology Lecturer',
      'NEET Biology Coach',
      'Wildlife Educator',
      'Museum Educator / Curator',
      'Science Content Developer',
      'Environmental Consultant (Education)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Modern Specimen Lab', description: 'Preserved specimens, 3D models, virtual dissection software — humane and effective.' },
      { title: 'Wildlife Field Trips', description: 'Visits to Mudumalai, Anamalai Tiger Reserves and BNHS bird-watching programmes.' },
      { title: 'NEET Biology Edge', description: 'Strong human physiology and reproduction pedagogy — high-value NEET teaching.' },
      { title: 'Digital Biology Tools', description: 'BioDigital Human, Visible Body, and animation tools for classroom teaching.' },
      { title: 'Conservation Awareness', description: 'NEP-aligned ecological consciousness embedded throughout curriculum.' },
    ],
    faqs: [
      { question: 'Do you still do animal dissection?', answer: 'No — we use modern humane alternatives: preserved specimens, 3D models, and virtual dissection software, aligned with UGC guidelines.' },
      { question: 'Can I teach both Botany and Zoology after this?', answer: 'For Class 10 and below — yes (taught as combined Biology). For Class 11-12, specialized hiring usually applies.' },
      { question: 'Are field trips part of the course?', answer: 'Yes — wildlife sanctuary visits, marine biology trips, and birdwatching programmes are mandatory.' },
      { question: 'Will this help me for NEET coaching jobs?', answer: 'Absolutely. Zoology graduates are in high demand at top NEET coaching institutes.' },
    ],
  },

  history: {
    slug: 'history',
    name: 'History',
    fullName: 'B.Ed History',
    longName: 'Bachelor of Education in History',
    tagline: 'Make the past come alive — inspire critical thinkers',
    heroDescription: 'Train as a History educator with source-based learning, critical analysis methods, and engaging storytelling pedagogy. Covers Indian history, world history, historiography, and modern history teaching tools including digital archives.',
    iconLetter: '📜',
    duration: '2 Years',
    durationDetail: '4 semesters with heritage site visits, archival work & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'U.G. degree with History as the main (Part-III) subject',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.A. History, i.e. a U.G. degree with History as the main (Part-III) subject. A P.G. in History with at least 50% also qualifies.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates.' },
      { title: 'Subject Requirement', detail: 'History as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government norms apply.' },
    ],
    subjectRequirement: 'History as the main (Part-III) subject of your U.G. degree',
    careerRoles: [
      'History Teacher (CBSE/ICSE/State Board)',
      'Higher Secondary History Lecturer',
      'UPSC / TNPSC Coach (History)',
      'Heritage Educator',
      'Museum Curator / Educator',
      'Documentary Researcher',
      'Cultural Content Writer',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Heritage Site Learning', description: 'Curriculum includes site visits to Mahabalipuram, Hampi, Thanjavur, and Madurai temples.' },
      { title: 'Source-Based Pedagogy', description: 'Learn to teach with primary sources — inscriptions, manuscripts, archaeological evidence.' },
      { title: 'UPSC / TNPSC Edge', description: 'Strong base for History optional in civil services coaching career.' },
      { title: 'Digital History Tools', description: 'Training in virtual museums, Google Arts & Culture, and interactive timelines.' },
      { title: 'Storytelling Methods', description: 'Master narrative techniques that make history captivating for young learners.' },
    ],
    faqs: [
      { question: 'Will I learn world history along with Indian history?', answer: 'Yes — the curriculum covers Ancient, Medieval, Modern Indian history plus selected World history topics relevant to school syllabus.' },
      { question: 'Can I take UPSC History optional coaching after this?', answer: 'Many alumni work as History faculty in IAS coaching institutes after gaining 2-3 years of school teaching experience.' },
      { question: 'Are heritage site visits compulsory?', answer: 'Yes, at least 2 major heritage tours are mandatory and form part of internal assessment.' },
      { question: 'Do you cover Tamil Nadu regional history?', answer: 'Yes — Chola, Pandya, Pallava, Vijayanagara empires and Tamil Nadu freedom movement are covered in depth.' },
    ],
  },

  economics: {
    slug: 'economics',
    name: 'Economics',
    fullName: 'B.Ed Economics',
    longName: 'Bachelor of Education in Economics',
    tagline: 'Decode the economy — empower future decision-makers',
    heroDescription: 'Become an Economics educator with strong data analysis skills, real-world case study pedagogy, and contemporary economic theory understanding. Curriculum covers microeconomics, macroeconomics, Indian economy, and statistical analysis.',
    iconLetter: '📊',
    duration: '2 Years',
    durationDetail: '4 semesters with statistical labs, case studies & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English',
    eligibilityHeadline: 'P.G. degree in Economics with at least 50%, with Economics also as the U.G. major',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'M.A. Economics (P.G.) with at least 50% marks, after a U.G. degree with Economics as the major. A U.G. degree alone is not enough for this subject (code 12).' },
      { title: 'Minimum Marks', detail: 'At least 50% in the P.G. degree. A pass is enough for differently abled candidates.' },
      { title: 'Subject Requirement', detail: 'Economics in both the U.G. and the P.G. degree - the major subject must be the same.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government norms.' },
    ],
    subjectRequirement: 'P.G. in Economics (50%) with Economics as the U.G. major',
    careerRoles: [
      'Economics Teacher (CBSE/ICSE/State Board)',
      'Higher Secondary Economics Lecturer',
      'UPSC / TNPSC Economics Coach',
      'EdTech Content Developer',
      'Financial Literacy Trainer',
      'Bank Exam Coach (Economics)',
      'Research Associate (Education)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Data-Driven Pedagogy', description: 'Statistical analysis with Excel, SPSS for teaching modern economics.' },
      { title: 'Real Case Studies', description: 'GST, demonetization, budget analysis — current affairs woven into pedagogy.' },
      { title: 'UPSC Career Path', description: 'Strong base for Economics optional in IAS / IES coaching careers.' },
      { title: 'Financial Literacy Edge', description: 'Train as financial literacy educator — high-demand emerging field.' },
      { title: 'Bilingual Teaching', description: 'Comfortable teaching in both English and Tamil mediums.' },
    ],
    faqs: [
      { question: 'Can I apply with a B.Com degree?', answer: 'Not for Economics. The 2026-27 Tamil Nadu guidelines need a P.G. in Economics with at least 50% and Economics as the U.G. major. A B.Com graduate with an M.Com (50%) can apply for B.Ed Commerce instead.' },
      { question: 'Will I learn modern tools like SPSS or Excel?', answer: 'Yes, statistical analysis using Excel and basic SPSS is integrated into the methodology papers.' },
      { question: 'Is Economics in demand as a teaching subject?', answer: 'Yes, especially in CBSE/ICSE schools where Economics is a separate Class 11-12 subject — high paying.' },
      { question: 'Can I move to UPSC coaching after teaching?', answer: 'Many alumni transition to civil services coaching after 2-3 years of school teaching experience.' },
    ],
  },

  commerce: {
    slug: 'commerce',
    name: 'Commerce',
    fullName: 'B.Ed Commerce',
    longName: 'Bachelor of Education in Commerce',
    tagline: 'Shape future entrepreneurs — teach commerce with practical edge',
    heroDescription: 'Train as a Commerce educator covering Accountancy, Business Studies, Economics, and Entrepreneurship. Curriculum blends financial literacy, GST, modern business case studies, and digital commerce pedagogy.',
    iconLetter: '₹',
    duration: '2 Years',
    durationDetail: '4 semesters with accounting practicals, case studies & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English',
    eligibilityHeadline: 'P.G. degree in Commerce (M.Com) with at least 50%, after a B.Com',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'M.Com with at least 50% marks, after a U.G. degree with Commerce as the major (B.Com). A U.G. degree alone is not enough for this subject (code 13).' },
      { title: 'Minimum Marks', detail: 'At least 50% in the P.G. degree. A pass is enough for differently abled candidates.' },
      { title: 'Subject Requirement', detail: 'Commerce in both the U.G. and the P.G. degree - the major subject must be the same.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government reservation policy applies.' },
    ],
    subjectRequirement: 'M.Com (50%) with Commerce as the U.G. major',
    careerRoles: [
      'Commerce Teacher (CBSE/ICSE/State)',
      'Higher Secondary Accountancy/Business Studies Lecturer',
      'CA Foundation Coach',
      'Banking Exam Trainer',
      'EdTech Commerce Content Creator',
      'Corporate Trainer (Finance)',
      'GST / Tally Trainer',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'GST & Tally Training', description: 'Industry-relevant tools — Tally Prime, GST returns, taxation basics included.' },
      { title: 'Triple-Subject Mastery', description: 'Teach Accountancy, Business Studies, and Economics — high-value 3-in-1 skill.' },
      { title: 'CA Foundation Pipeline', description: 'Many graduates become CA Foundation coaches — premium salaries.' },
      { title: 'Entrepreneurship Module', description: 'Business plan, startup pedagogy — modern Commerce teaching essential.' },
      { title: 'Digital Commerce Edge', description: 'E-commerce, digital marketing, fintech basics for contemporary teaching.' },
    ],
    faqs: [
      { question: 'Can I apply with BBA / BBM?', answer: 'Not on their own. B.Ed Commerce needs an M.Com with at least 50%, and the U.G. major must also be Commerce. BBA, BBM and BBS are different subjects, so they count only with a Government order of equivalence.' },
      { question: 'Will I learn Tally and GST?', answer: 'Yes, Tally Prime training and GST basics are included as practical modules.' },
      { question: 'Are CA Foundation teaching opportunities good?', answer: 'Coaching institutes recruit Commerce teachers through their own selection process, and the pay depends on the institute and your experience.' },
      { question: 'Can I teach all three: Accounts, Business Studies, Economics?', answer: 'Yes, B.Ed Commerce qualifies you to teach all three commerce-stream subjects at higher secondary level.' },
    ],
  },

  'computer-science': {
    slug: 'computer-science',
    name: 'Computer Science',
    fullName: 'B.Ed Computer Science',
    longName: 'Bachelor of Education in Computer Science',
    tagline: 'Code the future — teach the next generation of digital innovators',
    heroDescription: 'Train as a Computer Science educator with hands-on programming pedagogy, AI literacy, and digital classroom expertise. Curriculum covers Python, Web Dev basics, Computational Thinking, and AI-aware teaching methodologies aligned to NEP 2020.',
    iconLetter: '⌘',
    duration: '2 Years',
    durationDetail: '4 semesters with coding labs, project work & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English',
    eligibilityHeadline: 'U.G. degree in Computer Science, IT or Computer Application, or a B.E./B.Tech in a CS branch',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc Computer Science, B.Sc Information Technology or BCA (Computer Application). B.E./B.Tech graduates of a Computer Science related branch can also choose Computer Science; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Computer Science, Information Technology or Computer Application as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government norms apply.' },
    ],
    subjectRequirement: 'B.Sc CS / B.Sc IT / BCA, or a B.E./B.Tech in a CS branch (55%)',
    careerRoles: [
      'Computer Science Teacher (CBSE/ICSE/State)',
      'Higher Secondary CS Lecturer',
      'Coding Bootcamp Instructor',
      'EdTech Content Creator',
      'AI Literacy Educator',
      'School ICT Coordinator',
      'Online Programming Tutor',
    ],

    // GL6-381, 2026-10-02: KVS, NVS and TN government posts are filled by recruitment exams, not by a
    // college placement, so each is named with its route. Named private school chains were removed.
    topRecruiters: ['Tamil Nadu Government Schools (TRB recruitment)', 'Kendriya Vidyalayas (KVS recruitment exam)', 'Navodaya Vidyalayas (NVS recruitment exam)', 'CBSE / ICSE / State Board private schools'],
    relatedLinks: [
      { href: '/departments/computer-science', label: 'B.Ed Computer Science department and syllabus' },
      { href: '/blog/b-ed-computer-science-2026', label: 'B.Ed Computer Science guide: eligibility, careers, where to study' },
      { href: '/ncte-approved-b-ed-colleges-tamil-nadu', label: 'How to check a B.Ed college on the NCTE and TNTEU lists' },
    ],
    whyChooseThis: [
      { title: 'Python-First Curriculum', description: 'Industry-relevant Python, basics of JavaScript, SQL, and Git training.' },
      { title: 'AI Literacy Pedagogy', description: 'Teach AI/ML basics — NEP 2020 recommends coding and computational thinking from the middle stage of school.' },
      { title: 'Government and Private School Routes', description: 'Government school posts are filled through TRB, KVS and NVS recruitment notifications; private schools hire directly. A B.Ed is the professional qualification both routes ask for.' },
      { title: 'EdTech Career Path', description: 'Online learning platforms and ed-tech companies recruit Computer Science teachers for content, tutoring and curriculum roles.' },
    ],
    faqs: [
      { question: 'I have a B.Tech CSE — can I join this course?', answer: 'Yes. A B.E./B.Tech in a Computer Science related branch can take Computer Science with at least 55% marks (NCTE Regulations 2014 and the 2026-27 Tamil Nadu guidelines); only 5% of the seats are for engineering graduates. B.Tech CSE plus B.Ed gives you the subject knowledge and the professional teaching qualification that schools ask for.' },
      { question: 'Which programming languages will I learn to teach?', answer: 'Python (primary), C++, JavaScript basics, SQL, and HTML/CSS — all CBSE/ICSE syllabus-aligned languages.' },
      { question: 'Will I learn to teach AI and Machine Learning?', answer: 'Yes — AI literacy pedagogy is a dedicated module, preparing you for the new NEP 2020 curriculum.' },
      { question: 'What subjects can I teach after B.Ed Computer Science?', answer: 'Computer Science and Information Technology at the secondary and senior secondary levels, in State Board, CBSE and ICSE schools, subject to the recruiting school’s own norms.' },
    ],
  },

  'political-science': {
    slug: 'political-science',
    name: 'Political Science',
    fullName: 'B.Ed Political Science',
    longName: 'Bachelor of Education in Political Science',
    tagline: 'Cultivate informed citizens — teach democracy in action',
    heroDescription: 'Train as a Political Science educator with strong constitutional understanding, civic awareness, and contemporary governance perspective. Covers Indian polity, international relations, political theory, and current affairs pedagogy.',
    iconLetter: '⚖',
    duration: '2 Years',
    durationDetail: '4 semesters with debates, mock parliaments & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'P.G. degree in Political Science with at least 50%, with Political Science also as the U.G. major',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'M.A. Political Science with at least 50% marks, after a U.G. degree with Political Science as the major. A U.G. degree alone is not enough for this subject (code 14).' },
      { title: 'Minimum Marks', detail: 'At least 50% in the P.G. degree. A pass is enough for differently abled candidates.' },
      { title: 'Subject Requirement', detail: 'Political Science in both the U.G. and the P.G. degree - the major subject must be the same.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'As per Tamil Nadu Government norms.' },
    ],
    subjectRequirement: 'P.G. in Political Science (50%) with Political Science as the U.G. major',
    careerRoles: [
      'Political Science Teacher (CBSE/ICSE/State)',
      'Higher Secondary Pol. Science Lecturer',
      'UPSC / TNPSC Coach (Polity)',
      'Current Affairs Trainer',
      'Civic Educator',
      'Editorial Researcher',
      'Education Policy Analyst',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Constitutional Expertise', description: 'In-depth study of Indian Constitution, polity, federalism — high demand for civics teaching.' },
      { title: 'UPSC Coaching Path', description: 'Strongest pipeline to civil services coaching among all B.Ed specializations.' },
      { title: 'Model UN Experience', description: 'Active mock parliaments and Model UN training make teaching engaging.' },
      { title: 'Current Affairs Edge', description: 'Daily news analysis embedded in pedagogy — essential for modern teaching.' },
      { title: 'International Relations Module', description: 'Coverage of geopolitics — rare and valuable for CBSE/ICSE schools.' },
    ],
    faqs: [
      { question: 'Can I apply with BA Public Administration?', answer: 'Only with a Government order of equivalence. The 2026-27 Tamil Nadu guidelines need a P.G. in Political Science with at least 50% and the same subject in U.G.; Public Administration is not listed as an equivalent.' },
      { question: 'Is this useful for UPSC coaching career?', answer: 'Highly useful. Polity is among the highest-scoring UPSC subjects and coaching pay is excellent.' },
      { question: 'Will current affairs be part of the course?', answer: 'Yes — daily current affairs analysis is integrated into methodology papers and assessments.' },
      { question: 'Are mock parliaments part of the training?', answer: 'Yes — Model UN, mock parliament, and debate competitions are regular features.' },
    ],
  },

  'social-science': {
    slug: 'social-science',
    name: 'Social Science',
    fullName: 'B.Ed Social Science',
    longName: 'Bachelor of Education in Social Science',
    tagline: 'Integrate History, Geography, Civics & Economics — the foundation of citizenship',
    heroDescription: 'Train as an integrated Social Science teacher equipped to teach History, Geography, Civics, and Economics — the most common school teaching combination. Curriculum emphasizes interdisciplinary thinking, current affairs, and project-based learning.',
    iconLetter: '🌍',
    duration: '2 Years',
    durationDetail: '4 semesters with interdisciplinary projects, field trips & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English & Tamil',
    eligibilityHeadline: 'Eligibility follows the subject of your degree (History, Geography, Economics or Political Science)',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'G.O.(D) No.144 has no separate Social Science subject code. History and Geography graduates need a U.G. degree in that subject; Economics and Political Science need a P.G. degree (50%) in the same subject as the U.G. major.' },
      { title: 'Minimum Marks', detail: 'History / Geography (U.G.): at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). Economics / Political Science: at least 50% in the P.G. degree. A pass is enough for differently abled candidates.' },
      { title: 'Subject Requirement', detail: 'The main subject of your degree decides your eligibility - confirm your subject with the admission office before you apply.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government policy applies.' },
    ],
    subjectRequirement: 'Your degree subject decides eligibility (History / Geography U.G.; Economics / Political Science P.G.)',
    careerRoles: [
      'Social Science Teacher (Classes 6-10) — highest demand',
      'Higher Secondary Subject-specific Lecturer',
      'Curriculum Developer (NCERT-aligned)',
      'Education NGO Trainer',
      'EdTech Content Creator (SST)',
      'TET Teacher (Government Schools)',
      'School Coordinator (Middle School)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Highest School Demand', description: 'Social Science teachers needed in every school — strongest job security.' },
      { title: '4-in-1 Subject Mastery', description: 'Teach History, Geography, Civics, Economics — unmatched versatility.' },
      { title: 'Govt. Teacher Pipeline', description: 'Most TET / TRB government school posts are Social Science — high success rate.' },
      { title: 'Interdisciplinary Skills', description: 'NEP 2020 emphasizes integrated learning — perfectly aligned course.' },
      { title: 'Field Studies Included', description: 'Heritage trips, urban planning visits, market studies enrich pedagogy.' },
    ],
    faqs: [
      { question: 'Which UG combinations are eligible?', answer: 'The 2026-27 Tamil Nadu guidelines list no Social Science code and no combination rule. They go by your major: History or Geography with a U.G. degree in that subject; Economics or Political Science with a P.G. (50%) in the same subject as your U.G. Confirm with the admission office before you apply.' },
      { question: 'Can I teach all four — History, Geography, Civics, Economics?', answer: 'Yes — for Classes 6-10, Social Science is taught as an integrated subject. You\'re qualified to teach all four.' },
      { question: 'Is government teaching post easy after this?', answer: 'Most state TET / TRB recruitments are for Social Science teachers. We provide dedicated TET coaching as placement support.' },
      { question: 'Will I get specialized higher secondary teaching opportunities?', answer: 'Yes — but for Class 11-12, specialization in one subject (your stronger UG subject) is preferred.' },
    ],
  },

  microbiology: {
    slug: 'microbiology',
    name: 'Microbiology',
    fullName: 'B.Ed Microbiology',
    longName: 'Bachelor of Education in Microbiology',
    tagline: 'Teach the invisible world — from microbes to immunity',
    heroDescription: 'Become a specialized Microbiology educator with strong laboratory skills, research methodology training, and modern biotech pedagogy. Unique offering for science teaching at higher secondary level — rare and high-value specialization.',
    iconLetter: '🦠',
    duration: '2 Years',
    durationDetail: '4 semesters with advanced microbiology labs & internship',
    totalSeats: 100,
    semesters: 4,
    mode: 'Full-Time, On-Campus',
    affiliation: 'TNTEU, Chennai',
    approval: 'NCTE Recognised',
    medium: 'English',
    eligibilityHeadline: 'U.G. degree in Micro-Biology or Environmental Science (Biological Science)',
    eligibilityCriteria: [
      { title: 'Academic Qualification', detail: 'B.Sc Micro-Biology or Environmental Science - the 2026-27 Tamil Nadu guidelines place these under Biological Science. B.E./B.Tech in a Bio-Technology branch can also choose Biological Science; 5% of the seats are for them.' },
      { title: 'Minimum Marks', detail: 'U.G. degree marks: at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). A pass is enough for differently abled candidates. B.E./B.Tech graduates need 55%.' },
      { title: 'Subject Requirement', detail: 'Micro-Biology (or another listed Biological Science equivalent) as the main (Part-III) subject of your U.G. degree.' },
      { title: 'Age Limit', detail: 'The 2026-27 Tamil Nadu B.Ed guidelines set no age limit.' },
      { title: 'Reservation', detail: 'Tamil Nadu Government norms apply.' },
    ],
    subjectRequirement: 'Micro-Biology / Environmental Science as U.G. major (Biological Science)',
    careerRoles: [
      'Microbiology Teacher (Higher Secondary)',
      'Biology Teacher (Class 9-12)',
      'NEET Biology Coach',
      'Lab Coordinator (Schools/Colleges)',
      'Biotech Trainer',
      'Science Content Developer',
      'Research Assistant (Education)',
    ],

    topRecruiters: ['Kendriya Vidyalaya Sangathan (KVS)', 'Navodaya Vidyalaya Samiti (NVS)', 'DAV Schools', 'DPS Schools', 'CBSE-affiliated Schools', 'Tamil Nadu State Government Schools'],
    whyChooseThis: [
      { title: 'Rare Specialization', description: 'Unique B.Ed offering in Tamil Nadu — very low competition, high demand.' },
      { title: 'Advanced Bio Lab', description: 'Microscopy, sterile techniques, microbial culturing — research-grade lab access.' },
      { title: 'NEET / Biotech Edge', description: 'Strong pedagogy for NEET coaching and biotech entrance exam tutoring.' },
      { title: 'Post-Pandemic Demand', description: 'Microbiology awareness in schools rising — public health education growing.' },
      { title: 'Research Pathway', description: 'Optional research mini-projects with diagnostic labs and biotech firms.' },
    ],
    faqs: [
      { question: 'Is B.Ed Microbiology a recognized qualification?', answer: 'Yes — NCTE-recognised and TNTEU-affiliated, fully eligible for TET / TRB and school teaching jobs.' },
      { question: 'Can I teach Biology in general after B.Ed Microbiology?', answer: 'Yes — for Class 9-12 Biology and specialized Microbiology streams at higher secondary level.' },
      { question: 'Are research opportunities available?', answer: 'Yes — internships with partner diagnostic labs and biotech firms during the second year.' },
      { question: 'Is there demand for Microbiology teachers?', answer: 'Rapidly growing demand post-pandemic; CBSE schools increasingly offering Microbiology as Class 11-12 elective.' },
    ],
  },
};

export const COURSE_SLUGS = Object.keys(ADMISSIONS_DATA);

export function getCourseAdmission(slug: string): CourseAdmission | undefined {
  return ADMISSIONS_DATA[slug];
}
