import { complianceFeatures } from '../../../lib/data';

const complianceStatus = [
  { framework: 'SOC 2 Type II', status: 'In progress', owner: 'Security Team', target: 'Q4 2024' },
  { framework: 'ISO 27001', status: 'Certified', owner: 'Compliance Office', target: 'Renewal Q2 2025' },
  { framework: 'GST Audit Trail', status: 'Compliant', owner: 'Finance Ops', target: 'Ongoing' }
];

export default function CompliancePage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Enterprise Compliance</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage multi-company operations, maker-checker approvals, certifications, data residency, and disaster recovery from a single control pane.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Compliance programs</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Framework</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Owner</th>
                <th className="px-4 py-3 text-left">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {complianceStatus.map((item) => (
                <tr key={item.framework}>
                  <td className="px-4 py-3 font-medium text-slate-900">{item.framework}</td>
                  <td className="px-4 py-3 text-xs text-brand-600">{item.status}</td>
                  <td className="px-4 py-3">{item.owner}</td>
                  <td className="px-4 py-3">{item.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {complianceFeatures.map((feature) => (
          <div key={feature.title} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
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

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Resilience & failover</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-4">Primary region: Mumbai · Secondary region: Hyderabad with real-time replication.</li>
          <li className="rounded-xl border border-slate-200 p-4">Quarterly disaster recovery drills with RPO &lt; 15 mins, RTO &lt; 1 hour.</li>
          <li className="rounded-xl border border-slate-200 p-4">Data residency controls to restrict data movement across geographies.</li>
          <li className="rounded-xl border border-slate-200 p-4">Continuity planning with automated failover testing and reports.</li>
        </ul>
      </div>
    </div>
  );
}
