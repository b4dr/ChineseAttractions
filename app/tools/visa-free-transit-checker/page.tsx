import type { Metadata } from 'next'
import Link from 'next/link'
import { Plane, CheckCircle, XCircle, Clock, MapPin, FileText, ArrowRight, Globe, Camera } from 'lucide-react'
import TransitChecker from '@/components/TransitChecker'
import InlineBookCTA from '@/components/InlineBookCTA'
import SchemaMarkup from '@/components/SchemaMarkup'
import { TRANSIT_PORTS, STAY_HOURS } from '@/lib/transitRules'

export const metadata: Metadata = {
  title: 'China 240-Hour Visa-Free Transit Checker — Do I Qualify? (2026)',
  description:
    'Free eligibility checker for China\'s 240-hour (10-day) visa-free transit: pick your nationality, entry port and itinerary to see instantly if you qualify — plus the rules airlines actually enforce.',
  keywords: [
    'china 240 hour visa free transit',
    'china visa free transit checker',
    '144 hour transit visa china',
    'can i transit china without visa',
    'china transit visa requirements',
    'visa free transit china eligibility',
    'shanghai layover visa free',
    'beijing transit visa free',
  ],
  openGraph: {
    title: 'China 240-Hour Visa-Free Transit Checker — Do I Qualify?',
    description: 'Check your eligibility for China\'s 10-day visa-free transit in 60 seconds — nationality, port and itinerary rules applied for you.',
    url: '/tools/visa-free-transit-checker',
    type: 'website',
  },
  alternates: { canonical: '/tools/visa-free-transit-checker' },
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long can I stay in China on the 240-hour visa-free transit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Up to 240 hours (10 days). The clock starts at 00:00 the day after your arrival, giving you nearly 11 usable days in practice. You must hold a confirmed onward ticket to a third country or region departing within that window.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does flying back to my home country qualify for visa-free transit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No — the rule requires A→China→C where the origin and onward destination are different countries/regions. A round trip home is a visit TO China and needs a tourist (L) visa. Hong Kong, Macau and Taiwan each count as a separate third region.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I leave the airport area during the transit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — since December 2024 you may travel between all 24 eligible provinces, not just the region of your entry port. You can enter through Beijing and exit through Shanghai, for example, as long as both are eligible ports.',
      },
    },
    {
      '@type': 'Question',
      name: 'What do airlines check before letting me board?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Your passport nationality, a confirmed onward ticket departing China within 240 hours, and that your entry/exit ports are eligible. The onward ticket is the make-or-break document — a plan to book later gets you denied boarding.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need to register with police during the transit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hotels register you automatically. If you stay with friends, family, or in unregistered accommodation, you must register your address at the local police station within 24 hours of arrival.',
      },
    },
  ],
}

export default function TransitCheckerPage() {
  return (
    <div className="min-h-screen bg-paper-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SchemaMarkup
        type="breadcrumb"
        data={{
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Tools', url: '/tools/visa-free-transit-checker' },
            { name: 'Visa-Free Transit Checker', url: '/tools/visa-free-transit-checker' },
          ],
        }}
      />

      {/* Hero */}
      <section className="bg-ink-900 text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-jade-600/20 border border-jade-500/40 text-jade-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <Plane className="w-4 h-4" /> Free Tool — Updated for the Dec 2024 rules
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-tight mb-5">
            China&apos;s 240-Hour Visa-Free Transit — Do You Qualify?
          </h1>
          <p className="text-paper-300 text-lg max-w-2xl mx-auto">
            54 nationalities, ~60 ports, one confusing set of rules. Answer 5 questions —
            the checker applies the actual policy to your itinerary and tells you where you stand.
          </p>
        </div>
      </section>

      {/* Tool */}
      <section className="container mx-auto px-4 max-w-3xl -mt-8 relative z-10 pb-12">
        <TransitChecker />
      </section>

      <InlineBookCTA
        partner="gyg"
        heading="Long layover? See the city with a guide"
        sub="Day tours timed for transit stops — Great Wall, Forbidden City, the Bund"
        cta="Browse layover tours"
      />

      {/* Content */}
      <section className="container mx-auto px-4 max-w-3xl py-16 space-y-12">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 mb-4">
            The rules that actually decide your trip
          </h2>
          <div className="space-y-4 text-ink-800 leading-relaxed">
            <p>
              The December 2024 expansion turned the old 72/144-hour schemes into a single{' '}
              <strong>{STAY_HOURS}-hour (10-day) visa-free transit</strong> usable at ~60 ports
              across 24 provinces. It is genuinely useful for layovers — but three rules disqualify
              most people who get it wrong:
            </p>
            <div className="grid sm:grid-cols-3 gap-4 my-6">
              {[
                { icon: Globe, title: 'Third country rule', text: 'Your onward flight must go somewhere DIFFERENT from where you flew in — A→China→C, not A→China→A. Hong Kong, Macau and Taiwan count.' },
                { icon: Clock, title: 'Confirmed ticket', text: 'The onward booking must exist BEFORE you board. Airlines verify at check-in and deny boarding without it.' },
                { icon: MapPin, title: 'Eligible ports only', text: 'Entry AND exit must happen at approved ports — but they can be different cities since the 2024 update.' },
              ].map((c) => (
                <div key={c.title} className="bg-white rounded-xl border border-paper-200 p-4">
                  <c.icon className="w-6 h-6 text-jade-600 mb-2" />
                  <h3 className="font-bold text-ink-900 text-sm mb-1">{c.title}</h3>
                  <p className="text-xs text-paper-600 leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>
            <p>
              One detail travelers miss: the clock starts at <strong>midnight after you land</strong> —
              a morning arrival effectively gives you almost 11 days. And since the update you are no
              longer locked to your entry region: Beijing in, Shanghai out is perfectly fine.
            </p>
          </div>
        </div>

        {/* Ports table */}
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 mb-4">
            Main eligible ports by region
          </h2>
          <p className="text-ink-800 mb-4">
            The scheme covers ~60 ports in 24 provinces. These are the international gateways
            most itineraries use — see the full province-level list in our{' '}
            <Link href="/blog/china-visa-requirements-2025" className="text-jade-700 font-semibold underline">
              China visa requirements guide
            </Link>.
          </p>
          <div className="bg-white rounded-xl border border-paper-200 overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-paper-200">
              {TRANSIT_PORTS.slice(0, 18).map((p) => (
                <div key={p.code} className="px-4 py-3">
                  <span className="font-bold text-jade-700 text-sm">{p.code}</span>
                  <span className="block text-xs text-paper-600">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* If you don't qualify → visa */}
        <div className="bg-ink-900 rounded-2xl p-6 sm:p-8 text-white">
          <h2 className="font-serif text-2xl font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-6 h-6 text-yellow-400" /> Didn&apos;t qualify? You&apos;ll need a visa
          </h2>
          <p className="text-paper-300 text-sm leading-relaxed mb-5">
            Nationality not listed, flying A→A, or staying longer than 10 days — the fix is a
            standard tourist (L) visa. The application asks for a compliant 33×48mm photo —
            the exact size that trips up most applicants. Our sister site has a free checker
            that crops and validates your photo to spec:
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://passportsusa.com/visa-photo/china"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-ink-900 font-bold px-5 py-3 rounded-lg text-sm transition-colors"
            >
              <Camera className="w-4 h-4" /> Free China visa photo tool
            </a>
            <Link
              href="/blog/china-visa-requirements-2025"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-lg text-sm transition-colors"
            >
              Full visa application guide <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 mb-6">
            240-hour transit FAQ
          </h2>
          <div className="space-y-3">
            {faqLd.mainEntity.map((f, i) => (
              <details key={i} className="bg-white rounded-xl border border-paper-200 group">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-bold text-ink-900 text-sm">
                  {f.name}
                  <ArrowRight className="w-4 h-4 text-jade-600 rotate-90 group-open:-rotate-90 transition-transform shrink-0" />
                </summary>
                <p className="px-5 pb-4 text-sm text-ink-700 leading-relaxed border-t border-paper-100 pt-3">
                  {f.acceptedAnswer.text}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Closing strips */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-paper-200 p-5">
            <h3 className="font-bold text-ink-900 mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-jade-600" /> You qualify? Prepare the layover
            </h3>
            <p className="text-xs text-paper-600 leading-relaxed mb-3">
              China blocks Google, WhatsApp and Maps — you will need an eSIM with built-in
              VPN routing and offline maps downloaded before landing.
            </p>
            <a
              href="https://saily.sjv.io/c/5414213/2044403/25536"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 text-jade-700 font-bold text-sm hover:underline"
            >
              Get an eSIM that works in China <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="bg-white rounded-xl border border-paper-200 p-5">
            <h3 className="font-bold text-ink-900 mb-2 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-500" /> Onward ticket strategy
            </h3>
            <p className="text-xs text-paper-600 leading-relaxed mb-3">
              Need proof of onward travel? A fully-refundable ticket works for the check-in
              counter — compare flexible fares before you commit.
            </p>
            <a
              href="https://afflat3e3.com/trk/lnk/0080372A-FAAC-44D9-83A2-88C8188A88D8/?o=8338&a=782595&l=7050"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 text-jade-700 font-bold text-sm hover:underline"
            >
              Compare flexible onward flights <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
