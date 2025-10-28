import Section from '../../components/Section';

const milestones = [
  {
    year: '2021',
    title: 'PaySure founded',
    description: 'Launched with a mission to protect B2B payments and modernize accounting automation for Indian businesses.'
  },
  {
    year: '2022',
    title: 'Guarantee network',
    description: 'Introduced PaySure guarantee toggle, legal escalation tooling, and partner law firm network.'
  },
  {
    year: '2023',
    title: 'Unified platform',
    description: 'Expanded into payroll, inventory, AI insights, and compliance with 5,000+ companies onboarded.'
  },
  {
    year: '2024',
    title: 'Enterprise grade',
    description: 'Rolled out multi-company consolidation, SOC2 readiness, and API-first developer ecosystem.'
  }
];

const leadership = [
  {
    name: 'Aisha Mehta',
    role: 'Co-founder & CEO',
    bio: 'Former CFO with 15+ years of experience in manufacturing and fintech scale-ups.'
  },
  {
    name: 'Ravi Iyer',
    role: 'Co-founder & CTO',
    bio: 'Built large-scale payment gateways and B2B SaaS products for global enterprises.'
  },
  {
    name: 'Divya Arora',
    role: 'Chief Risk & Legal Officer',
    bio: 'Ex-banker and legal strategist specializing in bankruptcy code and commercial disputes.'
  }
];

const values = [
  {
    title: 'Trust by design',
    description: 'From architecture to customer support, we build for reliability, transparency, and accountability.'
  },
  {
    title: 'Automation with empathy',
    description: 'AI and automation augment finance teams, keeping humans in control of critical decisions.'
  },
  {
    title: 'Compliance leadership',
    description: 'We stay ahead of regulatory changes, embedding compliance workflows into daily finance operations.'
  }
];

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="pill">About PaySure</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Backing every transaction with certainty</h1>
        <p className="mt-4 text-base text-slate-600">
          PaySure was founded by finance, risk, and technology leaders who experienced the pain of delayed payments, fragmented systems,
          and compliance chaos. We believe finance teams deserve a single platform that protects cashflow while simplifying operations.
        </p>
      </div>

      <Section title="Our journey">
        <div className="card">
          <div className="grid gap-6 md:grid-cols-2">
            {milestones.map((milestone) => (
              <div key={milestone.year} className="border-l-4 border-brand-200 pl-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{milestone.year}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{milestone.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Leadership" description="Guided by finance, risk, and product leaders with decades of experience.">
        <div className="grid gap-6 md:grid-cols-3">
          {leadership.map((leader) => (
            <div key={leader.name} className="card">
              <div className="h-16 w-16 rounded-full bg-brand-100" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{leader.name}</h3>
              <p className="text-sm font-medium text-brand-600">{leader.role}</p>
              <p className="mt-3 text-sm text-slate-600">{leader.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Our values" description="Principles that shape our decisions and product roadmap.">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{value.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="mx-auto mt-12 max-w-4xl px-6">
        <div className="card text-center">
          <h3 className="text-2xl font-semibold text-slate-900">Join the mission</h3>
          <p className="mt-3 text-sm text-slate-600">
            We are hiring across product, engineering, legal operations, and customer success to help businesses trust every payment.
          </p>
          <a href="mailto:careers@paysure.co" className="mt-6 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500">
            careers@paysure.co
          </a>
        </div>
      </div>
    </div>
  );
}
