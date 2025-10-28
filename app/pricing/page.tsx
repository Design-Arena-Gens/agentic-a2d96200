import Link from 'next/link';
import Section from '../../components/Section';
import { pricingPlans, rewardMilestones } from '../../lib/data';

const addons = [
  {
    title: 'PaySure Legal Network',
    description: 'On-demand legal escalation, case management, and recovery support.',
    price: '₹5,000 / escalation'
  },
  {
    title: 'Advanced Analytics Pack',
    description: 'Custom dashboards, multi-entity consolidation, and CFO insights.',
    price: '₹2,500 / month'
  },
  {
    title: 'Developer Sandbox',
    description: 'Dedicated sandbox, SLA-backed support, and priority webhooks.',
    price: '₹1,500 / month'
  }
];

const faqs = [
  {
    q: 'Can I switch between plans?',
    a: 'Yes. Upgrade or downgrade anytime. All data and configurations remain intact.'
  },
  {
    q: 'Do you support multi-company setups?',
    a: 'Multi-company and consolidated reporting is available in the Pro plan and above.'
  },
  {
    q: 'Is PaySure compliant with Indian GST requirements?',
    a: 'Absolutely. We generate GST-ready invoices, GSTR-1/3B reports, and HSN summaries.'
  },
  {
    q: 'How does PaySure pricing work for legal escalations?',
    a: 'Each escalation is priced per case and includes documentation, digital notice, and partner coordination.'
  }
];

export default function PricingPage() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="pill">Pricing</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Plans that grow with your trust mandate</h1>
        <p className="mt-4 text-base text-slate-600">
          Choose the right plan for your finance team. All plans include PaySure guarantee toggle, accounting engine, onboarding support,
          and unlimited payment tracking.
        </p>
      </div>

      <Section title="Subscription Plans" className="mt-12">
        <div className="grid gap-6 md:grid-cols-2">
          {pricingPlans.map((plan) => (
            <div key={plan.name} className="card h-full border-2 border-transparent transition hover:border-brand-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-600">{plan.name}</p>
                  <p className="mt-2 text-3xl font-semibold text-slate-900">{plan.price}</p>
                </div>
                <Link href="/signup" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-500">
                  Start now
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

      <Section title="Add-ons" description="Layer advanced capabilities as your operations expand.">
        <div className="grid gap-6 md:grid-cols-3">
          {addons.map((addon) => (
            <div key={addon.title} className="card h-full">
              <h3 className="text-lg font-semibold text-slate-900">{addon.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{addon.description}</p>
              <p className="mt-4 text-sm font-semibold text-brand-600">{addon.price}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Rewards built-in" description="Earn PaySure Coins as you maintain stellar compliance and payment behavior.">
        <div className="card">
          <ul className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            {rewardMilestones.map((milestone) => (
              <li key={milestone} className="flex gap-3">
                <span className="text-brand-600">★</span>
                {milestone}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="FAQs" description="Everything you need to know before choosing a plan.">
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="card">
              <p className="text-sm font-semibold text-slate-900">{faq.q}</p>
              <p className="mt-2 text-sm text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="mx-auto mt-10 max-w-5xl px-6">
        <div className="card flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Need a tailored quote?</h3>
            <p className="mt-2 text-sm text-slate-600">
              We support enterprises with custom SLAs, dedicated infrastructure, and compliance certifications.
            </p>
          </div>
          <Link href="/contact" className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500">
            Talk to our team
          </Link>
        </div>
      </div>
    </div>
  );
}
