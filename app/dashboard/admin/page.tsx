import { adminControls } from '../../../lib/data';

const metrics = [
  { label: 'Active companies', value: '8,204', trend: '+6.2% MoM' },
  { label: 'Active PaySure deals', value: '1,482', trend: '+12.4% MoM' },
  { label: 'Escalations in progress', value: '84', trend: '-9.1% MoM' },
  { label: 'Total payment volume (MTD)', value: '₹1,240 Cr', trend: '+18.6% MoM' }
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">PaySure Admin Console</h1>
        <p className="mt-2 text-sm text-slate-600">
          Monitor platform health, detect fraud, manage partners, and oversee settlements across the PaySure network.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="card">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{metric.value}</p>
            <p className="mt-1 text-xs text-brand-600">{metric.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {adminControls.map((control) => (
          <div key={control.title} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{control.title}</h2>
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

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Settlement center</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Platform fees collected</p>
            <p className="mt-2 text-xs text-slate-500">₹4.6 Cr this month</p>
            <p className="text-xs text-brand-600">Disburse to treasury →</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Partner payouts</p>
            <p className="mt-2 text-xs text-slate-500">₹78 L pending for legal partners</p>
            <p className="text-xs text-brand-600">View partner statements →</p>
          </div>
        </div>
      </div>
    </div>
  );
}
