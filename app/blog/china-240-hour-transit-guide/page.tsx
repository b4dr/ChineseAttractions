import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'China’s 240-Hour Visa-Free Transit 2027: The 10-Day Rule Explained for Americans and Everyone Else | Chinese Attractions',
  description: 'The complete 240-hour transit guide: how the 10-day visa-free entry works, the third-country rule that decides everything, 65 ports explained, and itineraries that qualify.',
  keywords: [
    '240 hour transit china',
    'china 10 day transit visa free',
    'china transit without visa rules',
    'americans china visa free transit',
    'china stopover visa rules'
  ],
  openGraph: {
    title: 'China’s 240-Hour Visa-Free Transit 2027: The 10-Day Rule Explained for Americans and Everyone Else',
    description: 'How the 10-day visa-free entry works, the third-country rule, 65 ports, and itineraries that actually qualify.',
    url: '/blog/china-240-hour-transit-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/china-240-hour-transit-guide'
  }
}

export default function TransitGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">The most underused trick in China travel</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The 240-Hour Transit:
              <span className="block text-jade-200">10 Days in China Without Any Visa</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              The scheme hiding in plain sight — and the one ticket rule that makes or breaks it
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What it is — and who it is for</h2>
            <p className="text-lg text-gray-700 mb-4">
              China’s <strong>240-hour (10-day) visa-free transit</strong> lets citizens of <strong>57 countries — including the United States, the UK and Russia</strong> — enter China for up to ten days without any visa, provided they are genuinely in transit to a third country or region. For Americans especially, this is the single most valuable travel hack in China: the US is not on the 49-country full visa-free list, but it IS on this one.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              The entry happens at any of <strong>65 designated ports across 24 provinces</strong> — essentially every major international airport plus key seaports and rail crossings — and once in, you can move within the permitted areas of most participating provinces, which for 18 of them means the whole province.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The third-country rule — the one that decides everything</h2>
            <p className="text-lg text-gray-700 mb-4">
              This is where most people get it wrong: you must hold a <strong>confirmed onward ticket to a third country or region</strong> — not back to your origin. Los Angeles → Shanghai → Tokyo qualifies. Los Angeles → Shanghai → Los Angeles does not. The flight out must be booked before you board the flight in.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              The multiplier most guides underplay: <strong>Hong Kong, Macau and Taiwan count as third regions</strong> for this rule. That means the classic move — US → Shanghai → Hong Kong → US — is a legitimate qualifying itinerary, and the Hong Kong hop is one of the cheapest flights in Asia. Ten days in China with a cheap HK exit is the American traveler’s master key.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What you can and cannot do inside the 10 days</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Allowed:</strong> tourism, business meetings, visiting friends and family — the same broad purposes as the full visa-free scheme.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Never allowed:</strong> paid work, formal study, journalism — those need proper visas regardless of scheme.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">The clock is strict: 240 hours from midnight after arrival — overstays are fined and recorded, full stop.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Accommodation registration still applies — hotels handle it automatically; private stays mean a police-station visit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The honest playbook — who should use it and how</h2>
            <p className="text-lg text-gray-700 mb-4">
              Use the transit scheme if your China time fits inside ten days and you can route onward to a third country or Hong Kong/Macau/Taiwan — that covers most first-time leisure itineraries (Beijing-Xi’an-Shanghai in 8-9 days is the textbook case). Skip it and get the proper L visa if you want more time, multiple re-entries, or a simple round trip home. And if your passport is one of the 49 fully visa-free nationalities, ignore this page entirely — you have the better deal already.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Before you fly: confirm your exact port pair qualifies, carry printed proof of the onward booking and accommodation, and check the latest port list — the scheme expanded several times since 2024 and details still move.
            </p>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Transit sorted? Book the 10 days" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          <a href="/blog/china-visa-free-countries" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">The 49 visa-free countries list</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'China’s 240-Hour Visa-Free Transit 2027: The 10-Day Rule Explained for Americans and Everyone Else',
          description: 'How the 10-day visa-free entry works, the third-country rule, 65 ports, and itineraries that actually qualify.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/china-240-hour-transit-guide',
          category: 'Travel Guide',
          keywords: [
    '240 hour transit china',
    'china 10 day transit visa free',
    'china transit without visa rules',
    'americans china visa free transit',
    'china stopover visa rules'
  ]
        }}
      />
    </div>
  )
}
