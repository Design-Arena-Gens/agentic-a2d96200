import { reportCatalog } from '../../../lib/data';

const exports = ['PDF', 'Excel', 'Tally XML', 'JSON'];

const analytics = [
  {
    title: 'Cash flow forecast',
    detail: 'Projected cash position for next 12 weeks with scenarios for delayed receivables.'
  },
  {
    title: 'PaySure score dashboard',
    detail: 'Buyer/seller reliability, dispute ratios, and payment speed trends.'
  },
  {
    title: 'Expense analytics',
    detail: 'Categorize expenses with AI and benchmark against previous periods.'
  }
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Reports & Insights</h1>
        <p className="mt-2 text-sm text-slate-600">
          Access financial statements, compliance reports, PaySure analytics, and AI-driven insights. Export instantly for auditors and stakeholders.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {reportCatalog.map((group) => (
          <div key={group.title} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{group.title}</h2>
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

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Exports & sharing</h2>
        <p className="mt-2 text-sm text-slate-600">Download or schedule recurring reports for auditors, management, and investors.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {exports.map((format) => (
            <span key={format} className="rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
              {format}
            </span>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Schedule reports</p>
            <p className="mt-2 text-xs text-slate-500">Email CFO pack every Monday 9 AM IST</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Share workspace</p>
            <p className="mt-2 text-xs text-slate-500">Grant auditors read-only access with audit logs.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {analytics.map((item) => (
          <div key={item.title} className="card">
            <p className="text-sm font-semibold text-slate-900">{item.title}</p>
            <p className="mt-2 text-xs text-slate-500">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
