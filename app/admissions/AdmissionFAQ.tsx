'use client'

import { useState } from 'react'

export default function AdmissionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  // `voice` = the spoken Tanglish form of the question, printed under it ("Also asked"); it is
  // NOT part of the FAQPage JSON-LD in page.tsx. Added 2026-11-02 for the Step 2 questions.
  const faqs: { question: string; answer: string; voice?: string }[] = [
    {
      question: 'What is the eligibility criteria for B.Ed admission at JKKN?',
      answer: 'You need a degree in the subject you want to teach. Tamil, English, Mathematics, Physical Science, Biological Science, History and Computer Science need a U.G. degree in that subject with at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). Economics, Commerce and Political Science need a P.G. degree in the same subject with at least 50%. Differently abled candidates need a pass (Government of Tamil Nadu, G.O.(D) No.144, 2026-27). Candidates appearing for final year exams may also apply provisionally.'
    },
    {
      question: 'What is the duration of the B.Ed program?',
      answer: 'The B.Ed program is a 2-year full-time professional degree course spread across 4 semesters, as per NCTE norms. The program includes theoretical coursework, practical training, micro-teaching sessions, and a comprehensive school internship.'
    },
    {
      question: 'What is the fee structure for B.Ed at JKKN College of Education?',
      answer: 'The B.Ed tuition fee at JKKN College of Education is ₹35,000 per year under the Management Quota. Various scholarships are available for BC/MBC/SC/ST candidates. Contact the admission office at +91 9345855001 for detailed fee information.'
    },
    {
      question: 'Is there an entrance exam for B.Ed admission?',
      answer: 'No. The 2026-27 Tamil Nadu B.Ed guidelines (G.O.(D) No.144) select students purely on merit from degree marks, with weightage for higher degrees - there is no entrance test. For JKKN self-financing seats you apply to the college directly, and the college announces its admission dates on this website.'
    },
    {
      question: 'What is the counselling process for B.Ed admission?',
      answer: 'State counselling covers Government and Government-Aided colleges of education only (G.O.(D) No.144). JKKN College of Education is self-financing, so its seats have no state counselling: you apply to the college, choose your B.Ed subject from 10 teaching subjects, and confirm admission by paying the fee. The college announces its admission dates on this website.'
    },
    {
      question: 'When does B.Ed admission 2027 start in Tamil Nadu?',
      answer: "No 2027-28 date is announced yet (as of 23 December 2026). For 2026-27, the state issued its B.Ed admission guidelines, G.O.(D) No.144, on 18 June 2026, and the last date came by press release. JKKN self-financing seats follow the college's own dates - call +91 9345855001.",
      voice: 'B.Ed admission 2027 eppo start aagum?'
    },
    // GL6-399 (2026-12-01): TNTEU circulars, lib/tnteu-bed-admission-2026-27.ts. Same words in page.tsx FAQPage.
    {
      question: 'What was the last date for B.Ed admission 2026 in Tamil Nadu?',
      answer: "For a TNTEU-affiliated self-financing college, the last date to complete 2026-27 B.Ed admissions was 22 October 2026. The first last date, 4 September 2026, was extended four times, and TNTEU's final circular (06.10.2026) allowed no further extension. Government and government-aided colleges admitted through the state counselling on www.tngasa.in. 2027-28 dates are not out yet (as of 23 December 2026).",
      voice: 'B.Ed admission 2026 last date enna?'
    },
    {
      question: 'What is the application fee for B.Ed counselling in Tamil Nadu?',
      answer: 'For Government and Government-aided colleges, the online application fee is As Per Government Norm (G.O.(D) No.144, 2026-27). JKKN College of Education is self-financing and is not part of that counselling - you apply to the college directly.',
      voice: 'B.Ed counselling ku application fee evlo?'
    },
    {
      question: 'Is hostel facility available for B.Ed students?',
      answer: 'Yes, separate hostel facilities are available for both male and female students within the JKKN campus. The hostels provide comfortable accommodation, nutritious food, Wi-Fi connectivity, 24/7 security, laundry service, and a conducive environment for academic pursuits.'
    },
    {
      question: 'What documents are required for B.Ed admission?',
      answer: 'Under the 2026-27 state rules you upload your U.G. consolidated mark statement, community certificate and any special reservation certificate; P.G., M.Phil. or Ph.D. certificates are optional and add weightage. Bring all originals to admission, plus a physical fitness certificate from a Government Civil Surgeon or Civil Assistant Surgeon once selected. For JKKN seats the admission office confirms the list.',
      voice: 'B.Ed admission ku enna documents venum?'
    },
    {
      question: 'What career opportunities are available after B.Ed?',
      answer: 'B.Ed graduates can become teachers in government and private schools (CBSE/ICSE/State Board), pursue higher education (M.Ed, Ph.D), work as curriculum developers, education consultants, content writers, or join educational administration. Our placement cell supports graduates through the recruitment process.'
    },
    {
      question: 'Can I pursue M.Ed after completing B.Ed?',
      answer: 'Yes, after completing B.Ed, you can pursue M.Ed (Master of Education) to become a teacher educator, pursue Ph.D in Education for research careers, or specialize further with MA in your subject area. JKKN provides guidance for higher education pathways.'
    },
    {
      question: 'Are scholarships available for B.Ed students?',
      answer: 'Yes. The college Scholarships page lists them by community and quota: PMSS and maintenance scholarships for SC/SCA/ST/BC-CC candidates, a JKKN Trust merit scholarship for BC/MBC/DNC/BCM candidates, and monthly support for students from government or government-aided schools. Amounts change each year; see edu.jkkn.ac.in/scholarships.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-8 sm:py-12 lg:py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <span className="inline-block bg-[#7cb983] text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
            HAVE QUESTIONS?
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4" style={{ color: '#006837' }}>
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-20 mx-auto mb-4 sm:mb-8" style={{ backgroundColor: '#7cb983' }}></div>
          <p className="text-sm sm:text-base lg:text-lg" style={{ color: '#006837' }}>
            Find answers to common queries about B.Ed admission at JKKN College of Education
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-xl overflow-hidden" style={{ backgroundColor: '#ffffff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left transition-colors hover:bg-gray-50"
              >
                <span className="text-base sm:text-lg font-semibold pr-8" style={{ color: '#006837' }}>
                  {faq.question}
                  {faq.voice && (
                    <span className="block mt-1 text-xs sm:text-sm font-normal text-gray-500">
                      Also asked: {faq.voice}
                    </span>
                  )}
                </span>
                <svg
                  className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  style={{ color: '#006837' }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {/* Always rendered so the answer is in the server HTML (it matches the FAQPage JSON-LD); closed = hidden. */}
              <div hidden={openIndex !== index} className="px-4 sm:px-6 pb-4 sm:pb-6">
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: '#002309' }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
