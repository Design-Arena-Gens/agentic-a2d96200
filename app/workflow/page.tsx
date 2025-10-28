import Section from '../../components/Section';
import Timeline from '../../components/Timeline';
import { workflowPhases } from '../../lib/data';

export default function WorkflowPage() {
  return (
    <div className="bg-gradient-to-b from-white to-slate-50 pb-24 pt-16">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <span className="pill">Workflow</span>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">PaySure start-to-end journey</h1>
        <p className="mt-4 text-base text-slate-600">
          From the first marketing touchpoint to enterprise-grade compliance, the PaySure workflow covers 26 phases designed for
          finance leaders, accountants, and legal teams.
        </p>
      </div>

      <Section title="Complete lifecycle">
        <div className="card">
          <Timeline items={workflowPhases} />
        </div>
      </Section>

      <div className="mx-auto mt-10 max-w-4xl px-6">
        <div className="card text-center">
          <h2 className="text-2xl font-semibold text-slate-900">Experience the guided flow</h2>
          <p className="mt-3 text-sm text-slate-600">
            Launch your company workspace to unlock contextual guides, sample data, and automation recipes aligned with every phase of the
            PaySure methodology.
          </p>
        </div>
      </div>
    </div>
  );
}
