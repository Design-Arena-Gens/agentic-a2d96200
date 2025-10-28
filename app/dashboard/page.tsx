import Link from 'next/link';
import StatCard from '../../components/StatCard';

const stats = [
  { label: 'Receivables', value: '₹48,20,000', trend: '+12% vs last month' },
  { label: 'Payables', value: '₹19,40,000', trend: '-8% vs last month' },
  { label: 'Cash Balance', value: '₹12,75,500', trend: '+₹2,10,000 inflow' },
  { label: 'Gross Profit (MTD)', value: '₹8,90,500', trend: '+6.4% margin' }
];

const quickActions = [
  { title: 'Create Invoice', description: 'Raise GST invoice with PaySure guarantee in one click.', href: '/dashboard/accounting' },
  { title: 'Record Payment', description: 'Match payments against receivables and update ledgers.', href: '/dashboard/payments' },
  { title: 'Add Expense', description: 'Capture expense vouchers with auto tax categorization.', href: '/dashboard/accounting' },
  { title: 'New PaySure Deal', description: 'Initiate payment guarantee, share smart invoice, track buyer status.', href: '/dashboard/paysure' }
];

const alerts = [
  { title: '7 invoices overdue', detail: '₹6,40,000 pending beyond due date. 2 escalations recommended.' },
  { title: 'Stock warning', detail: 'SKU InfiniteBolt-12 below reorder level. Purchase order suggested.' },
  { title: 'Payroll pending', detail: 'Process payroll for July by 7th to avoid statutory penalties.' }
];

const recentVouchers = [
  { type: 'Sales Invoice', ref: 'INV-2407-118', amount: '₹3,20,000', status: 'PaySure protected' },
  { type: 'Receipt', ref: 'RCPT-2407-082', amount: '₹1,15,000', status: 'Settled via Razorpay' },
  { type: 'Purchase Invoice', ref: 'PIN-2407-044', amount: '₹2,80,000', status: 'Awaiting approval' },
  { type: 'Journal', ref: 'JRN-2407-015', amount: '₹0', status: 'Accrual reversal scheduled' }
];

const pendingDeals = [
  {
    buyer: 'Metro Retail Pvt Ltd',
    amount: '₹12,60,000',
    due: 'Due in 5 days',
    stage: 'Awaiting buyer approval'
  },
  {
    buyer: 'Zenith Infra LLP',
    amount: '₹8,40,000',
    due: 'Due in 12 days',
    stage: 'Reminder scheduled'
  }
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="card bg-brand-50">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-600">Dashboard</p>
            <h1 className="mt-1 text-3xl font-semibold text-brand-900">Good Morning, PaySure Finance Team</h1>
            <p className="mt-3 text-sm text-brand-700">
              Monitor receivables, PaySure deals, alerts, and quick actions from a single view.
            </p>
          </div>
          <Link href="/dashboard/paysure" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-brand-500">
            Launch new PaySure deal
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} trend={stat.trend} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Pending PaySure transactions</h2>
            <Link href="/dashboard/paysure" className="text-xs font-semibold text-brand-600">
              View all
            </Link>
          </div>
          <ul className="mt-4 space-y-4 text-sm text-slate-600">
            {pendingDeals.map((deal) => (
              <li key={deal.buyer} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">{deal.buyer}</p>
                  <p className="text-sm font-semibold text-brand-600">{deal.amount}</p>
                </div>
                <div className="mt-2 flex justify-between text-xs text-slate-500">
                  <span>{deal.due}</span>
                  <span className="text-brand-600">{deal.stage}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Alerts</h2>
            <Link href="/dashboard/legal" className="text-xs font-semibold text-brand-600">
              Escalation center
            </Link>
          </div>
          <ul className="mt-4 space-y-4 text-sm text-slate-600">
            {alerts.map((alert) => (
              <li key={alert.title} className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="font-semibold text-amber-800">{alert.title}</p>
                <p className="mt-2 text-xs text-amber-700">{alert.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Recent vouchers</h2>
            <Link href="/dashboard/accounting" className="text-xs font-semibold text-brand-600">
              Manage vouchers
            </Link>
          </div>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Reference</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                {recentVouchers.map((voucher) => (
                  <tr key={voucher.ref}>
                    <td className="px-4 py-3 font-medium text-slate-900">{voucher.type}</td>
                    <td className="px-4 py-3">{voucher.ref}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-900">{voucher.amount}</td>
                    <td className="px-4 py-3 text-brand-600">{voucher.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
          <ul className="mt-4 space-y-4 text-sm text-slate-600">
            {quickActions.map((action) => (
              <li key={action.title} className="rounded-xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">{action.title}</p>
                <p className="mt-2 text-xs text-slate-500">{action.description}</p>
                <Link href={action.href} className="mt-3 inline-block text-xs font-semibold text-brand-600">
                  Navigate →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
