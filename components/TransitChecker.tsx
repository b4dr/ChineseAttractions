'use client'

import { useState } from 'react'
import {
  Plane, CheckCircle, XCircle, Globe, ArrowRight, ArrowLeft,
  Clock, MapPin, AlertTriangle, Ticket, Briefcase,
} from 'lucide-react'
import {
  ELIGIBLE_NATIONALITIES, TRANSIT_PORTS, STAY_DAYS,
  checkTransitEligibility, type TransitAnswers,
} from '@/lib/transitRules'

const selectCls =
  'w-full px-4 py-3 rounded-lg border border-paper-300 bg-white text-ink-900 font-medium focus:border-jade-600 focus:ring-2 focus:ring-jade-600/20 outline-none'
const optionCls = (active: boolean) =>
  `flex items-center gap-3 w-full px-4 py-3.5 rounded-lg border text-left font-medium transition-colors cursor-pointer ${
    active
      ? 'border-jade-600 bg-jade-50 text-jade-800'
      : 'border-paper-300 bg-white text-ink-800 hover:border-jade-400'
  }`

export default function TransitChecker() {
  const [step, setStep] = useState(0)
  const [a, setA] = useState<TransitAnswers>({
    nationalityEligible: null,
    entryPort: null,
    pattern: null,
    hasOnwardTicket: null,
    purpose: null,
  })
  const [natChoice, setNatChoice] = useState('')

  const verdict = checkTransitEligibility(a)
  const entryPort = TRANSIT_PORTS.find((p) => p.code === a.entryPort)

  const steps = [
    {
      key: 'nat',
      title: 'Your passport nationality',
      done: a.nationalityEligible !== null,
      body: (
        <div className="space-y-3">
          <select
            className={selectCls}
            value={natChoice}
            onChange={(e) => {
              setNatChoice(e.target.value)
              setA({
                ...a,
                nationalityEligible:
                  e.target.value === 'other' ? false : e.target.value !== '',
              })
            }}
          >
            <option value="">Select your nationality…</option>
            {ELIGIBLE_NATIONALITIES.map((n) => (
              <option key={n.code} value={n.code}>{n.name}</option>
            ))}
            <option value="other">My country is not listed</option>
          </select>
          <p className="text-xs text-paper-500">
            54 nationalities qualify under the December 2024 expansion — if yours is not in the list, select the last option.
          </p>
        </div>
      ),
    },
    {
      key: 'port',
      title: 'China entry port',
      done: a.entryPort !== null,
      body: (
        <div className="space-y-3">
          <select
            className={selectCls}
            value={a.entryPort ?? ''}
            onChange={(e) => setA({ ...a, entryPort: e.target.value || null })}
          >
            <option value="">Select where you land in China…</option>
            {TRANSIT_PORTS.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name} ({p.code}) — {p.province}
              </option>
            ))}
          </select>
          <p className="text-xs text-paper-500">
            ~60 ports qualify across 24 provinces — these are the main international gateways. You may exit from a different eligible port.
          </p>
        </div>
      ),
    },
    {
      key: 'pattern',
      title: 'Your flight path',
      done: a.pattern !== null,
      body: (
        <div className="space-y-3">
          {[
            { v: 'third-country' as const, label: 'A → China → C', sub: 'I continue to a different country/region after China (Hong Kong, Macau & Taiwan count)', icon: Globe },
            { v: 'round-trip' as const, label: 'A → China → A', sub: 'I fly home (or back to where I came from) after China', icon: ArrowLeft },
          ].map((o) => (
            <button
              key={o.v}
              onClick={() => setA({ ...a, pattern: o.v })}
              className={optionCls(a.pattern === o.v)}
              type="button"
            >
              <o.icon className="w-5 h-5 shrink-0 text-jade-600" />
              <span>
                <span className="block font-bold">{o.label}</span>
                <span className="block text-xs text-paper-500 mt-0.5">{o.sub}</span>
              </span>
            </button>
          ))}
        </div>
      ),
    },
    {
      key: 'ticket',
      title: 'Onward ticket within 240 hours?',
      done: a.hasOnwardTicket !== null,
      body: (
        <div className="space-y-3">
          {[
            { v: true, label: 'Yes — booked & confirmed', sub: 'Airline and border officers will ask to see it', icon: Ticket },
            { v: false, label: 'No / not yet booked', sub: 'A planned booking does not count — airlines deny boarding without it', icon: AlertTriangle },
          ].map((o) => (
            <button
              key={String(o.v)}
              onClick={() => setA({ ...a, hasOnwardTicket: o.v })}
              className={optionCls(a.hasOnwardTicket === o.v)}
              type="button"
            >
              <o.icon className="w-5 h-5 shrink-0 text-jade-600" />
              <span>
                <span className="block font-bold">{o.label}</span>
                <span className="block text-xs text-paper-500 mt-0.5">{o.sub}</span>
              </span>
            </button>
          ))}
        </div>
      ),
    },
    {
      key: 'purpose',
      title: 'Purpose of the stay',
      done: a.purpose !== null,
      body: (
        <div className="space-y-3">
          {[
            { v: 'tourism' as const, label: 'Tourism, transit, business visit or family visit', sub: 'The activities the permit actually covers', icon: Plane },
            { v: 'work-study' as const, label: 'Work or study', sub: 'Any paid activity or enrollment — requires a Z or X visa', icon: Briefcase },
          ].map((o) => (
            <button
              key={o.v}
              onClick={() => setA({ ...a, purpose: o.v })}
              className={optionCls(a.purpose === o.v)}
              type="button"
            >
              <o.icon className="w-5 h-5 shrink-0 text-jade-600" />
              <span>
                <span className="block font-bold">{o.label}</span>
                <span className="block text-xs text-paper-500 mt-0.5">{o.sub}</span>
              </span>
            </button>
          ))}
        </div>
      ),
    },
  ]

  const current = steps[step]
  const answeredCount = steps.filter((s) => s.done).length

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-paper-200 overflow-hidden">
      <div className="bg-ink-900 px-6 py-5">
        <div className="flex items-center gap-3">
          <Plane className="w-6 h-6 text-jade-400" />
          <h2 className="text-paper-50 font-serif font-semibold text-lg">
            240-Hour Visa-Free Transit Checker
          </h2>
        </div>
        <div className="mt-3 flex gap-1.5">
          {steps.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setStep(i)}
              aria-label={`Step ${i + 1}`}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s.done ? 'bg-jade-400' : i === step ? 'bg-yellow-400' : 'bg-paper-700'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6">
        {!verdict ? (
          <>
            <h3 className="font-bold text-ink-900 text-lg mb-4">
              {step + 1}/5 — {current.title}
            </h3>
            {current.body}
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-paper-500 disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
                disabled={!current.done}
                className="inline-flex items-center gap-1.5 bg-jade-600 hover:bg-jade-500 text-white font-bold px-5 py-2.5 rounded-lg text-sm disabled:opacity-40 transition-colors"
              >
                {answeredCount === 5 ? 'See my result' : 'Next'} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div>
            <div
              className={`rounded-xl p-5 flex items-start gap-4 ${
                verdict.eligible ? 'bg-jade-50 border border-jade-200' : 'bg-red-50 border border-red-200'
              }`}
            >
              {verdict.eligible ? (
                <CheckCircle className="w-8 h-8 text-jade-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-red-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p className={`font-bold text-lg ${verdict.eligible ? 'text-jade-800' : 'text-red-800'}`}>
                  {verdict.eligible ? 'You qualify' : 'You do not qualify'}
                </p>
                <p className={`text-sm mt-1 ${verdict.eligible ? 'text-jade-700' : 'text-red-700'}`}>
                  {verdict.reason}
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5">
              {verdict.details.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-ink-800">
                  <MapPin className="w-4 h-4 text-jade-600 shrink-0 mt-0.5" /> {d}
                </li>
              ))}
            </ul>
            {verdict.eligible && (
              <div className="mt-5 flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3">
                <Clock className="w-5 h-5 text-yellow-600 shrink-0" />
                <p className="text-sm text-yellow-800">
                  <strong>{STAY_DAYS} days</strong> visa-free — the clock starts at midnight after arrival.
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setA({ nationalityEligible: null, entryPort: null, pattern: null, hasOnwardTicket: null, purpose: null })
                setNatChoice('')
                setStep(0)
              }}
              className="mt-6 text-sm font-semibold text-jade-700 hover:text-jade-600 underline"
            >
              Check another itinerary
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
