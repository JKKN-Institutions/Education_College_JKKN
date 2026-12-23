import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { BreadcrumbJsonLd } from '@/components/BreadcrumbJsonLd'
import { JsonLd } from '@/components/JsonLd'
import { seoMetadata } from '@/lib/seo-metadata'

import AdmissionHero from './AdmissionHero'
import EligibilitySection from './EligibilitySection'
import AdmissionProcess from './AdmissionProcess'
import AdmissionRoutes from './AdmissionRoutes'
import LastDate2026 from './LastDate2026'
import StateCounsellingSteps from './StateCounsellingSteps'
import AdmissionGuides from './AdmissionGuides'
import CampusLifeGuides from './CampusLifeGuides'
import DocumentsRequired from './DocumentsRequired'
import FeeStructure from './FeeStructure'
import SpecializationGrid from './SpecializationGrid'
import AdmissionTimeline from './AdmissionTimeline'
import PlacementHighlights from './PlacementHighlights'
import CampusFacilities from './CampusFacilities'
import AdmissionFAQ from './AdmissionFAQ'
import AdmissionCTA from './AdmissionCTA'
import EducationEnquiryForm from "@/components/lead/EducationEnquiryForm";
import BlogEnquiryBox from "@/components/lead/BlogEnquiryBox";

// GL1-08. This page is the redirect target of
// cas.jkkn.ac.in/blog/bed-admission-2026-tamil-nadu, which 308s here - so this title is what
// searchers see for that result. Measured GSC 2026-07-21..08-17, that URL alone carried 8,886
// impressions and 438 clicks, which is 69% of the ENTIRE Arts & Science site's 632 clicks.
// The old title carried neither "Tamil Nadu" nor "counselling", the two tokens the traffic
// actually uses: b ed admission 2026 tamil nadu 519 impr, b.ed counselling 2026 tamilnadu 445,
// b ed admission 2026 last date in tamil nadu 310.
// `absolute: true` skips the root layout's " | JKKN College of Education" (28 chars); the old
// 22-char title rendered as 50 and the new one would otherwise render at 87.
// DELIBERATELY NOT PROMISED IN THE TITLE: a last date. Four of the seven queries ask WHEN, and
// the 2026 dates are still blank in Facts-Master (DEC-04). Ranking a page that cannot answer
// its own query buys a bounce, not an admission. Add the date block when the office confirms.
// 2026-12-01 (GL6-399): the 2026-27 cycle's last date is now on the page (LastDate2026), read from
// TNTEU's own circulars - a university document, not a college date. JKKN's own 2027-28 dates still
// wait for the office. 2026-12-23: the user asked for the year change, so the title leads with "2027-28" and
// still keeps "2026" (user decision 2026-11-02: 2026 stays in the title until February 2027).
export const metadata = seoMetadata(
    'B.Ed Admission 2027-28 & Counselling 2026 Tamil Nadu - JKKN',
    // GL6-399 (2026-12-01, user D1 = A): the snippet answers the "last date" searches; "NCTE approved"
    // stays in metadata by the user's 2026-11-21 rule. Was: "B.Ed admission & counselling 2026-27 in
    // Tamil Nadu at JKKN College of Education, Namakkal. Eligibility, fees, 10 subjects. NCTE approved,
    // TNTEU affiliated."
    'B.Ed admission in Tamil Nadu at JKKN College of Education: 2026-27 closed (TNTEU last date 22.10.2026), 2027-28 enquiry open. Fees, eligibility, NCTE approved.',
  '/admissions',
  {
    absolute: true,
    keywords: [
      'B.Ed admission 2027-28',
      'B.Ed admission 2026 last date',
      'B.Ed counselling 2026 Tamil Nadu',
      'TN B.Ed counselling 2027',
      'JKKN College of Education admission',
      'B.Ed Namakkal',
      'B.Ed Tamil Nadu',
      'teacher training admission',
      'NCTE approved B.Ed college',
      'TNTEU affiliated college',
      'B.Ed fee structure',
      'B.Ed eligibility criteria',
      'B.Ed specializations',
      'teaching career',
      'B.Ed admission process',
    ],
  }
)

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the eligibility criteria for B.Ed admission at JKKN?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You need a degree in the subject you want to teach. Tamil, English, Mathematics, Physical Science, Biological Science, History and Computer Science need a U.G. degree in that subject with at least 50% (OC), 45% (BC/BC(M)), 43% (MBC/DNC) or 40% (SC/SC(A)/ST). Economics, Commerce and Political Science need a P.G. degree in the same subject with at least 50%. Differently abled candidates need a pass (Government of Tamil Nadu, G.O.(D) No.144, 2026-27). Candidates appearing for final year exams may also apply provisionally.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the duration of the B.Ed program?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The B.Ed program is a 2-year full-time professional degree course spread across 4 semesters, as per NCTE norms. The program includes theoretical coursework, practical training, micro-teaching sessions, and a comprehensive school internship.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the fee structure for B.Ed at JKKN College of Education?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The B.Ed tuition fee at JKKN College of Education is ₹35,000 per year under the Management Quota. Various scholarships are available for BC/MBC/SC/ST candidates. Contact the admission office to confirm the fee for the current academic year.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there an entrance exam for B.Ed admission?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. The 2026-27 Tamil Nadu B.Ed guidelines (G.O.(D) No.144) select students purely on merit from degree marks, with weightage for higher degrees - there is no entrance test. For JKKN self-financing seats you apply to the college directly, and the college announces its admission dates on this website.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the counselling process for B.Ed admission?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'State counselling covers Government and Government-Aided colleges of education only (G.O.(D) No.144). JKKN College of Education is self-financing, so its seats have no state counselling: you apply to the college, choose your B.Ed subject from 10 teaching subjects, and confirm admission by paying the fee. The college announces its admission dates on this website.',
      },
    },
    // Step 2 (2026-11-02): the next two answers repeat AdmissionFAQ.tsx word for word -
    // FAQPage markup must match what a visitor can read. Sources: G.O.(D) No.144 items VI and
    // VII.1 (page image checked); "not announced" = no 2027-28 notice found on 2026-11-02.
    {
      '@type': 'Question',
      name: 'When does B.Ed admission 2027 start in Tamil Nadu?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "No 2027-28 date is announced yet (as of 23 December 2026). For 2026-27, the state issued its B.Ed admission guidelines, G.O.(D) No.144, on 18 June 2026, and the last date came by press release. JKKN self-financing seats follow the college's own dates - call +91 9345855001.",
      },
    },
    // GL6-399 (2026-12-01): same words as AdmissionFAQ.tsx; source TNTEU circulars (lib/tnteu-bed-admission-2026-27.ts).
    {
      '@type': 'Question',
      name: 'What was the last date for B.Ed admission 2026 in Tamil Nadu?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "For a TNTEU-affiliated self-financing college, the last date to complete 2026-27 B.Ed admissions was 22 October 2026. The first last date, 4 September 2026, was extended four times, and TNTEU's final circular (06.10.2026) allowed no further extension. Government and government-aided colleges admitted through the state counselling on www.tngasa.in. 2027-28 dates are not out yet (as of 23 December 2026).",
      },
    },
    {
      '@type': 'Question',
      name: 'What is the application fee for B.Ed counselling in Tamil Nadu?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For Government and Government-aided colleges, the online application fee is As Per Government Norm (G.O.(D) No.144, 2026-27). JKKN College of Education is self-financing and is not part of that counselling - you apply to the college directly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is hostel facility available for B.Ed students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, separate hostel facilities are available for both male and female students within the JKKN campus. The hostels provide comfortable accommodation, nutritious food, Wi-Fi connectivity, 24/7 security, laundry service, and a conducive environment for academic pursuits.',
      },
    },
    {
      '@type': 'Question',
      name: 'What documents are required for B.Ed admission?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Under the 2026-27 state rules you upload your U.G. consolidated mark statement, community certificate and any special reservation certificate; P.G., M.Phil. or Ph.D. certificates are optional and add weightage. Bring all originals to admission, plus a physical fitness certificate from a Government Civil Surgeon or Civil Assistant Surgeon once selected. For JKKN seats the admission office confirms the list.',
      },
    },
    {
      '@type': 'Question',
      name: 'What career opportunities are available after B.Ed?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'B.Ed graduates can become teachers in government and private schools (CBSE/ICSE/State Board), pursue higher education (M.Ed, Ph.D), work as curriculum developers, education consultants, or join educational administration. The college placement cell supports graduates through the recruitment process.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I pursue M.Ed after completing B.Ed?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, after completing B.Ed, you can pursue M.Ed (Master of Education) to become a teacher educator, pursue Ph.D in Education for research careers, or specialize further with MA in your subject area. JKKN provides guidance for higher education pathways.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are scholarships available for B.Ed students?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The college Scholarships page lists them by community and quota: PMSS and maintenance scholarships for SC/SCA/ST/BC-CC candidates, a JKKN Trust merit scholarship for BC/MBC/DNC/BCM candidates, and monthly support for students from government or government-aided schools. Amounts change each year; see edu.jkkn.ac.in/scholarships.',
      },
    },
  ],
}

export default function AdmissionPage() {
  return (
    <>
      <Header />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Admission', href: '/admissions' },
        ]}
      />
      <JsonLd data={faqSchema} />

      <main className="min-h-screen bg-[#FBFBEE]">
        <AdmissionHero />
        {/* Lead option 1 (2026-11-05): the enquiry form near the top. Before this the only form on the
            page sat at the bottom, 25.8 phone screens down (live 375 px scan, 2026-11-05). */}
        <div className="px-4">
          <BlogEnquiryBox sourcePage="admissions-top" />
        </div>
        <EligibilitySection />
        <AdmissionProcess />
        {/* Sits right after the process, because the first thing a Tamil Nadu applicant needs
            to know is WHICH of the two routes they are on - added 2026-08-25 */}
        <AdmissionRoutes />
        {/* GL6-399 (2026-12-01): the 2026-27 last date from TNTEU's circulars, right after the routes */}
        <LastDate2026 />
        {/* Step 2 (2026-11-02): HOW the state route runs, right after WHICH route applies */}
        <StateCounsellingSteps />
        <DocumentsRequired />
        <FeeStructure />
        <SpecializationGrid />
        <AdmissionTimeline />
        <PlacementHighlights />
        <CampusFacilities />
        {/* The six student-life orphans, kept OUT of the admissions block on purpose so the
            money section stays pointed at admission questions - added 2026-08-25, B-02 */}
        <CampusLifeGuides />
        <AdmissionFAQ />
        {/* Internal links to the 28 campus articles Google has never crawled - added 2026-08-25.
            Placed before the CTA so the crawl signal is inside the main content, not the footer */}
        <AdmissionGuides />
        <AdmissionCTA />
      </main>

      {/* DEP-34 - enquiry form. Posts to the CRM from the server; a browser cannot POST there */}
      {/* directly - the endpoint sends no Access-Control-Allow-Origin header. */}
      <section className="bg-gradient-to-br from-[#0b6d41] to-[#12a15f] py-16">
          <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-white text-2xl md:text-3xl font-bold text-center mb-2">Talk to Our Admission Team</h2>
              <p className="text-white/80 text-center text-sm mb-8">Leave your details, then call or WhatsApp our admission team right away.</p>
              <EducationEnquiryForm sourcePage="admissions" />
          </div>
      </section>

      <Footer />
    </>
  )
}
