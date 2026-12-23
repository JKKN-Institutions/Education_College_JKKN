// Blog posts come from MyJKKN (BLOG_SOURCE=myjkkn). Some of them carry facts that are wrong or out of date, so they
// are corrected here when the post is read. Nothing in MyJKKN is edited.
//
// 1. Subjects: the college teaches 10 B.Ed teaching subjects (G.O.(D) No.144, 18-06-2026; the site says so since
//    2026-10-28). "Fourteen" / "14 subject specializations" counted degree subjects: Physics and Chemistry graduates
//    take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science.
// 2. Hostel, mess and bus: since 2026-12-04 the fee page prints them (room Rs 27,500 to 72,500, mess Rs 42,500 or
//    62,500, bus Rs 5,500 a year; hostel figures confirmed by the user for all JKKN colleges on 2026-12-03), so
//    "not published / ask the office / charged by route" is no longer true.
//
// Exact before -> after, read from the MyJKKN public API on 2026-12-05 (OpenAEO Education run). A post rewritten
// at the source no longer matches and passes through unchanged. Delete a rule once the post is corrected in MyJKKN.

type Rule = readonly [old: string, next: string];

const RULES: Readonly<Record<string, readonly Rule[]>> = {
  "how-to-become-a-teacher-in-tamil-nadu-after-bed": [
    [
      "— Tamil, English, Mathematics, Physics, Chemistry, Botany, Zoology, Computer Science, Commerce, History, Economics, Microbiology, Political Science and Social Science — so you can align your subject early.",
      "— Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science — so you can align your subject early. Physics and Chemistry graduates take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science.",
    ],
    [
      "offers B.Ed across 14 subject specializations.",
      "offers B.Ed across 10 teaching subjects.",
    ],
  ],
  "bed-vs-deled-which-teaching-qualification": [
    [
      "offers B.Ed only, across 14 subject specializations.",
      "offers B.Ed only, across 10 teaching subjects.",
    ],
  ],
  "bed-admission-tamil-nadu-full-process": [
    [
      "JKKN College of Education offers B.Ed across <strong>10 teaching subjects</strong>:</p>",
      "JKKN College of Education offers B.Ed across <strong>10 teaching subjects</strong>: Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science. Your degree decides the teaching subject: Physics and Chemistry graduates take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science. Admission details by degree subject:</p>",
    ],
    [
      "Fourteen — Tamil, English, Mathematics, Physics, Chemistry, Botany, Zoology, Computer Science, Commerce, History, Economics, Microbiology, Political Science and Social Science.",
      "Ten teaching subjects — Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science. Physics and Chemistry graduates take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science.",
    ],
  ],
  "which-bed-subject-to-choose-decision-guide": [
    [
      "Fourteen — Tamil, English, Mathematics, Physics, Chemistry, Botany, Zoology, Computer Science, Commerce, History, Economics, Microbiology, Political Science and Social Science.",
      "Ten teaching subjects — Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science. Physics and Chemistry graduates take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science.",
    ],
    [
      "JKKN College of Education offers B.Ed across 10 teaching subjects. Each has its own detailed guide.</p>",
      "JKKN College of Education offers B.Ed across 10 teaching subjects. Your degree decides the teaching subject: Physics and Chemistry graduates take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science. Each degree subject below has its own detailed guide.</p>",
    ],
  ],
  "bed-for-science-graduates-and-arts-graduates": [
    [
      "identical across all 10 teaching subjects — Tamil, English, Mathematics, Physics, Chemistry, Botany, Zoology, Commerce, Economics, History, Political Science, Social Science, Microbiology and Computer Science.",
      "identical across all 10 teaching subjects — Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science.",
    ],
    [
      "<p>Fourteen: Tamil, English, Mathematics, Physics, Chemistry, Botany, Zoology, Commerce, Economics, History, Political Science, Social Science, Microbiology and Computer Science.</p>",
      "<p>Ten teaching subjects: Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science. Physics and Chemistry graduates take Physical Science; Botany, Zoology and Microbiology graduates take Biological Science.</p>",
    ],
  ],
  "bed-fees-what-two-years-actually-costs": [
    [
      "Tamil, English, Mathematics, Physics, Chemistry, Botany, Zoology, Commerce, Economics, History, Political Science, Social Science, Microbiology and Computer Science are all Rs 35,000 per annum under management quota.",
      "All 10 teaching subjects (Tamil, English, Mathematics, Physical Science, Biological Science, Social Science, History, Economics, Commerce and Accountancy, and Computer Science) are Rs 35,000 per annum under management quota.",
    ],
    [
      "<strong>Our fee page publishes tuition and nothing else.</strong> It carries no hostel, transport, examination, caution-deposit, uniform or material line",
      "<strong>Our fee page lists tuition and, since December 2026, the optional hostel, mess and college-bus charges.</strong> It carries no examination, caution-deposit, uniform or material line",
    ],
    [
      "if you are not a day scholar. Usually the largest item after tuition, and separately charged wherever you go.",
      "if you are not a day scholar. Room is Rs 27,500 to Rs 72,500 a year by room type and mess Rs 42,500 or Rs 62,500 a year, the same for girls and boys; together they cost more than the tuition. Ask which room type the figure is for.",
    ],
    [
      "if you are commuting. Charged by route, so it is a question only the office can answer for your town.",
      "if you are commuting. The college bus is Rs 5,500 a year, the same on every route; ask the office for the stop nearest your town.",
    ],
    [
      "No. The fee structure page publishes tuition only. Hostel, transport, university examination fees, materials and any deposits are separate and should be confirmed with the admission office before you apply.",
      "No. Hostel and the college bus are optional and charged separately: room Rs 27,500 to Rs 72,500 a year, mess Rs 42,500 or Rs 62,500 a year, college bus Rs 5,500 a year, all listed on the fee structure page. University examination fees, materials and any deposits are also separate; confirm them with the admission office before you apply.",
    ],
    [
      "Fee figures read live from edu.jkkn.ac.in/fee-structure on 1 August 2026.",
      "Fee figures read live from edu.jkkn.ac.in/fee-structure on 1 August 2026; hostel, mess and bus figures on 5 December 2026.",
    ],
  ],
  "parents-guide-to-bed-admission": [
    [
      "</a> publishes tuition only. Hostel, mess, transport, university examination fees and materials are separate, and <strong>we do not publish those figures online</strong> — so ask the office and get them in writing.",
      "</a> lists tuition and the optional charges: hostel room Rs 27,500 to Rs 72,500 a year, mess Rs 42,500 or Rs 62,500 a year and the college bus Rs 5,500 a year. University examination fees and materials are separate and <strong>are not on the fee page</strong> — so ask the office and get them in writing.",
    ],
    [
      "Hostel, mess, transport and examination fees are separate and are not published online — ask the office in writing.",
      "Hostel and the college bus are optional and separate: room Rs 27,500 to Rs 72,500 a year, mess Rs 42,500 or Rs 62,500 a year, bus Rs 5,500 a year (fee structure page). University examination fees are separate too; ask the office for them in writing.",
    ],
  ],
  "bed-hostel-and-daily-life": [
    [
      "<strong>Quick answer (52 words):</strong>",
      "<strong>Quick answer (54 words):</strong>",
    ],
    [
      "<strong>For rooms, fees, timings and mess arrangements, ask the office</strong> — those specifics are not published online.",
      "Hostel room <strong>Rs 27,500 to 72,500</strong> and mess <strong>Rs 42,500 or 62,500</strong> a year; for timings, ask the office.",
    ],
    [
      "<strong>Our hostel page does not tell you</strong> the room capacity, the hostel or mess fee, the timings, the mess arrangement, or who the warden is. We have flagged this internally, and until it is fixed the honest instruction is:",
      "<strong>Our hostel page now gives the fees</strong> (room Rs 27,500 to Rs 72,500 a year by room type, mess Rs 42,500 or Rs 62,500 a year, the same for girls and boys), but not the room capacity, the timings, the mess arrangement, or who the warden is. For those, the honest instruction is:",
    ],
    [
      "That is not a formality. Residence is the second largest cost of the two years after tuition, and <a ",
      "That is not a formality. For a resident student, room and mess together cost more than the Rs 35,000 a year tuition. <a ",
    ],
    [
      ">our fee page publishes tuition only</a> — so hostel and mess are numbers you must obtain separately before you can plan.",
      ">What the two years cost</a> sets them out next to tuition, so you can plan with real figures.",
    ],
    [
      "Fees, timings, room arrangements, warden contact. We have said above that these are not published online, and you are entitled",
      "The fee for the room type you choose, timings, room arrangements, warden contact. Apart from the fee range, these are not published online, and you are entitled",
    ],
    [
      "<strong>What is the hostel fee, the mess fee, and what do they include?</strong> In writing.",
      "<strong>Which room type and mess option is the fee for, and what do they include?</strong> In writing.",
    ],
    [
      "No hostel figure is quoted on this page because none is published — ask the office.",
      "Hostel and mess fees read live from edu.jkkn.ac.in/fee-structure on 5 December 2026.",
    ],
    [
      "It is not published on the college website. Ask the admission office directly and get the answer in writing, together with the mess fee and what each includes — the published fee structure covers tuition only.",
      "Room fee is Rs 27,500 to Rs 72,500 a year by room type; mess is separate, Rs 42,500 or Rs 62,500 a year; the same for girls and boys. Both are on the college fee structure page. Ask the admission office which room type the figure is for, and get it in writing.",
    ],
  ],
};

// Admission year moved to 2027-28 on 2026-12-23 (user's choice). Exact phrases, for every post.
const YEAR_RULES: readonly Rule[] = [
  ["complete B.Ed guide for 2026", "complete B.Ed guide for 2027"],
  ["the syllabus for a 2026 intake", "the syllabus for a 2027 intake"],
];

export function withFactCorrections(slug: string, html: string): string {
  // split/join, not replace(): a "$" in the new text must stay a plain character.
  return [...(RULES[slug] ?? []), ...YEAR_RULES].reduce((text, [old, next]) => text.split(old).join(next), html);
}
