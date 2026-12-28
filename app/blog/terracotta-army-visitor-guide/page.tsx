import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Terracotta Army Visitor Guide 2027: Tickets, Pits, and How to Get There from Xi’an | Chinese Attractions',
  description: 'The complete Terracotta Army visitor guide: what the 8,000 warriors actually are, which pits matter, how to get there from Xi’an, and the mistakes that waste your visit.',
  keywords: [
    'terracotta army tickets',
    'terracotta warriors how many',
    'visiting terracotta army from xian',
    'terracotta army guide 2027',
    'how many sculptures terracotta army'
  ],
  openGraph: {
    title: 'Terracotta Army Visitor Guide 2027: Tickets, Pits, and How to Get There from Xi’an',
    description: 'What the 8,000 warriors actually are, which pits matter, how to get there from Xi’an — the complete visitor guide.',
    url: '/blog/terracotta-army-visitor-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/terracotta-army-visitor-guide'
  }
}

export default function TerracottaArmyGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Xi’an, Shaanxi — the 8th wonder, honestly rated</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The Terracotta Army:
              <span className="block text-jade-200">The Visitor Guide That Answers the Real Questions</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              How many sculptures there really are, what each pit contains, and how to do the visit right from Xi’an
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">How many warriors are there really — the honest number</h2>
            <p className="text-lg text-gray-700 mb-4">
              The figure everyone quotes is <strong>about 8,000 warriors</strong> — and it is an estimate, not a count. Based on the excavated density, archaeologists project the full complex holds roughly <strong>8,000 soldiers, 130 chariots, 520 horses and 150 cavalry horses</strong>, most of it still buried. What you see in the pits today is a fraction of what lies underground — and that is deliberate, for reasons explained below.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Every figure is different: height, armor, hairstyle, face — the statues were assembled from modular parts but finished by hand, which is why no two heads match. Ranks are legible in the details: generals stand taller, officers wear different knots than infantry. This is not a crowd of statues; it is an army frozen with its chain of command intact.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The three pits — what each one is and which matters</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Pit 1 is the one.</strong> The largest hangar, the infantry massed in battle formation — the image you have in mind when you think of the Terracotta Army. If your time is short, this is where it goes.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Pit 2</strong> holds the more complex combined-arms formations — cavalry, archers, chariots — smaller but tactically more interesting.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Pit 3</strong> is tiny and crucial: the command post, with officers and a war chariot — the headquarters from which the whole clay army was meant to be run.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>The bronze chariots</strong> — two half-scale bronze chariots with horses and drivers, masterpieces of metalwork — are displayed separately and reward unhurried attention.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Why most of the army is still underground</h2>
            <p className="text-lg text-gray-700 mb-4">
              The warriors were painted in vivid colors — and the pigment flakes off within minutes of exposure to air. This is the honest reason the excavation is partial: archaeologists deliberately leave most of the army buried <strong>until conservation science can protect the paint</strong>. What looks like an unfinished dig is actually a decision — the Chinese state is waiting for technology to catch up with the treasure. Stand at Pit 1 knowing that the army you see is the vanguard of a far larger one still sleeping under your feet.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Getting there from Xi’an — the practical truth</h2>
            <p className="text-lg text-gray-700 mb-4">
              The site sits about 40 km east of Xi’an, near the town of Lintong. The sane options: tourist shuttle buses from the city, the official tourism bus lines from Xi’an railway station area, ride-hailing apps, or an organized half-day tour that handles the queue logistics. Expect the round trip plus visit to eat most of a day — pair it with the Huaqing hot springs complex nearby if you want the full Lintong day, or keep the afternoon for Xi’an’s city wall and Muslim Quarter.
            </p>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Book the entry online in advance</strong> — real-name ticketing is standard across major Chinese sites, and passports are required.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>Go early</strong> — the first hour after opening is the only quiet the main pit ever gets.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Skip the aggressive touts outside; the official audio guide or a vetted tour guide inside is worth it — the site is meaningless without its story.</p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Xi’an sorted? Lock the tours" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          <a href="/blog/xian-travel-guide" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Xi’an beyond the warriors: the 2-day guide</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'Terracotta Army Visitor Guide 2027: Tickets, Pits, and How to Get There from Xi’an',
          description: 'What the 8,000 warriors actually are, which pits matter, how to get there from Xi’an — the complete visitor guide.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/terracotta-army-visitor-guide',
          category: 'Travel Guide',
          keywords: [
    'terracotta army tickets',
    'terracotta warriors how many',
    'visiting terracotta army from xian',
    'terracotta army guide 2027',
    'how many sculptures terracotta army'
  ]
        }}
      />
    </div>
  )
}
