import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: '10 Ancient Chinese Attractions That Are Actually Worth It (2027 Guide) | Chinese Attractions',
  description: 'The honest top 10 ancient attractions in China: beyond the obvious three — the grottoes, buddhas and ancient towns most first-timers never hear about, ranked by real payoff.',
  keywords: [
    'ancient chinese attractions',
    'ancient sites china',
    'historical places china',
    '10 ancient chinese tourist attractions',
    'oldest attractions china'
  ],
  openGraph: {
    title: '10 Ancient Chinese Attractions That Are Actually Worth It (2027 Guide)',
    description: 'Beyond the obvious three — the grottoes, buddhas and ancient towns ranked by real payoff.',
    url: '/blog/ancient-chinese-attractions',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/ancient-chinese-attractions'
  }
}

export default function AncientAttractions() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Four thousand years of stone, wood and memory</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              10 Ancient Chinese Attractions
              <span className="block text-jade-200">Ranked by What They Actually Deliver</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              Everyone knows the big three — the list starts where the postcards stop
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The big three — and why they anchor but don’t complete the list</h2>
            <p className="text-lg text-gray-700 mb-4">
              The <strong>Great Wall</strong>, the <strong>Forbidden City</strong> and the <strong>Terracotta Army</strong> are mandatory for a reason — they are the densest concentration of imperial China you can see in a week. But they are also the China of crowds and queues. The entries below are what ancient China looks like when the tour buses thin out: equally old, often more affecting, and in several cases older than anything in Beijing.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The grottoes — China’s greatest art you never heard of</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Mogao Caves, Dunhuang</strong> — hundreds of painted Buddhist cave temples on the old Silk Road edge of the desert, some frescoes over 1,500 years old. Visits are guided and capped — arguably the single most important art site in China.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Longmen Grottoes, Luoyang</strong> — tens of thousands of Buddha statues carved into limestone cliffs along a river, culminating in the giant Vairocana — Tang-dynasty sculpture at monumental scale.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Dazu Rock Carvings, Chongqing</strong> — later, stranger, more narrative: Song-era carved cliff panels mixing Buddhist, Confucian and everyday scenes — the most human of the three.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The giants and the living towns</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Leshan Giant Buddha, Sichuan</strong> — a 71-meter Tang-dynasty Buddha carved into a cliff where three rivers meet, a day trip from Chengdu. See it from the boat for scale, then climb down beside it for vertigo.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Pingyao Ancient City, Shanxi</strong> — the best-preserved walled Ming-Qing town in China: not a reconstruction but a surviving banking city, walkable walls included.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>The Temple of Heaven, Beijing</strong> — often treated as a sideshow to the Forbidden City; architecturally it is the purer masterpiece, and the surrounding park is the best people-watching in the capital.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>The Potala Palace, Lhasa</strong> — the thousand-room palace-monastery rising over Lhasa — logistically demanding (Tibet entry rules apply to foreign travelers) but unmatched as a place where faith, power and altitude fuse.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">How to use this list honestly</h2>
            <p className="text-lg text-gray-700 mb-4">
              No first trip covers all ten — geography forbids it: Dunhuang sits far west, Lhasa requires permits and acclimatization, the grottoes scatter across provinces. The realistic play: anchor on the big three, then add one or two deep cuts matching your route — Leshan pairs with Chengdu, Longmen is a fast stop on the Beijing-Xi’an rail axis, Pingyao a detour between the two capitals. The sites that require real effort — Mogao, Potala — are the ones travelers describe decades later. Plan them deliberately rather than hoping they fit.
            </p>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Ancient China tours — the silk road and beyond" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          title: '10 Ancient Chinese Attractions That Are Actually Worth It (2027 Guide)',
          description: 'Beyond the obvious three — the grottoes, buddhas and ancient towns ranked by real payoff.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/ancient-chinese-attractions',
          category: 'Travel Guide',
          keywords: [
    'ancient chinese attractions',
    'ancient sites china',
    'historical places china',
    '10 ancient chinese tourist attractions',
    'oldest attractions china'
  ]
        }}
      />
    </div>
  )
}
