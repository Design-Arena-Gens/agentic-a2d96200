import { paysureTimeline } from '../../../lib/data';

const deals = [
  {
    dealId: 'PS-INV-2407-108',
    buyer: 'Metro Retail Pvt Ltd',
    amount: '₹12,60,000',
    stage: 'Awaiting buyer approval',
    nextAction: 'Reminder scheduled for today'
  },
  {
    dealId: 'PS-INV-2407-104',
    buyer: 'Zenith Infra LLP',
    amount: '₹8,40,000',
    stage: 'Escrow active',
    nextAction: 'Settlement in 3 days'
  },
  {
    dealId: 'PS-INV-2407-099',
    buyer: 'Galaxy Components',
    amount: '₹5,25,000',
    stage: 'Escalated (D+15)',
    nextAction: 'Legal notice issued'
  }
];

const reminders = [
  {
    channel: 'Email',
    cadence: '5 days before due, on due date, D+3, D+7, D+15',
    template: 'Includes smart invoice, payment link, and escalation notice.'
  },
  {
    channel: 'WhatsApp',
    cadence: 'On due date, D+5, D+10',
    template: 'Two-click payment flow with UPI & net banking options.'
  },
  {
    channel: 'SMS',
    cadence: 'On due date and D+10',
    template: 'Short link to payment portal, status acknowledgement.'
  }
];

export default function PaySureDealsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">PaySure Deal Desk</h1>
        <p className="mt-2 text-sm text-slate-600">
          Create, monitor, and escalate PaySure-protected transactions with automated reminders, escrow, and legal workflows.
        </p>
      </div>

      <div className="card">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Active deals</h2>
            <p className="mt-2 text-sm text-slate-600">Track status, reminders, and legal escalations.</p>
          </div>
          <button className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-500">New PaySure deal</button>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Deal ID</th>
                <th className="px-4 py-3 text-left">Buyer</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-left">Stage</th>
                <th className="px-4 py-3 text-left">Next action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {deals.map((deal) => (
                <tr key={deal.dealId}>
                  <td className="px-4 py-3 font-medium text-slate-900">{deal.dealId}</td>
                  <td className="px-4 py-3">{deal.buyer}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{deal.amount}</td>
                  <td className="px-4 py-3 text-brand-600">{deal.stage}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{deal.nextAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Guarantee workflow</h2>
          <p className="mt-2 text-sm text-slate-600">Every PaySure deal follows a transparent lifecycle.</p>
          <ol className="mt-4 space-y-3 text-sm text-slate-600">
            {paysureTimeline.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Reminder intelligence</h2>
          <p className="mt-2 text-sm text-slate-600">AI chooses optimal channel and frequency to ensure quicker payments.</p>
          <div className="mt-4 space-y-4 text-sm text-slate-600">
            {reminders.map((reminder) => (
              <div key={reminder.channel} className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">{reminder.channel}</p>
                <p className="mt-2 text-xs text-slate-500">Cadence: {reminder.cadence}</p>
                <p className="mt-1 text-xs text-slate-500">{reminder.template}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Escalation toolkit</h2>
        <p className="mt-2 text-sm text-slate-600">Prepare legal-grade evidence with one click when payments cross threshold.</p>
        <ul className="mt-4 grid gap-4 text-sm text-slate-600 md:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-4">Compile invoice copy, contract, and conversation trail.</li>
          <li className="rounded-xl border border-slate-200 p-4">Generate digital legal notice using PaySure templates.</li>
          <li className="rounded-xl border border-slate-200 p-4">Assign escalation to internal legal team or PaySure partner.</li>
          <li className="rounded-xl border border-slate-200 p-4">Track timeline from escalated to resolved with ledger sync.</li>
        </ul>
      </div>
    </div>
  );
}
