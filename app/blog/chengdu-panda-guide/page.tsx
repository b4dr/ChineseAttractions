import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Chengdu Panda Base Guide 2027: When to Go, What You’ll See, and Is It Worth It | Chinese Attractions',
  description: 'The honest Chengdu Research Base guide: why morning is everything, what the pandas actually do, red pandas, how long you need, and whether the other panda bases are worth it.',
  keywords: [
    'chengdu panda base guide',
    'chengdu panda research base tickets',
    'best time see pandas chengdu',
    'panda base worth it',
    'chengdu panda morning'
  ],
  openGraph: {
    title: 'Chengdu Panda Base Guide 2027: When to Go, What You’ll See, and Is It Worth It',
    description: 'Why morning is everything, what the pandas actually do, red pandas, and the honest verdict — the complete Chengdu panda guide.',
    url: '/blog/chengdu-panda-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/chengdu-panda-guide'
  }
}

export default function ChengduPandaGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Chengdu, Sichuan — the panda capital of the world</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The Chengdu Panda Base:
              <span className="block text-jade-200">The Honest Visitor Guide</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              Everything depends on one decision: what time you walk through the gate
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The one rule that makes or breaks the visit</h2>
            <p className="text-lg text-gray-700 mb-4">
              Pandas sleep most of the day — and they do their eating, playing and climbing in the <strong>morning</strong>, especially in cool weather. The base opens early, and the first two hours are the entire point: arrive at opening time and you watch pandas crunch bamboo, tumble off platforms, and harass each other like toddlers. Arrive at noon and you photograph furry rocks asleep in trees. Every negative review of this place is a late arrival; every glowing one is an 8 a.m. entry. That is the whole secret.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What the base actually is</h2>
            <p className="text-lg text-gray-700 mb-4">
              The Chengdu Research Base of Giant Panda Breeding is a working conservation facility, not a zoo with pandas — one of the institutions behind the giant panda’s recovery from the edge. The resident population is large by captive standards, spread across enclosures arranged by age: adults in garden-like yards, juveniles in groups (the chaos sections, usually the most entertaining), and the nursery areas where the young cubs appear seasonally.
            </p>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Red pandas live here too</strong> — smaller, russet, acrobatic, often more active than their monochrome cousins, and inexplicably less crowded.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">The base is big — expect 3 to 4 hours on foot, or use the internal shuttle if mobility is limited.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Cub sightings depend on the season’s births — autumn typically offers the best odds, but nothing is guaranteed. Manage expectations honestly: even without cubs, the morning adults deliver.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The practical playbook</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Book online in advance</strong> — real-name ticketing, passport required, and morning slots are the first to fill in high season.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Getting there is easy from central Chengdu: metro plus a short connection, ride-hailing, or the tourist shuttle lines — about 30-40 minutes depending on your base.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Pair it right: panda base in the early morning, then back to the city for the afternoon — Chengdu rewards slack afternoons (teahouse culture, the Wide and Narrow Alleys area, and the food, which deserves its own guide).</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Summer visitors: heat pushes pandas indoors to the air-conditioned enclosures earlier — another reason the morning matters even more in July and August.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Is it worth it — the honest verdict</h2>
            <p className="text-lg text-gray-700 mb-4">
              Yes — with the morning rule respected, it is one of the rare animal attractions that exceeds its reputation. The counter-arguments are real (crowds at peak hours, pandas that sleep through your visit if you mistime it) but they are avoidable with planning rather than inherent flaws. For most China itineraries, Chengdu earns its place on panda morning alone — the fact that the city is also China’s most beloved food capital is the argument that closes the deal.
            </p>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Panda base + city tours — one booking" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          title: 'Chengdu Panda Base Guide 2027: When to Go, What You’ll See, and Is It Worth It',
          description: 'Why morning is everything, what the pandas actually do, red pandas, and the honest verdict — the complete Chengdu panda guide.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/chengdu-panda-guide',
          category: 'Travel Guide',
          keywords: [
    'chengdu panda base guide',
    'chengdu panda research base tickets',
    'best time see pandas chengdu',
    'panda base worth it',
    'chengdu panda morning'
  ]
        }}
      />
    </div>
  )
}
