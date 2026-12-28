import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Zhangjiajie Travel Guide 2027: Avatar Mountains, Golden Whip Stream and the Glass Bridge | Chinese Attractions',
  description: 'The complete Zhangjiajie guide: national forest park areas explained, Golden Whip Stream, how many days you need, tickets, and when the Avatar mountains are actually visible.',
  keywords: [
    'zhangjiajie travel guide',
    'how to get to golden whip stream',
    'avatar mountains china',
    'zhangjiajie glass bridge',
    'zhangjiajie national forest park tickets'
  ],
  openGraph: {
    title: 'Zhangjiajie Travel Guide 2027: Avatar Mountains, Golden Whip Stream and the Glass Bridge',
    description: 'National park areas explained, Golden Whip Stream, how many days, and when the Avatar mountains are actually visible.',
    url: '/blog/zhangjiajie-travel-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/zhangjiajie-travel-guide'
  }
}

export default function ZhangjiajieGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Hunan — the landscape that invented Avatar’s floating mountains</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Zhangjiajie:
              <span className="block text-jade-200">The Complete Guide to the Vertical Wilderness</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              The park is huge and confusing — here is the map in words, with the honest day count
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What Zhangjiajie actually is — orienting the maze</h2>
            <p className="text-lg text-gray-700 mb-4">
              First, kill the confusion: Zhangjiajie is a city, and the scenery sits in a huge park complex north of it — the <strong>Wulingyuan scenic area</strong>, a UNESCO World Heritage site. Inside that complex are several distinct zones: the <strong>National Forest Park</strong> (the classic stone pillars), <strong>Tianzi Mountain</strong>, <strong>Yuanjiajie</strong> (the Avatar fame), and separately the <strong>Grand Canyon with its glass bridge</strong> and <strong>Tianmen Mountain</strong> at the city’s edge. They are not one site — treating them as one day is the classic first-timer mistake.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              The stone forest itself: thousands of quartz-sandstone pillars, some over 200 meters tall, eroded into vertical towers. When clouds move through the valley, the pillars float — this is what inspired the floating mountains of Avatar, and no photo has ever over-sold it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Golden Whip Stream — the walk everyone searches for</h2>
            <p className="text-lg text-gray-700 mb-4">
              Golden Whip Stream (Jinbian Xi) is the park’s signature valley walk: a flat, shaded trail of roughly <strong>7 km</strong> following a clear stream between the pillars — the pillars seen from below, at eye level, with monkeys watching from the trees. It is the rarest thing in Zhangjiajie: spectacular and effortless at once.
            </p>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>How to get there:</strong> enter the park through the main Forest Park gate — the stream path starts almost immediately. Most visitors walk the full valley in 2.5 to 3.5 hours at photo pace.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">The walk pairs naturally with the ascent to Yuanjiajie at its far end — that is the classic full day.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Keep food sealed — the macaques are bold, fast, and completely unimpressed by tourists.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The honest day count and the park logic</h2>
            <p className="text-lg text-gray-700 mb-4">
              The park ticket is valid for multiple days — because it needs to be. The realistic minimum: <strong>two full days</strong> for the forest park proper (one for the valley floor and Golden Whip Stream, one for the pillar tops at Yuanjiajie and Tianzi). Add a day if you want the Grand Canyon glass bridge or Tianmen Mountain — both are separate sites, not part of Wulingyuan.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Inside the park, free shuttle buses connect the zones, and vertical connections are by cable car, elevator or long stairs — the <strong>Bailong Elevator</strong>, a glass lift built against a cliff face, is the famous one. Queues in high season are the real boss fight: start at opening time, and the mountains are yours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">When the mountains actually show themselves</h2>
            <p className="text-lg text-gray-700 mb-4">
              The pillars vanish in fog — and fog is common. The best odds: <strong>April to June and September to November</strong>, with autumn giving the clearest air. After rain clears is the magic window — clouds pour between the pillars and the floating-mountains effect happens live. Winter is cold, quiet and occasionally snow-dusted (gorgeous, but some paths close). Summer means crowds and haze. Whatever the season: check the morning visibility before committing to the expensive vertical ascents — the valley floor walks deliver even in mist.
            </p>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Tours inside the park — skip the queue logic" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          title: 'Zhangjiajie Travel Guide 2027: Avatar Mountains, Golden Whip Stream and the Glass Bridge',
          description: 'National park areas explained, Golden Whip Stream, how many days, and when the Avatar mountains are actually visible.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/zhangjiajie-travel-guide',
          category: 'Travel Guide',
          keywords: [
    'zhangjiajie travel guide',
    'how to get to golden whip stream',
    'avatar mountains china',
    'zhangjiajie glass bridge',
    'zhangjiajie national forest park tickets'
  ]
        }}
      />
    </div>
  )
}
