import Link from 'next/link';
import Section from '../components/Section';
import { homeHighlights, featureColumns, pricingPlans } from '../lib/data';

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50">
      <section className="relative overflow-hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-24 pt-20 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="pill">Trusted B2B Payments + Smart Accounting</span>
            <h1 className="mt-6 text-4xl font-semibold text-slate-900 sm:text-5xl">
              Orchestrate end-to-end finance, guarantees, and legal protection in one platform.
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              PaySure unifies accounting automation, payment guarantees, collections, payroll, compliance, and legal escalation so
              finance teams stay in control from order to cash.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-brand-500">
                Get Started
              </Link>
              <Link href="/features" className="rounded-full border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-600 hover:border-brand-300">
                Explore Features
              </Link>
            </div>
            <dl className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                { label: 'Guaranteed Transactions', value: '₹12,500 Cr' },
                { label: 'Companies Onboarded', value: '8,200+' },
                { label: 'Avg. Payment Acceleration', value: '28 days faster' }
              ].map((stat) => (
                <div key={stat.label} className="card">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-brand-600">{stat.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold text-slate-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative flex-1">
            <div className="card space-y-6 bg-white/90 shadow-xl backdrop-blur">
              <div>
                <p className="text-sm font-semibold text-brand-600">Workflow Snapshot</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">From invoice to guaranteed payout</p>
              </div>
              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-6 w-6 rounded-full bg-brand-100 text-center text-xs font-semibold leading-6 text-brand-700">1</span>
                  Create GST-compliant invoice with PaySure toggle.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-6 w-6 rounded-full bg-brand-100 text-center text-xs font-semibold leading-6 text-brand-700">2</span>
                  Buyer verifies, escrow activates, reminders auto-schedule.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-6 w-6 rounded-full bg-brand-100 text-center text-xs font-semibold leading-6 text-brand-700">3</span>
                  Payment clears via gateway or offline reconciliation.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-6 w-6 rounded-full bg-brand-100 text-center text-xs font-semibold leading-6 text-brand-700">4</span>
                  Ledgers, inventory, payroll, and compliance update instantly.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-6 w-6 rounded-full bg-brand-100 text-center text-xs font-semibold leading-6 text-brand-700">5</span>
                  If delayed, escalate with digital legal notice and partner network.
                </li>
              </ul>
              <Link href="/workflow" className="inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-700">
                View complete workflow →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Why PaySure"
        title="Operate with complete trust, visibility, and automation"
        description="PaySure replaces fragmented tools with a cohesive finance command center tuned for Indian businesses scaling globally."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {homeHighlights.map((item) => (
            <div key={item.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Platform Pillars" title="Every finance function, orchestrated.">
        <div className="grid gap-6 md:grid-cols-3">
          {featureColumns.map((column) => (
            <div key={column.title} className="card h-full">
              <h3 className="text-lg font-semibold text-slate-900">{column.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {column.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-brand-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Flexible Plans" title="Transparent pricing to scale from startup to enterprise">
        <div className="grid gap-6 md:grid-cols-2">
          {pricingPlans.map((plan) => (
            <div key={plan.name} className="card h-full border-2 border-transparent transition hover:border-brand-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-600">{plan.name}</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">{plan.price}</p>
                </div>
                <Link href="/signup" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-500">
                  Choose Plan
                </Link>
              </div>
              <p className="mt-4 text-sm text-slate-600">{plan.description}</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                {plan.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-brand-600">✓</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="For Finance Leaders"
        title="Experience the PaySure difference"
        description="Join thousands of finance teams using PaySure to guarantee payments, automate books, and deliver compliance clarity."
      >
        <div className="card flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Ready to protect every transaction?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Start with a guided onboarding experience tailored to your industry, and activate payment guarantees in minutes.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/signup" className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-brand-500">
              Start onboarding
            </Link>
            <Link href="/contact" className="rounded-full border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-600 hover:border-brand-300">
              Talk to sales
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
