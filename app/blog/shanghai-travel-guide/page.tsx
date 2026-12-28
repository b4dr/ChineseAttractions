import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Shanghai Travel Guide 2027: The Future and the Concession-Era Soul in 2-3 Days | Chinese Attractions',
  description: 'The complete Shanghai guide: Bund vs Pudong, the French Concession, water towns, and how many days Shanghai really needs on a China itinerary.',
  keywords: [
    'shanghai travel guide 2027',
    'shanghai itinerary',
    'things to do in shanghai',
    'bund pudong shanghai',
    'french concession shanghai'
  ],
  openGraph: {
    title: 'Shanghai Travel Guide 2027: The Future and the Concession-Era Soul in 2-3 Days',
    description: 'Bund vs Pudong, the French Concession, water towns — how many days Shanghai really needs.',
    url: '/blog/shanghai-travel-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/shanghai-travel-guide'
  }
}

export default function ShanghaiGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">China’s window on the future — and its most european streets</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Shanghai:
              <span className="block text-jade-200">The 2-3 Day Guide for First-Timers</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              What the skyline hides, what the lanes keep, and how to split the days
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The two cities inside Shanghai</h2>
            <p className="text-lg text-gray-700 mb-4">
              Shanghai is a double-exposure photograph: on one bank of the Huangpu, the <strong>Bund</strong> — the 1920s art-deco waterfront of the treaty-port era; on the other, <strong>Pudong</strong> — the vertical sci-fi skyline that China built in thirty years. Walk the Bund at dusk when both faces light up facing each other and you understand the country’s whole century in one glance. This is the mandatory first evening.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The soul in the lanes — where Shanghai becomes lovable</h2>
            <p className="text-lg text-gray-700 mb-4">
              The monument crowd misses Shanghai’s real texture: the <strong>French Concession</strong> — plane-tree streets, low-rise lanes, cafés in restored villas — made for aimless walking, plus the shikumen lane-house architecture unique to the city. Add <strong>Yu Garden</strong> and its bazaar for the classical counterpoint, and the city’s museum tier for rainy days. If Beijing is imperial majesty, Shanghai is urban pleasure — dressier, flashier, easier.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The honest day count — and the water-town question</h2>
            <p className="text-lg text-gray-700 mb-4">
              Shanghai needs <strong>two full days</strong> for its own face: one for the Bund-Pudong axis and the old town, one for the French Concession and museums. The classic third day goes to a <strong>water town</strong> — Zhujiajiao is the closest, a canal town of stone bridges an hour out; others (Suzhou’s canals, Hangzhou’s West Lake) are fast-train day trips that genuinely expand the trip. High-speed rail makes Shanghai the easiest base in China for this kind of overflow.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Practical truths first-timers need</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Shanghai is China’s most international city — card acceptance is better than average, but mobile payment still rules daily life: set up your apps before arrival.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">The metro is superb and bilingual — the Maglev from Pudong airport plus metro is the fast clean arrival.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Rain is a real itinerary factor much of the year — pack the museum day flexibly and deploy it when the sky breaks.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">The skyline observatories are expensive and weather-dependent — commit only on a clear evening, or the clouds will charge you full price for a white wall.</p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Bund walks, water towns — book the day" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Keep planning your trip</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="/blog/china-visa-free-countries" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">China visa-free countries: the 49-nation list</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
          <a href="/blog/china-visa-requirements-2025" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">China visa requirements: the full process</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
          <a href="/blog/china-itinerary-2-weeks-2026" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Two weeks in China: the itinerary</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'Shanghai Travel Guide 2027: The Future and the Concession-Era Soul in 2-3 Days',
          description: 'Bund vs Pudong, the French Concession, water towns — how many days Shanghai really needs.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/shanghai-travel-guide',
          category: 'Travel Guide',
          keywords: [
    'shanghai travel guide 2027',
    'shanghai itinerary',
    'things to do in shanghai',
    'bund pudong shanghai',
    'french concession shanghai'
  ]
        }}
      />
    </div>
  )
}
