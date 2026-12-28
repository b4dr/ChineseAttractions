import Link from 'next/link'
import { ArrowRight, MapPin, Clock, AlertCircle, CheckCircle, Calendar } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'Harbin Ice Festival 2027: Dates, Tickets, and Surviving the Cold (Honest Guide) | Chinese Attractions',
  description: 'The complete Harbin Ice and Snow Festival guide: what the three venues are, when to go in January-February, how cold it really gets, and whether it is worth the detour.',
  keywords: [
    'harbin ice festival 2027',
    'harbin ice and snow world',
    'harbin ice festival dates',
    'harbin winter travel',
    'harbin ice festival worth it'
  ],
  openGraph: {
    title: 'Harbin Ice Festival 2027: Dates, Tickets, and Surviving the Cold (Honest Guide)',
    description: 'What the three venues are, when to go, how cold it really gets — the honest Harbin Ice Festival guide.',
    url: '/blog/harbin-ice-festival-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/harbin-ice-festival-guide'
  }
}

export default function HarbinGuide() {
  return (
    <div className="min-h-screen bg-paper-100">
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Heilongjiang — China’s frozen cathedral city</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The Harbin Ice Festival:
              <span className="block text-jade-200">Beautiful, Brutal, and Worth It If You Dress Right</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              The world’s largest ice festival is happening now — here is how to do it without freezing or regret
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What the festival actually is — three venues, not one</h2>
            <p className="text-lg text-gray-700 mb-4">
              The Harbin International Ice and Snow Sculpture Festival is the largest event of its kind in the world, held every winter in China’s far northeast. First-timers miss that it is really three separate sites: <strong>Ice and Snow World</strong> — the famous one, a literal city of illuminated ice buildings you walk through at night; <strong>Sun Island</strong> — the snow sculpture expo, monumental carvings best seen by day; and <strong>Zhaolin Park</strong> — the traditional ice lantern fair, smaller and more local. They are separately ticketed and separately located: plan them as at least an evening plus a day.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Dates follow the same broad pattern every year: the festival season centers on <strong>January and February</strong>, with venues typically opening around the turn of the year and running as long as the cold holds — exact dates are announced each season, so verify before booking flights.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Ice and Snow World — the headliner, honestly described</h2>
            <p className="text-lg text-gray-700 mb-4">
              Photos undersell it, which almost never happens. Ice and Snow World is built each winter from blocks cut out of the frozen Songhua River — full-scale buildings, towers, bridges and ice slides, lit from inside with colored light after dark. It is genuinely one of the most surreal nightscapes in Asia. The honest caveats: it is crowded in peak season, it is entirely outdoors, and the cold is not decorative — at night you are standing on ice, in wind, deep below freezing. The slides and attractions inside involve queues in that cold. This place rewards preparation and punishes improvisation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The cold: the part nobody photographs</h2>
            <p className="text-lg text-gray-700 mb-4">
              Harbin in January sits around <strong>-13 to -25°C</strong> most days, with wind. This is manageable — and honestly part of the adventure — but only with the right armor: thermal base layers, real down, insulated boots rated for snow, liner gloves under mittens, and heat packs for pockets and phone (batteries die fast in deep cold). Cover every gap: the wind finds them. Inside venues, take warming breaks in the heated shelters — nobody toughs out four hours straight, and frostbite is not a story you want to bring home.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Is it worth the detour — the honest verdict</h2>
            <p className="text-lg text-gray-700 mb-4">
              Harbin is far — a flight or a long train ride from the Beijing-Shanghai axis — and the festival is essentially the only reason most travelers go in winter. Verdict: if you are in China between late December and February and can spare two days, it is one of the most unique spectacles on Earth and completely unlike anything else in the country — go. Bonus argument: Harbin’s Russian-era architecture and food (the city was built by the Trans-Siberian railway era) make it interesting even beyond the ice. If your trip is short and spring-autumn, skip without regret — the festival is seasonal by nature.
            </p>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Go in <strong>January or early February</strong> for the fullest displays — sculptures degrade as the season warms.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Book hotels early — the festival is peak season in Harbin, not off-season.</p>
            </div>
            <div className="flex items-start gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Pair Ice and Snow World at night with Sun Island the next morning — the natural pairing rhythm.</p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Harbin winter tours — transport in the cold solved" sub="Top-rated tours · Free cancellation" cta="Browse China tours" />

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
          title: 'Harbin Ice Festival 2027: Dates, Tickets, and Surviving the Cold (Honest Guide)',
          description: 'What the three venues are, when to go, how cold it really gets — the honest Harbin Ice Festival guide.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/harbin-ice-festival-guide',
          category: 'Travel Guide',
          keywords: [
    'harbin ice festival 2027',
    'harbin ice and snow world',
    'harbin ice festival dates',
    'harbin winter travel',
    'harbin ice festival worth it'
  ]
        }}
      />
    </div>
  )
}
