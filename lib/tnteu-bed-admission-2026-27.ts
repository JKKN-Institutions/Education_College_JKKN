// B.Ed ADMISSION 2026-27 IN TAMIL NADU - THE LAST DATE, FROM TNTEU'S OWN CIRCULARS.
//
// Added 2026-12-01 (GL6-399 in the SEO project). "b.ed admission 2026 last date" and its
// Tamil Nadu variants carried 906 mobile impressions on /admissions in 90 days (GSC, 2026-08-31..11-28),
// and the page answered only "the last date came by press release". Google's AI Overview was
// answering it from TNTEU's circulars instead.
//
// Source: Tamil Nadu Teachers Education University, circulars page
// https://tnteu.ac.in/notifications.php?nid=5 (read 2026-12-01). Every row below is a circular on that
// page. The PDFs are scans; each date was read from the circular and checked by a second, independent
// route - the circular's own title on the TNTEU page, a search engine's index text of the PDF, or
// Google's AI Overview quoting TNTEU. These are PAST dates of a closed cycle, published so an applicant
// knows how the 2026-27 cycle ran - they are not a forecast for 2027-28.
//
// What the dates mean: the last date for an affiliated college to enter the students it admitted on
// TNTEU's online admission portal - in practice the last date to be admitted to B.Ed for 2026-27 in a
// TNTEU-affiliated college. The final extension names the self-financing affiliated colleges.
// Government and government-aided colleges admit through the state counselling (www.tngasa.in under
// G.O.(D) No.144); its 2026 application dates came by press release and no official copy could be
// opened (tngasa.in blocks automated reading; bed26rank.tnbed.co.in shows no text) - so none is quoted.

export type TnteuCircular = {
  /** Circular date, DD.MM.YYYY as printed. */
  date: string
  /** Circular number as printed (the 06.10.2026 one prints no running number). */
  number: string
  /** What it changed, in one line. */
  change: string
  url: string
}

export const TNTEU_CIRCULARS_PAGE = 'https://tnteu.ac.in/notifications.php?nid=5'

export const TNTEU_BED_2026_27_CIRCULARS: TnteuCircular[] = [
  {
    date: '18.08.2026',
    number: 'TNTEU/Eligibility/Admission/2026-27/01528',
    change: 'Online admission entry opened for affiliated colleges: 19.08.2026 to 04.09.2026',
    url: 'https://tnteu.ac.in/admin/file_storage/cms/02.%20Admission%20date%20and%20Fees%20Details.pdf.pdf',
  },
  {
    date: '01.09.2026',
    number: 'TNTEU/Elig./Admission/B.Ed./2026-2027/619',
    change: 'Last date extended to 16.09.2026',
    url: 'https://tnteu.ac.in/admin/file_storage/cms/Circular-%20B.Ed%20Date%20Extension%20dated%2001.09.2026.pdf.pdf',
  },
  {
    date: '15.09.2026',
    number: 'TNTEU/R/Elig./2026/640',
    change: 'Last date extended to 21.09.2026',
    url: 'https://tnteu.ac.in/admin/file_storage/cms/B.Ed%202026-2027%20Date%20Extension%20till%2021.09.2026.pdf.pdf',
  },
  {
    date: '21.09.2026',
    number: 'TNTEU/R/Elig./2026/0718',
    change: 'Last date extended to 06.10.2026',
    url: 'https://tnteu.ac.in/admin/file_storage/cms/eligible-extension.pdf.pdf',
  },
  {
    date: '06.10.2026',
    number: 'TNTEU/R/Eligibility/2026',
    change: 'Final: extended to 22.10.2026 for self-financing affiliated colleges, with no further extension',
    url: 'https://tnteu.ac.in/admin/file_storage/cms/Document%202-2.pdf.pdf',
  },
]

/** The final 2026-27 last date, as the hero, FAQ and llms files quote it. */
export const TNTEU_BED_2026_27_LAST_DATE = '22 October 2026'

/** The date this page last checked for a 2027-28 notice. Change it every time you re-check. */
export const BED_2027_28_CHECKED_ON = '23 December 2026'
