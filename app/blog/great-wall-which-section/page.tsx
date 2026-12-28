import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Which Great Wall Section to Visit 2027: Badaling vs Mutianyu vs Jinshanling (Honest Comparison) | Chinese Attractions',
  description: 'The Great Wall section chooser: Badaling crowds vs Mutianyu balance vs Jinshanling wild beauty — which one fits your trip, honestly compared with logistics.',
  keywords: [
    'which great wall section to visit',
    'badaling or mutianyu',
    'great wall sections comparison',
    'best part of great wall of china',
    'jinshanling great wall'
  ],
  openGraph: {
    title: 'Which Great Wall Section to Visit 2027: Badaling vs Mutianyu vs Jinshanling (Honest Comparison)',
    description: 'Badaling vs Mutianyu vs Jinshanling — which Great Wall section fits your trip, honestly compared.',
    url: '/blog/great-wall-which-section',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/great-wall-which-section'
  }
}

export default function GreatWallSections() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">The question every Beijing traveler must answer</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Which Great Wall Section?
              <span className="block text-jade-200">The Honest Comparison Nobody Gives You</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              They are not interchangeable — choose wrong and the wall becomes a queue, choose right and it becomes the trip
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The frame: restored easy vs restored balanced vs half-wild</h2>
            <p className="text-lg text-gray-700 mb-4">
              The Great Wall near Beijing is not one destination — it is a string of very different experiences. The three that matter for almost every traveler: <strong>Badaling</strong> (the famous, fully-restored, easiest and most crowded), <strong>Mutianyu</strong> (restored, beautiful, busy but sane), and <strong>Jinshanling</strong> (half-restored, half-wild, far fewer people). Everything else — Jiankou, Simatai, Huanghuacheng — is a variation on these three poles.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Badaling: the one you have heard of, honestly assessed</h2>
            <p className="text-lg text-gray-700 mb-4">
              Badaling is the most visited stretch of wall on Earth — closest to Beijing, reachable by train and bus with zero friction, fully restored, wheelchair-accessible in parts. It is also, on a summer weekend or Chinese holiday, a conveyor belt of humanity where the wall itself disappears under the crowd. Verdict: legitimate if you have half a day, limited mobility, or travel with small kids on a tight schedule. Otherwise it is the worst ratio of effort to reward of the three.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Mutianyu: the default right answer</h2>
            <p className="text-lg text-gray-700 mb-4">
              Mutianyu is the balanced choice and the one we recommend to most travelers: a beautifully restored section in a forested valley, about 90 minutes from Beijing, with a cable car up, a chairlift option, and — gloriously — <strong>a toboggan ride down</strong> that no other section offers. The wall here winds over ridges with big views, the crowds exist but breathe, and the logistics are simple by tour or bus. For a first visit in normal conditions, this is the answer.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Jinshanling: the wall the photos promise</h2>
            <p className="text-lg text-gray-700 mb-4">
              Jinshanling is for travelers who want the wall as a place rather than an attraction: half-restored and half-crumbled, watchtowers in states of romantic decay, long empty ridges, and hiking that feels like discovery. It is farther (about 2.5 hours), less convenient, and the walking is real — unrestored sections demand proper shoes and care. Photographers and hikers: this is your wall. The classic play is the Jinshanling-to-Simatai-west hike when open — check current access, as sections periodically close for conservation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The decision matrix, in plain words</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Half a day, mobility limits, small kids:</strong> Badaling — accept the crowd, go early on a weekday.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>First time, normal fitness, want beauty + ease:</strong> Mutianyu — the default right answer.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Photographer, hiker, hate crowds, have a full day:</strong> Jinshanling.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Whatever the section:</strong> weekdays beat weekends, mornings beat afternoons, and Chinese public holidays transform every section into a wall of people — check the calendar before picking the date.</p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Wall tours with transport solved" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          <a href="/blog/beijing-travel-guide" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Beijing in 3-4 days: the honest plan</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'Which Great Wall Section to Visit 2027: Badaling vs Mutianyu vs Jinshanling (Honest Comparison)',
          description: 'Badaling vs Mutianyu vs Jinshanling — which Great Wall section fits your trip, honestly compared.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/great-wall-which-section',
          category: 'Travel Guide',
          keywords: [
    'which great wall section to visit',
    'badaling or mutianyu',
    'great wall sections comparison',
    'best part of great wall of china',
    'jinshanling great wall'
  ]
        }}
      />
    </div>
  )
}
