import {
  TNTEU_BED_2026_27_CIRCULARS,
  TNTEU_CIRCULARS_PAGE,
  TNTEU_BED_2026_27_LAST_DATE,
  BED_2027_28_CHECKED_ON,
} from '@/lib/tnteu-bed-admission-2026-27'

// "B.Ed admission 2026 last date" - answered from TNTEU's own circulars (GL6-399, 2026-12-01).
// Every row and the source rule are in lib/tnteu-bed-admission-2026-27.ts. Two columns so the
// table fits a 375 px phone without sideways scrolling; plain server HTML so a crawler reads it.
export default function LastDate2026() {
  return (
    <section id="bed-admission-2026-last-date" className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-6 sm:mb-8">
          <span className="inline-block bg-[#7cb983] text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
            2026-27 CYCLE - CLOSED
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#006837] mb-3 sm:mb-4 px-2">
            B.Ed Admission 2026 Last Date in Tamil Nadu
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-700 max-w-3xl mx-auto px-2">
            For 2026-27, the last date for a TNTEU-affiliated self-financing college to complete its B.Ed
            admissions was {TNTEU_BED_2026_27_LAST_DATE}. The first last date, 4 September 2026, was
            extended four times, and the final circular said there would be no further extension.
            Government and government-aided colleges admitted through the state counselling on
            www.tngasa.in.
          </p>
        </div>

        <div className="rounded-2xl border border-[#7cb983]/30 bg-white overflow-hidden">
          <table className="w-full text-sm text-left">
            <caption className="sr-only">TNTEU circulars on the B.Ed admission last date, 2026-27</caption>
            <thead className="bg-[#f0f7f2] text-[#006837]">
              <tr>
                <th scope="col" className="px-3 sm:px-5 py-3 font-bold w-28 sm:w-36">Circular date</th>
                <th scope="col" className="px-3 sm:px-5 py-3 font-bold">What changed</th>
              </tr>
            </thead>
            <tbody>
              {TNTEU_BED_2026_27_CIRCULARS.map((c) => (
                <tr key={c.url} className="border-t border-gray-100 align-top">
                  <td className="px-3 sm:px-5 py-3 font-semibold text-gray-900 whitespace-nowrap">{c.date}</td>
                  <td className="px-3 sm:px-5 py-3 text-gray-800">
                    {c.change}
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center min-h-[44px] text-xs text-[#006837] underline underline-offset-2 break-words"
                    >
                      Circular No. {c.number} (PDF)
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-sm text-gray-700 max-w-3xl mx-auto">
          <strong>2027-28:</strong> no dates are out yet (as of {BED_2027_28_CHECKED_ON}). JKKN College of
          Education is self-financing, so you apply to the college directly - 2027-28 enquiries are open now.
        </p>
        <p className="mt-3 text-xs text-gray-500 max-w-3xl mx-auto">
          Source:{' '}
          <a href={TNTEU_CIRCULARS_PAGE} target="_blank" rel="noopener noreferrer" className="inline-block py-3 underline">
            Tamil Nadu Teachers Education University circulars
          </a>{' '}
          (read {BED_2027_28_CHECKED_ON}). The dates are the last day for colleges to enter admitted students on
          the university&apos;s admission portal.
        </p>
      </div>
    </section>
  )
}
