import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Xi’an Travel Guide 2027: Beyond the Terracotta Army — the Walled City in 2 Days | Chinese Attractions',
  description: 'The complete Xi’an guide: the bikeable city wall, Muslim Quarter, pagodas and the terracotta day — how long Xi’an really needs and how to structure it.',
  keywords: [
    'xian travel guide',
    'things to do in xian',
    'xian city wall bike',
    'xian muslim quarter',
    'xian itinerary 2 days'
  ],
  openGraph: {
    title: 'Xi’an Travel Guide 2027: Beyond the Terracotta Army — the Walled City in 2 Days',
    description: 'The bikeable city wall, Muslim Quarter, pagodas and the terracotta day — Xi’an in 2 days, honestly planned.',
    url: '/blog/xian-travel-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/xian-travel-guide'
  }
}

export default function XianGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">The ancient capital — thirteen dynasties deep</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Xi’an:
              <span className="block text-jade-200">The 2-Day Guide Beyond the Warriors</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              Everyone comes for the terracotta army — the walled city itself is what makes them stay
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Why Xi’an is more than a terracotta detour</h2>
            <p className="text-lg text-gray-700 mb-4">
              Xi’an was China’s capital for thirteen dynasties — the city where the Silk Road began, older and once grander than Beijing. Most travelers treat it as a one-night terracotta army stopover and miss the point: Xi’an is one of the few Chinese cities that still has its <strong>complete Ming-era city wall</strong>, a Muslim Quarter that is a feast disguised as a neighborhood, and layers of Tang-dynasty memory in its pagodas. Two days is the honest minimum; three is not wasted.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The city wall — the best hour in Xi’an, full stop</h2>
            <p className="text-lg text-gray-700 mb-4">
              The wall is the experience everyone undersells: roughly <strong>14 km</strong> of intact Ming fortification forming a perfect rectangle around the old city — and you can <strong>cycle on top of it</strong>. Rent a bike at one of the gates, ride the full circuit in 1.5 to 2 hours, and read the city below: bell towers, rooftops, street life, the contrast of old inside and new outside. Go late afternoon for the light and stay for the lamps. If you do one thing in Xi’an beyond the warriors, it is this.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Muslim Quarter and the food map</h2>
            <p className="text-lg text-gray-700 mb-4">
              Behind the Drum Tower, the Muslim Quarter is Xi’an’s second center of gravity — the historic home of the city’s Hui community and a dense lattice of food lanes. This is where you eat the Xi’an canon: <strong>biangbiang noodles</strong> (the wide belt-noodles with the famously complex character), <strong>roujiamo</strong> (the Xi’an answer to the burger, pork or beef in baked flatbread), yangrou paomo (lamb soup with crumbled bread, the local ritual), persimmon cakes and pomegranate juice in season. Come hungry, come in the evening, and let the smoke and noise do the rest.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The structure that works</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Day one:</strong> terracotta army in the early morning (it is 40 km out — see the dedicated guide), back for the Muslim Quarter evening.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Day two:</strong> city wall by bike, the Bell and Drum Towers at the center, the Big Wild Goose Pagoda and its evening fountain show in the south.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">With a third day: the Shaanxi History Museum — one of China’s finest, free but reservation-mandatory — and the Small Wild Goose Pagoda’s calmer grounds.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Xi’an pairs naturally with Beijing on the high-speed rail — about 4.5 to 6 hours depending on the train — making the classic Beijing-Xi’an-Shanghai triangle the backbone of a first China trip.</p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Xi’an tours — wall, warriors, food" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          <a href="/blog/terracotta-army-visitor-guide" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Terracotta Army: the complete visitor guide</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'Xi’an Travel Guide 2027: Beyond the Terracotta Army — the Walled City in 2 Days',
          description: 'The bikeable city wall, Muslim Quarter, pagodas and the terracotta day — Xi’an in 2 days, honestly planned.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/xian-travel-guide',
          category: 'Travel Guide',
          keywords: [
    'xian travel guide',
    'things to do in xian',
    'xian city wall bike',
    'xian muslim quarter',
    'xian itinerary 2 days'
  ]
        }}
      />
    </div>
  )
}
