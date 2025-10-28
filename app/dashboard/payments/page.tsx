import { paymentScenarios } from '../../../lib/data';

const reconciliationQueue = [
  {
    date: '05 Jul 2024',
    reference: 'UTR98765231',
    amount: '₹1,15,000',
    suggestion: 'Match INV-2407-118 (Metro Retail)' ,
    status: 'High confidence match'
  },
  {
    date: '06 Jul 2024',
    reference: 'CHQ552210',
    amount: '₹2,80,000',
    suggestion: 'Purchase invoice PIN-2407-044',
    status: 'Needs approval'
  },
  {
    date: '07 Jul 2024',
    reference: 'NEFT99872',
    amount: '₹4,60,000',
    suggestion: 'Partial payment for INV-2407-110',
    status: 'Awaiting confirmation'
  }
];

const bankBooks = [
  { date: '01 Jul', description: 'Opening balance', inflow: '-', outflow: '-', balance: '₹9,80,500' },
  { date: '03 Jul', description: 'Receipt INV-2407-108', inflow: '₹4,20,000', outflow: '-', balance: '₹14,00,500' },
  { date: '05 Jul', description: 'Payment PIN-2407-044', inflow: '-', outflow: '₹2,80,000', balance: '₹11,20,500' }
];

const cashBooks = [
  { date: '01 Jul', description: 'Opening balance', inflow: '-', outflow: '-', balance: '₹1,10,000' },
  { date: '04 Jul', description: 'Cash sale', inflow: '₹45,000', outflow: '-', balance: '₹1,55,000' },
  { date: '06 Jul', description: 'Contra to bank', inflow: '-', outflow: '₹40,000', balance: '₹1,15,000' }
];

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Payments & Reconciliation</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage gateway payouts, offline receipts, reconciliation, and bank/cash books with automated double-entry postings.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {paymentScenarios.map((scenario) => (
          <div key={scenario.scenario} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{scenario.scenario}</h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              {scenario.steps.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Reconciliation suggestions</h2>
        <p className="mt-2 text-sm text-slate-600">AI matches bank statement lines to vouchers and highlights confidence level.</p>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Reference</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-left">Suggested match</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {reconciliationQueue.map((item) => (
                <tr key={item.reference}>
                  <td className="px-4 py-3">{item.date}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{item.reference}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{item.amount}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{item.suggestion}</td>
                  <td className="px-4 py-3 text-xs text-brand-600">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Bank book (ICICI)</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-100 text-slate-500">
                <tr>
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Description</th>
                  <th className="px-3 py-2 text-right">Inflow</th>
                  <th className="px-3 py-2 text-right">Outflow</th>
                  <th className="px-3 py-2 text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                {bankBooks.map((row) => (
                  <tr key={`${row.date}-${row.description}`}>
                    <td className="px-3 py-2">{row.date}</td>
                    <td className="px-3 py-2">{row.description}</td>
                    <td className="px-3 py-2 text-right">{row.inflow}</td>
                    <td className="px-3 py-2 text-right">{row.outflow}</td>
                    <td className="px-3 py-2 text-right font-semibold text-slate-900">{row.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Cash book</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-100 text-slate-500">
                <tr>
                  <th className="px-3 py-2 text-left">Date</th>
                  <th className="px-3 py-2 text-left">Description</th>
                  <th className="px-3 py-2 text-right">Inflow</th>
                  <th className="px-3 py-2 text-right">Outflow</th>
                  <th className="px-3 py-2 text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                {cashBooks.map((row) => (
                  <tr key={`${row.date}-${row.description}`}>
                    <td className="px-3 py-2">{row.date}</td>
                    <td className="px-3 py-2">{row.description}</td>
                    <td className="px-3 py-2 text-right">{row.inflow}</td>
                    <td className="px-3 py-2 text-right">{row.outflow}</td>
                    <td className="px-3 py-2 text-right font-semibold text-slate-900">{row.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Statement import</h2>
        <p className="mt-2 text-sm text-slate-600">Upload CSV or connect via API to auto-ingest bank feeds and reconcile faster.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-brand-200 p-6 text-center text-sm text-brand-600">
            Drag & drop bank statement (CSV/Excel)
          </div>
          <div className="rounded-xl border border-slate-200 p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Connected feeds</p>
            <ul className="mt-3 space-y-2 text-xs text-slate-500">
              <li>RazorpayX · Sync every 15 minutes</li>
              <li>ICICI Corporate · Sync every hour</li>
              <li>Yes Bank API · Manual sync available</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
