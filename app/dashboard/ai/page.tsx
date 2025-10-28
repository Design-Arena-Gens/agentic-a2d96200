import { aiInsights } from '../../../lib/data';

const insightsFeed = [
  {
    title: 'Collection speed dropped 10%',
    body: 'Receivables over 30 days increased by ₹4.2L. Consider activating PaySure guarantee for recurring buyers.'
  },
  {
    title: 'Prepay vendor to save ₹15,000 tax',
    body: 'Advancing payment to Zenith Infra before quarter end unlocks early payment discount and deducts TDS efficiently.'
  },
  {
    title: 'Expense anomaly detected',
    body: 'Travel expenses for Sales increased 38% MoM. Review claims and reclassify if required.'
  }
];

const forecast = [
  { week: 'Week 1', expectedInflow: '₹14,20,000', expectedOutflow: '₹9,80,000', cashBalance: '₹12,50,000' },
  { week: 'Week 2', expectedInflow: '₹16,10,000', expectedOutflow: '₹8,40,000', cashBalance: '₹20,20,000' },
  { week: 'Week 3', expectedInflow: '₹9,80,000', expectedOutflow: '₹12,30,000', cashBalance: '₹17,70,000' },
  { week: 'Week 4', expectedInflow: '₹11,50,000', expectedOutflow: '₹10,20,000', cashBalance: '₹19,00,000' }
];

export default function AIPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">AI Assistant & Insights</h1>
        <p className="mt-2 text-sm text-slate-600">
          Unlock predictive analytics, advisory nudges, anomaly detection, and smart automation to stay ahead of cashflow risks and compliance gaps.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {aiInsights.map((category) => (
          <div key={category.title} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{category.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {category.points.map((point) => (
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
        <h2 className="text-lg font-semibold text-slate-900">Forecasted cashflow (next 4 weeks)</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Week</th>
                <th className="px-4 py-3 text-right">Expected inflow</th>
                <th className="px-4 py-3 text-right">Expected outflow</th>
                <th className="px-4 py-3 text-right">Projected balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {forecast.map((row) => (
                <tr key={row.week}>
                  <td className="px-4 py-3 font-medium text-slate-900">{row.week}</td>
                  <td className="px-4 py-3 text-right">{row.expectedInflow}</td>
                  <td className="px-4 py-3 text-right">{row.expectedOutflow}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{row.cashBalance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Insights feed</h2>
        <ul className="mt-4 space-y-4 text-sm text-slate-600">
          {insightsFeed.map((item) => (
            <li key={item.title} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-2 text-xs text-slate-500">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
