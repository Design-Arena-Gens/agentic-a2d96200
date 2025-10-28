import { accountingVoucherTypes } from '../../../lib/data';

const ledgerHighlights = [
  {
    title: 'Ledger health',
    description: 'Cash, bank, sales, purchase, capital and more created by default during onboarding.'
  },
  {
    title: 'Automations',
    description: 'Auto-post double entries, schedule reversing journals, and generate PDF vouchers instantly.'
  },
  {
    title: 'Sharing',
    description: 'Send invoices via email, WhatsApp, or secure share links with read receipts and PaySure toggle.'
  }
];

const journalTemplates = [
  'Monthly depreciation schedule',
  'Accrual for expenses and prepaid adjustments',
  'Provision for doubtful debts with PaySure scoring',
  'GST liability and ITC recognition'
];

const ledgerTable = [
  { ledger: 'Cash Account', balance: '₹1,55,000', type: 'Asset' },
  { ledger: 'ICICI Bank', balance: '₹11,20,500', type: 'Asset' },
  { ledger: 'Accounts Receivable', balance: '₹48,20,000', type: 'Asset' },
  { ledger: 'Accounts Payable', balance: '₹19,40,000', type: 'Liability' },
  { ledger: 'Output GST 18%', balance: '₹6,80,000', type: 'Liability' }
];

export default function AccountingPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Accounting Vouchers</h1>
        <p className="mt-2 text-sm text-slate-600">
          Maintain Tally-style vouchers with PaySure AI automation. Every voucher posts to ledgers, updates reports, and keeps audit logs.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Voucher creation</h2>
          <p className="mt-2 text-sm text-slate-600">Select a voucher type to begin. PaySure guides you through GST, items, and approvals.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {accountingVoucherTypes.map((voucher) => (
              <div key={voucher.name} className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">{voucher.name}</p>
                <p className="mt-2 text-xs text-slate-500">{voucher.description}</p>
                <ol className="mt-3 space-y-2 text-xs text-slate-500">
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
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Ledger snapshot</h2>
          <p className="mt-2 text-sm text-slate-600">Auto-generated ledgers keep balances accurate.</p>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-100 text-slate-500">
                <tr>
                  <th className="px-3 py-2 text-left">Ledger</th>
                  <th className="px-3 py-2 text-right">Balance</th>
                  <th className="px-3 py-2 text-left">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                {ledgerTable.map((row) => (
                  <tr key={row.ledger}>
                    <td className="px-3 py-2 font-medium text-slate-900">{row.ledger}</td>
                    <td className="px-3 py-2 text-right font-semibold text-slate-900">{row.balance}</td>
                    <td className="px-3 py-2">{row.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {ledgerHighlights.map((highlight) => (
          <div key={highlight.title} className="card">
            <p className="text-sm font-semibold text-slate-900">{highlight.title}</p>
            <p className="mt-2 text-xs text-slate-500">{highlight.description}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Journal templates</h2>
        <p className="mt-2 text-sm text-slate-600">Re-use journal blueprints to stay compliant and audit-ready.</p>
        <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          {journalTemplates.map((template) => (
            <li key={template} className="rounded-xl border border-slate-200 bg-white p-4">
              {template}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
