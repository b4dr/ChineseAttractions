import Link from 'next/link'
import { Plane, Clock, AlertCircle, CheckCircle, XCircle, ArrowRight, Shield, FileText, Globe } from 'lucide-react'
import { IMAGES } from '@/lib/images'
import SchemaMarkup from '@/components/SchemaMarkup'
import { Metadata } from 'next'
import InlineBookCTA from '@/components/InlineBookCTA'

export const metadata: Metadata = {
  title: 'China C-ETA 2027: New Electronic Travel Authorization Explained (Launches Jan 4) | Chinese Attractions',
  description: 'China C-ETA explained: the new electronic travel authorization launches January 4, 2027 for visa-free travelers from Japan, South Korea, New Zealand and Peru — mandatory April 1. What it means for all 49 visa-free countries.',
  keywords: [
    'china c-eta',
    'china eta',
    'china electronic travel authorization',
    'c-eta china requirements',
    'do i need eta for china',
    'china visa-free eta',
    'china travel authorization 2027'
  ],
  openGraph: {
    title: 'China C-ETA 2027: The New Entry Requirement Explained',
    description: 'Launches January 4, 2027 for visa-free travelers from 4 countries — mandatory April 1. What it means for everyone else.',
    url: '/blog/china-ceta-guide',
    type: 'article'
  },
  alternates: {
    canonical: '/blog/china-ceta-guide'
  }
}

const timeline = [
  {
    date: 'January 4, 2027',
    title: 'C-ETA goes live — first wave',
    detail: 'The portal at consular.mfa.gov.cn/CETA opens. Visa-free travelers from Japan, South Korea, New Zealand and Peru can (and should) file their declaration before departure.'
  },
  {
    date: 'January 4 – March 31, 2027',
    title: 'Transition period — no one is turned away',
    detail: 'Travelers from the four countries who have not filed a C-ETA can still enter China visa-free, subject to normal border inspection. Chinese authorities built this 3-month grace period in deliberately.'
  },
  {
    date: 'April 1, 2027',
    title: 'C-ETA becomes mandatory for the first wave',
    detail: 'From 00:00 Beijing time, citizens of the four countries need an approved C-ETA to use visa-free entry. Without one — or if the declaration is refused — a full Chinese visa is required before travel.'
  }
]

export default function ChinaCetaGuidePage() {
  return (
    <div className="min-h-screen bg-paper-100">
      {/* Hero */}
      <section className="relative text-white py-20 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%), url(${IMAGES['flatlay']})` }}>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <FileText className="w-8 h-8 mr-3 text-jade-200" />
              <span className="text-jade-200 font-semibold text-lg">Verified at Chinese embassy notices — January 2027</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              China C-ETA
              <span className="block text-jade-200">The New Electronic Travel Authorization, Explained</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-jade-200">
              Live January 4, 2027 for four visa-free countries — mandatory April 1 — and almost certainly coming for the rest
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#who" className="btn-primary bg-white text-jade-700 hover:bg-jade-50">
                Am I affected?
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link href="#timeline" className="bg-yellow-500 text-jade-200 px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors border-2 border-yellow-400">
                The timeline
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What it is */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">What just happened — and why it matters beyond four countries</h2>
            <p className="text-lg text-gray-700 mb-4">
              On <strong>December 31, 2026</strong>, Chinese embassies in New Zealand, Japan, South Korea and Peru published
              coordinated notices: China is launching the <strong>China Electronic Travel Authorization (C-ETA)</strong>,
              an online pre-travel declaration that becomes part of visa-free entry. It joins the family travelers already
              know — the US ESTA, South Korea&apos;s K-ETA, the UK ETA, and Europe&apos;s upcoming ETIAS.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              The first wave covers citizens of only <strong>four countries — Japan, South Korea, New Zealand and Peru</strong> —
              traveling under China&apos;s unilateral visa-free policy. But here is the part most coverage will miss:
              China&apos;s visa-free list counts <strong>49 countries</strong>. Nothing in the official notices announces expansion —
              but every system of this kind, everywhere in the world, started small and scaled. If your passport is on the
              visa-free list, treat this page as your early warning.
            </p>
            <div className="bg-green-50 border-l-4 border-green-600 p-5">
              <p className="text-gray-800">
                <strong>Sources, not hearsay:</strong> official notices published December 31, 2026 by the Chinese embassies in
                New Zealand (nz.china-embassy.gov.cn) and Peru (pe.china-embassy.gov.cn) and the Consulate-General in Auckland,
                cross-checked against the Korean foreign ministry advisory. We update this page as new official notices appear.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who is affected */}
      <section id="who" className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Who is affected — and who is not</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-red-500">
                <h3 className="text-xl font-bold text-red-700 mb-3">Affected — first wave</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><span><strong>Japan</strong> — ordinary passport holders entering visa-free</span></li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><span><strong>South Korea</strong> — ordinary passport holders entering visa-free</span></li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><span><strong>New Zealand</strong> — ordinary passport holders entering visa-free</span></li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" /><span><strong>Peru</strong> — ordinary passport holders entering visa-free</span></li>
                </ul>
                <p className="text-sm text-gray-600 mt-4">Only travel under the unilateral visa-free policy is concerned. Holders of valid Chinese visas do not need a C-ETA.</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-green-500">
                <h3 className="text-xl font-bold text-green-700 mb-3">Not affected — for now</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2"><XCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" /><span><strong>The other 45 visa-free countries</strong> (UK, France, Germany, Australia, Canada, Brazil…) — no C-ETA requirement announced, but watch this space</span></li>
                  <li className="flex items-start gap-2"><XCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" /><span><strong>US citizens</strong> — the US is not on the visa-free list at all, so there is nothing for the C-ETA to attach to; Americans still need a visa or use the 240-hour transit</span></li>
                  <li className="flex items-start gap-2"><XCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" /><span><strong>Transit passengers</strong> using the 240-hour visa-free transit — a separate scheme, untouched by these notices</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">The timeline, date by date</h2>
            <div className="space-y-6">
              {timeline.map((t, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-red-600 flex-shrink-0 mt-1.5"></div>
                    {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-red-200"></div>}
                  </div>
                  <div className="pb-2">
                    <p className="font-bold text-red-700 text-lg">{t.date}</p>
                    <p className="font-bold text-gray-900 text-xl mb-1">{t.title}</p>
                    <p className="text-gray-700">{t.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">How the C-ETA actually works</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <Globe className="w-7 h-7 text-jade-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">One official portal — consular.mfa.gov.cn/CETA</p>
                  <p className="text-gray-700">The declaration is filed online before travel, on the Ministry of Foreign Affairs portal. As of the announcement date the portal was still being activated — do not trust any other website offering to file for you. Paid &quot;assistance&quot; sites appear within days of every launch like this one; most are legal but pointless middlemen charging for a simple form.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-7 h-7 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Approved once, valid two years</p>
                  <p className="text-gray-700">Per the Peruvian embassy notice, an approved declaration does not need to be re-filed for <strong>two years</strong> — closer to the US ESTA model than a per-trip form. For frequent visitors, this is a one-afternoon task covering many trips.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-7 h-7 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Visa-free status itself does not change</p>
                  <p className="text-gray-700">The C-ETA is a layer on top of the visa-free policy, not a replacement for it. Eligible travelers still enter for up to <strong>30 days per entry</strong> for tourism, business, family visits, exchanges or transit. What changes is the paperwork before boarding, not the permission at the border.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <AlertCircle className="w-7 h-7 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">What the notices do not say — yet</p>
                  <p className="text-gray-700">Honest inventory: the embassy notices do not mention a fee, a processing time, or the exact data the form collects. Korea&apos;s K-ETA costs about $7 and clears in 72 hours; the UK ETA costs £20; Europe&apos;s ETIAS will cost €20. Until China publishes its own FAQ inside the system, any site quoting you a precise C-ETA price or processing time is guessing. We will fill this section the day official answers exist.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <XCircle className="w-7 h-7 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-gray-900 text-lg">Refused or forgotten = the visa route</p>
                  <p className="text-gray-700">From April 1, travelers from the four countries without an approved C-ETA fall back to the classic consular visa — appointment, documents, fee, days of processing. The whole point of the system is that filing on time is trivially easier than the alternative.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expansion analysis */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Will it expand to the other 45 visa-free countries?</h2>
            <p className="text-lg text-gray-700 mb-4">
              No official notice says so — and we will not pretend otherwise. But the structural reading is hard to ignore.
              China spent two years expanding unilateral visa-free entry to 49 countries to pull inbound tourism back up;
              an electronic authorization layer is how every other country in the world reconciles open borders with
              advance screening. The four first-wave countries are a testbed, not an endpoint: small enough to pilot,
              diverse enough to stress the system across three continents.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              If you hold a passport from the UK, France, Germany, Australia, Canada or any other visa-free country and
              you are planning China travel in 2027, nothing is required of you today. What is smart: check this page again
              a few weeks before departure — the gap between announcement and enforcement, as this launch proves, can be
              a matter of days.
            </p>
            <div className="bg-amber-50 border-l-4 border-amber-500 p-5">
              <p className="text-gray-800 font-semibold mb-1">Our monitoring commitment</p>
              <p className="text-gray-700">
                We track Chinese official channels around the clock — MFA notices, embassy publications, the National Immigration
                Administration. The day any expansion is announced, this page updates within hours. That is not a figure of
                speech: it is literally automated.
              </p>
            </div>
          </div>
        </div>
      </section>

      <InlineBookCTA partner="gyg" heading="Entry rules sorted — now the trip itself" sub="Top-rated China tours · Free cancellation" cta="Browse China tours" />

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">The questions everyone will ask</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">I am American — does the C-ETA change anything for me?</h3>
                <p className="text-gray-700">No. The US is not on China&apos;s unilateral visa-free list, so there is no visa-free entry for the C-ETA to attach to. Americans either apply for the regular visa or use the <Link href="/blog/china-240-hour-transit-guide" className="text-red-700 font-semibold underline">240-hour visa-free transit</Link> — both unchanged by this launch.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">I am British / French / Australian — should I file a C-ETA now?</h3>
                <p className="text-gray-700">No — the requirement currently exists only for Japan, South Korea, New Zealand and Peru. Nothing has been announced for the other 45 visa-free countries. Check again before departure; expansion, if it comes, will be announced through the same embassy channels we monitor.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">What happens during the transition period if I just show up?</h3>
                <p className="text-gray-700">Between January 4 and March 31, 2027, travelers from the four countries without a C-ETA can still enter visa-free, subject to the border officer&apos;s normal inspection. Practically: expect longer questions at immigration and zero patience after April 1. Filing takes minutes — there is no upside to testing the grace period.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Is this a visa in disguise?</h3>
                <p className="text-gray-700">No — it is a pre-travel declaration, the same category as the US ESTA or Europe&apos;s ETIAS: online, fast, no embassy visit, no interview. The visa-free permission itself (30 days, broad purposes) is untouched. But it is a screening layer: a refused C-ETA means the visa route, which is the real consequence hiding inside the system.</p>
              </div>
              <div className="border-l-4 border-red-500 pl-5">
                <h3 className="font-bold text-lg text-gray-900 mb-2">Does the C-ETA cover Hong Kong or Macau?</h3>
                <p className="text-gray-700">No — Hong Kong and Macau run their own immigration systems and most Western passports enter both visa-free already. The C-ETA concerns mainland China only.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mesh */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Keep planning your entry</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="/blog/china-visa-free-countries" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">The 49 visa-free countries, full list</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
          <a href="/blog/china-visa-requirements-2025" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">Need the actual visa? Full process</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
          <a href="/blog/china-240-hour-transit-guide" className="block bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow border-l-4 border-red-500">
            <span className="font-semibold text-gray-800">240-hour transit: 10 days visa-free</span>
            <span className="text-sm text-red-600 block mt-1">Read the guide →</span>
          </a>
        </div>
      </section>

      <SchemaMarkup
        type="article"
        data={{
          title: 'China C-ETA 2027: New Electronic Travel Authorization Explained',
          description: 'China C-ETA explained: launches January 4, 2027 for visa-free travelers from Japan, South Korea, New Zealand and Peru — mandatory April 1. What it means for all 49 visa-free countries.',
          author: 'Chinese Attractions Editorial Team',
          authorTitle: 'China Travel Specialists',
          datePublished: '2027-01-01',
          dateModified: '2027-01-01',
          url: '/blog/china-ceta-guide',
          category: 'Travel Guide',
          keywords: ['china c-eta', 'china electronic travel authorization', 'china eta 2027', 'china visa-free']
        }}
      />
    </div>
  )
}
