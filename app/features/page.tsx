import Section from '../../components/Section';
import {
  featureColumns,
  accountingVoucherTypes,
  paysureTimeline,
  paymentScenarios,
  inventoryModules,
  orderFlows,
  payrollSteps,
  reportCatalog,
  legalEscalationSteps,
  rewardMilestones,
  integrationOptions,
  settingsGroups,
  securityPractices,
  adminControls,
  aiInsights,
  yearEndActions,
  developerSurface,
  complianceFeatures
} from '../../lib/data';

export default function FeaturesPage() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <span className="pill">Product Overview</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Every PaySure capability in one guided workspace</h1>
        <p className="mt-4 max-w-3xl text-base text-slate-600">
          From onboarding to guaranteed payouts, PaySure wraps core accounting, PaySure guarantees, inventory, payroll, legal, and
          compliance workflows in a single, secure platform. Explore each capability across the phases of the PaySure journey.
        </p>
      </div>

      <Section title="Platform Pillars" className="mt-10">
        <div className="grid gap-6 md:grid-cols-3">
          {featureColumns.map((column) => (
            <div key={column.title} className="card h-full">
              <h3 className="text-lg font-semibold text-slate-900">{column.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {column.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Accounting Engine" description="Tally-grade voucher system with automated double-entry postings.">
        <div className="grid gap-6 md:grid-cols-2">
          {accountingVoucherTypes.map((voucher) => (
            <div key={voucher.name} className="card">
              <h3 className="text-xl font-semibold text-slate-900">{voucher.name}</h3>
              <p className="mt-3 text-sm text-slate-600">{voucher.description}</p>
              <ol className="mt-4 space-y-2 text-sm text-slate-500">
                {voucher.steps.map((step) => (
                  <li key={step} className="flex gap-2">
                    <span className="text-brand-600">•</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section title="PaySure Guarantee Lifecycle" description="Granular visibility and automation from invoice to escalation.">
        <div className="card">
          <ol className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            {paysureTimeline.map((stage, index) => (
              <li key={stage} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                  {index + 1}
                </span>
                {stage}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section title="Payment & Reconciliation" description="Two-way reconciliation for gateway and offline transactions.">
        <div className="grid gap-6 md:grid-cols-2">
          {paymentScenarios.map((scenario) => (
            <div key={scenario.scenario} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{scenario.scenario}</h3>
              <ol className="mt-4 space-y-3 text-sm text-slate-600">
                {scenario.steps.map((step) => (
                  <li key={step} className="flex gap-3">
                    <span className="text-brand-600">→</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Inventory & Manufacturing" description="Monitor stock, production, and adjustments with complete audit trails.">
        <div className="grid gap-6 md:grid-cols-2">
          {inventoryModules.map((module) => (
            <div key={module.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{module.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{module.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Order Management" description="End-to-end order cycles for sales, purchase, and job work.">
        <div className="grid gap-6 md:grid-cols-3">
          {orderFlows.map((flow) => (
            <div key={flow.flow} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{flow.flow}</h3>
              <ol className="mt-4 space-y-2 text-sm text-slate-600">
                {flow.stages.map((stage) => (
                  <li key={stage} className="flex gap-3">
                    <span className="text-brand-600">⟶</span>
                    {stage}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Payroll & HR" description="Employee lifecycle, attendance, payroll, and payouts in one flow.">
        <div className="card">
          <ol className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            {payrollSteps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section title="Reporting & Analytics" description="Financial, compliance, and PaySure-specific intelligence.">
        <div className="grid gap-6 md:grid-cols-2">
          {reportCatalog.map((group) => (
            <div key={group.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brand-600">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Legal & Escalation" description="Digitally escalate overdue payments with complete evidence.">
        <div className="card">
          <ol className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            {legalEscalationSteps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section title="Rewards & Trust" description="Drive positive payment behavior with incentives and scoring.">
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

      <Section title="Integrations" description="Connect your finance stack in minutes.">
        <div className="grid gap-6 md:grid-cols-3">
          {integrationOptions.map((group) => (
            <div key={group.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brand-600">↗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Settings & Governance" description="Granular control center for master data, automation, and workflows.">
        <div className="grid gap-6 md:grid-cols-3">
          {settingsGroups.map((group) => (
            <div key={group.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brand-600">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Security & Compliance" description="Enterprise-grade security and auditability.">
        <div className="card">
          <ul className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            {securityPractices.map((practice) => (
              <li key={practice} className="flex gap-3">
                <span className="text-brand-600">🔒</span>
                {practice}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Admin & Operations" description="Tooling for PaySure platform administrators and partners.">
        <div className="grid gap-6 md:grid-cols-3">
          {adminControls.map((control) => (
            <div key={control.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{control.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {control.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-brand-600">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="AI Insights" description="Actionable intelligence layered on historical and live data.">
        <div className="grid gap-6 md:grid-cols-2">
          {aiInsights.map((insight) => (
            <div key={insight.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{insight.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {insight.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-brand-600">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Year-End Close" description="Simplify audit and carry forward with automation.">
        <div className="card">
          <ol className="grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            {yearEndActions.map((action, index) => (
              <li key={action} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                  {index + 1}
                </span>
                {action}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section title="Developer Experience" description="Build and integrate with PaySure programmatically.">
        <div className="grid gap-6 md:grid-cols-2">
          {developerSurface.map((surface) => (
            <div key={surface.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{surface.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {surface.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-brand-600">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Enterprise & Compliance" description="Scale-ready guardrails for regulated businesses.">
        <div className="grid gap-6 md:grid-cols-2">
          {complianceFeatures.map((feature) => (
            <div key={feature.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {feature.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-brand-600">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
