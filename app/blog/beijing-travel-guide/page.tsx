import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Beijing Travel Guide 2027: The Capital in 3-4 Days, Honestly Planned | Chinese Attractions',
  description: 'The complete Beijing guide: Forbidden City, Great Wall, hutongs and food — the realistic 3-4 day plan, what to book in advance, and the mistakes first-timers make.',
  keywords: [
    'beijing travel guide 2027',
    'beijing itinerary 3 days',
    'beijing attractions',
    'capital of china travel',
    'visiting beijing first time'
  ],
  openGraph: {
    title: 'Beijing Travel Guide 2027: The Capital in 3-4 Days, Honestly Planned',
    description: 'Forbidden City, Great Wall, hutongs — the realistic 3-4 day Beijing plan, honestly planned.',
    url: '/blog/beijing-travel-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/beijing-travel-guide'
  }
}

export default function BeijingGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">The capital of emperors — and of crowds, unless you plan</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Beijing:
              <span className="block text-jade-200">The 3-4 Day Guide That Respects Your Time</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              The imperial essentials, the hutong soul, and the booking rules that decide everything
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The spine of the visit — what Beijing is actually for</h2>
            <p className="text-lg text-gray-700 mb-4">
              Beijing is China’s imperial dossier: the <strong>Forbidden City</strong> at its center, the Temple of Heaven to the south, the Summer Palace to the northwest, and the Great Wall snaking along the northern mountains. Add the hutongs — the old alley neighborhoods that survived the bulldozers — and you have the complete picture: monumentality above, intimate lane life below. Three days covers the essentials with discipline; four lets the city breathe.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The booking rules that decide the whole trip</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700"><strong>The Forbidden City sells out</strong> — tickets release days ahead online, real-name, passport required, and in season they vanish. Book the moment your dates are firm.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Same logic, softer pressure, for the National Museum and other majors — China’s top sites are reservation-first now, walk-ins are the exception.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Monday closure is the classic trap: many Beijing museums close Mondays — check before you structure the week.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The realistic three-day skeleton</h2>
            <p className="text-lg text-gray-700 mb-4">
              Day one, the center: Forbidden City in the morning slot (enter south, exit north), then Jingshan Park across the street for the rooftop panorama of the golden roofs — the best cheap view in China — and the hutongs around the Drum Tower in the late afternoon. Day two, the wall: Mutianyu as the default right section, back in the city for a duck dinner. Day three, the counterpoints: Temple of Heaven in the morning when the parks are full of local life — tai chi, cards, opera fragments — then the Summer Palace for the afternoon. With a fourth day, slow down: the Lama Temple, the Confucius Temple street, more hutong time, and the 798 art district if contemporary China interests you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The mistakes first-timers make</h2>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Underestimating distances — Beijing is vast, and its subway is excellent: use it as the spine rather than enduring the traffic.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Scheduling the Forbidden City in the afternoon — the complex is huge, entry is timed, and late slots compress the visit.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Skipping the hutongs for more monuments — Beijing’s soul is in the lanes; the monuments are the body. You need both.</p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Forbidden City, wall, hutongs — book together" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          <a href="/blog/great-wall-which-section" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Which Great Wall section: honest comparison</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'Beijing Travel Guide 2027: The Capital in 3-4 Days, Honestly Planned',
          description: 'Forbidden City, Great Wall, hutongs — the realistic 3-4 day Beijing plan, honestly planned.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/beijing-travel-guide',
          category: 'Travel Guide',
          keywords: [
    'beijing travel guide 2027',
    'beijing itinerary 3 days',
    'beijing attractions',
    'capital of china travel',
    'visiting beijing first time'
  ]
        }}
      />
    </div>
  )
}
