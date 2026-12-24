import { seoMetadata } from '@/lib/seo-metadata';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = seoMetadata(
  'Careers',
  'Job openings and career opportunities at JKKN College of Education — join our faculty and staff team in Namakkal.',
  '/others/careers',
  { keywords: ['JKKN careers', 'teaching jobs Namakkal', 'college faculty jobs Tamil Nadu'], robots: { index: false, follow: false } }
);

export default function Careers() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 lg:mb-12" style={{ color: '#1e7f4e' }}>
            CAREERS
          </h1>
          {/* Jobs live on the main JKKN site (from MyJKKN); applications go to HR there. */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm md:p-10">
            <h2 className="mb-3 text-xl font-bold md:text-2xl" style={{ color: '#1e7f4e' }}>
              Current openings
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-base text-gray-700">
              Open jobs at JKKN College of Education and all JKKN institutions are on our main website. You can search by role and apply online there.
            </p>
            <a
              href="https://www.jkkn.ac.in/careers"
              className="inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1e7f4e' }}
            >
              See open jobs and apply
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
