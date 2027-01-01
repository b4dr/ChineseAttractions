import Link from 'next/link'
import { Plane, Clock, AlertCircle, CheckCircle, XCircle, ArrowRight, Shield, FileText } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'China Visa-Free Countries 2027: The Full 49-Country List (Valid to Dec 2028) | Chinese Attractions',
  description: 'China visa-free entry explained for 2027: the 49 eligible countries, 30-day rules, what is still forbidden, and how Americans can use the 240-hour transit instead. Verified at official sources.',
  keywords: [
    'china visa free countries',
    'is china still visa free in 2027',
    'china visa free 30 days',
    'china visa-free policy 2027',
    'china visa exemption countries list',
    '240 hour transit china',
    'china visa free uk',
    'china visa free canada',
    'do americans need visa for china'
  ],
  openGraph: {
    title: 'China Visa-Free Countries 2027: The Full 49-Country List (Valid to Dec 2028)',
    description: 'The 49 eligible countries, 30-day rules, and the 240-hour transit option for Americans — verified at official sources.',
    url: '/blog/china-visa-free-countries',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/china-visa-free-countries'
  }
}

const regions = [
  {
    name: 'Europe — 35 countries',
    countries: 'Andorra, Austria, Belgium, Bulgaria, Croatia, Cyprus, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Luxembourg, Malta, Monaco, Montenegro, Netherlands, North Macedonia, Norway, Poland, Portugal, Romania, Russia, Slovakia, Slovenia, Spain, Sweden, Switzerland, United Kingdom'
  },
  {
    name: 'Asia — 6 countries',
    countries: 'Bahrain, Japan, Kuwait, Oman, Saudi Arabia, South Korea'
  },
  {
    name: 'Americas — 6 countries',
    countries: 'Argentina, Brazil, Canada, Chile, Peru, Uruguay'
  },
  {
    name: 'Oceania — 2 countries',
    countries: 'Australia, New Zealand'
  }
]

export default function ChinaVisaFreePage() {
  return (
    <div className="min-h-screen bg-paper-100">
      {/* Hero */}
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <Plane className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Verified at official sources — December 2026</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              China Visa-Free Countries
              <span className="block text-jade-200">The 2027 Guide: 49 Nations, 30 Days, No Visa</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              Extended to December 31, 2028 — here is exactly who qualifies, what the rules really say, and what everyone else should do
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#country-list" className="btn-primary bg-white text-jade-700 hover:bg-jade-50">
                Check the country list
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link href="#americans" className="bg-yellow-500 text-jade-200 px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors border-2 border-yellow-400">
                US passport? Read this
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The timeline */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What changed in December 2026 — and why most travel sites are wrong right now</h2>
            <p className="text-lg text-gray-700 mb-4">
              China&apos;s unilateral visa-free policy was originally set to <strong>expire on December 31, 2026</strong>. For months,
              travel sites hedged every sentence with &quot;subject to extension.&quot; On <strong>December 1, 2026</strong>, China&apos;s
              Ministry of Foreign Affairs ended the uncertainty: the policy is extended until <strong>December 31, 2028</strong>,
              and the list grew to <strong>49 countries</strong> — with the United Kingdom, Canada, Russia and Sweden among the
              most notable additions.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              If your passport is on the list, you can enter China for tourism, business, visiting family or friends,
              exchanges or transit — <strong>no visa application, no fee, no appointment</strong> — for stays of up to
              <strong> 30 days per entry</strong>. You walk up to immigration with your passport like a tourist anywhere else.
            </p>
            <div className="bg-green-50 border-l-4 border-green-600 p-5">
              <p className="text-gray-800">
                <strong>Sources, not hearsay:</strong> MFA notice of December 1, 2026 (cs.mfa.gov.cn), the National Immigration
                Administration policy interpretation, and confirming notices published by Chinese embassies and consulates
                worldwide in the days that followed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Country list */}
      <section id="country-list" className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">The 49 visa-free countries, in full</h2>
            <p className="text-lg text-gray-700 mb-6">
              Ordinary passport holders only — diplomatic and service passports follow separate agreements.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {regions.map((r) => (
                <div key={r.name} className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold text-red-700 mb-3">{r.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{r.countries}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-5">
              <p className="text-gray-800 font-semibold mb-1">Notable absences</p>
              <p className="text-gray-700">
                The <strong>United States</strong>, India, and most of Africa and the Middle East are not on the unilateral list.
                Americans do have a partial workaround — the 240-hour transit scheme, explained below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C-ETA breaking news */}
      <section className="py-12 bg-red-50 border-y-4 border-red-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
              <h2 className="text-3xl font-bold text-gray-900">New layer just announced: the C-ETA declaration</h2>
            </div>
            <p className="text-lg text-gray-800 mb-4">
              On <strong>December 31, 2026</strong> — the same week the extension was confirmed — Chinese embassies published
              a second wave of notices: visa-free entry now gets an electronic pre-travel declaration, the
              <strong> China Electronic Travel Authorization (C-ETA)</strong>. It launches <strong>January 4, 2027</strong> for
              visa-free travelers from <strong>Japan, South Korea, New Zealand and Peru</strong>, becomes
              <strong> mandatory for them on April 1, 2027</strong>, and is filed once every two years on the official MFA portal.
            </p>
            <p className="text-lg text-gray-800 mb-4">
              If your country is on the list above but is not one of those four — nothing is required of you today.
              But this is how these systems always go: pilot first, expansion after. Check before you fly, and read the
              full breakdown — timeline, portal, what is confirmed vs. what is still unknown — in our dedicated guide.
            </p>
            <div className="text-center mt-6">
              <Link href="/blog/china-ceta-guide" className="inline-flex items-center bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors">
                Read the C-ETA guide
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">What visa-free entry actually means — the rules in plain English</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-7 h-7 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">30 days per entry, counted from the day after arrival</p>
                  <p className="text-gray-700">Land on March 1, leave by March 31. Overstaying a visa-free entry is treated like any overstay — fines, possible detention, and future entry bans. Set the alarm.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-7 h-7 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Tourism, business, family visits, exchanges, transit — all covered</p>
                  <p className="text-gray-700">The permitted purposes are broad. What is never covered: paid work, formal study, and journalism. Those still require the matching visa category, no matter how short the stay.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <AlertCircle className="w-7 h-7 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Accommodation registration is still mandatory</p>
                  <p className="text-gray-700">Chinese law requires foreigners to register their address within 24 hours of arrival (72 in rural areas). Hotels do this automatically when you check in — but if you stay with friends or in an unregistered rental, you must register at the local police station yourself. Travelers skip this constantly; it is still the law.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <AlertCircle className="w-7 h-7 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Bring proof of your plans</p>
                  <p className="text-gray-700">Visa-free does not mean question-free. Border officers can ask for a return or onward ticket, hotel bookings, and a rough itinerary. Have them on your phone at minimum. Entry is never guaranteed by any policy — final discretion sits with the officer in front of you.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <XCircle className="w-7 h-7 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Longer than 30 days? The exemption stops helping you</p>
                  <p className="text-gray-700">There is no extension mechanism inside the visa-free scheme — if your plan needs 31+ days in a single stay, apply for the proper visa instead. The full application process is in our <Link href="/blog/china-visa-requirements-2025" className="text-red-700 font-semibold underline">China visa requirements guide</Link>.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Americans */}
      <section id="americans" className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-jade-700 text-white px-8 py-5">
                <h2 className="text-2xl md:text-3xl font-bold">US passport holders: the 240-hour back door</h2>
              </div>
              <div className="p-8">
                <p className="text-lg text-gray-800 mb-4">
                  The United States is not on the 49-country visa-free list — but Americans are on a different one.
                  The <strong>240-hour (10-day) visa-free transit</strong> scheme covers 57 countries including the US,
                  the UK and Russia, and it is dramatically underused.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-jade-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700"><strong>The deal:</strong> transit through China on the way to a third country or region, and you can stay up to 10 days without any visa — entering through any of <strong>65 designated ports across 24 provinces</strong>, with travel permitted inside the designated areas.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-jade-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700"><strong>The catch that defines everything:</strong> you must hold a confirmed onward ticket to a third country — not back to the US. Los Angeles → Shanghai → Tokyo qualifies. Los Angeles → Shanghai → Los Angeles does not. Hong Kong, Macau and Taiwan count as third regions for this rule, which makes the classic move a cheap hop to Hong Kong at the end.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-jade-600 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700"><strong>What you can do:</strong> sightseeing, business meetings, visiting friends and family. What you cannot: work, study, or reporting. Same boundaries as the visa-free scheme — enforced the same way.</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-6">
                  Ten days is enough for Beijing-Xi&apos;an-Shanghai done properly, or a deep dive into one region. If your trip
                  is longer or a genuine round trip, the L tourist visa remains the answer — the process is fully broken down in
                  our <Link href="/blog/china-visa-requirements-2025" className="text-red-700 font-semibold underline">visa requirements guide</Link>.
                </p>
                <div className="bg-jade-50 rounded-xl p-5 text-center">
                  <p className="text-gray-800 font-semibold mb-3">Not sure which scheme fits your itinerary?</p>
                  <Link href="/tools/visa-free-transit-checker" className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
                    Run the transit checker
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Entry sorted — now the fun part" sub="Top-rated China tours · Free cancellation" cta="Browse China tours" />

      {/* FAQ-ish practical close */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">The questions everyone asks next</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Can I leave and come back for another 30 days?</h3>
                <p className="text-gray-700">The policy caps each stay at 30 days, not the number of entries — and travelers do use it repeatedly. But border officers watch patterns: back-to-back re-entries start to look like de facto residence or work, which is exactly what the scheme forbids. Occasional trips are fine; serial border-hopping invites questions you do not want.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Does my passport need six months of validity?</h3>
                <p className="text-gray-700">Chinese law requires a valid passport at entry — the strict six-month rule is not written into the visa-free notices. In practice, airlines apply their own document checks and many enforce six months because China appears that way in their systems. Traveling on less than six months validity is asking for a check-in desk argument. Renew first.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">What if I overstay by accident?</h3>
                <p className="text-gray-700">Go to the local exit-entry administration before departure, not after being caught — self-reporting measurably softens outcomes. Overstays mean fines at minimum, and the entry record follows you. The 30-day count is the one number on this page you cannot treat loosely.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Does this cover Hong Kong and Macau?</h3>
                <p className="text-gray-700">Different systems entirely — Hong Kong and Macau run their own immigration, and most Western passports already enter both visa-free. The schemes on this page concern mainland China. A mainland trip that starts or ends in Hong Kong is still governed by mainland rules for the mainland portion.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mesh */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Keep planning your trip</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="/blog/china-visa-requirements-2025" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Need the actual visa? Full L visa process</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
          <a href="/blog/china-travel-insurance-guide-2026" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">China travel insurance guide</span>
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
          title: 'China Visa-Free Countries 2027: The Full 49-Country List',
          description: 'China visa-free entry explained for 2027: the 49 eligible countries, 30-day rules, and the 240-hour transit option.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2026-12-28',
          dateModified: '2026-12-28',
          url: '/blog/china-visa-free-countries',
          category: 'Travel Guide',
          keywords: ['china visa free countries', 'china visa free 2027', '240 hour transit china']
        }}
      />

      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Go deeper</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="/blog/china-240-hour-transit-guide" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500"><span className="font-semibold text-gray-800">240-hour transit: 10 days without a visa</span><span className="text-sm text-red-600 block mt-1">Read the guide →</span></a>
        </div>
      </section>
    </div>
  )
}
