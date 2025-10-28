import { legalEscalationSteps } from '../../../lib/data';

const escalationCases = [
  {
    caseId: 'ESC-2407-011',
    buyer: 'Galaxy Components',
    amount: '₹5,25,000',
    status: 'Legal notice sent',
    assignedTo: 'Lex & Co. Law Partners'
  },
  {
    caseId: 'ESC-2407-007',
    buyer: 'Northwind Logistics',
    amount: '₹3,70,000',
    status: 'Awaiting buyer response',
    assignedTo: 'In-house legal'
  }
];

const legalDocuments = [
  'Original invoice with PaySure guarantee metadata',
  'Proof of delivery & purchase order',
  'Reminder log (email/SMS/WhatsApp)',
  'Contractual terms and accepted digital agreement',
  'Escalation notes and partner correspondence'
];

export default function LegalPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Legal & Escalation Center</h1>
        <p className="mt-2 text-sm text-slate-600">
          Automate reminders, compile evidence, generate legal notices, and collaborate with PaySure&apos;s partner network to recover dues fast.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Active escalations</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Case ID</th>
                <th className="px-4 py-3 text-left">Buyer</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Assigned to</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {escalationCases.map((caseItem) => (
                <tr key={caseItem.caseId}>
                  <td className="px-4 py-3 font-medium text-slate-900">{caseItem.caseId}</td>
                  <td className="px-4 py-3">{caseItem.buyer}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{caseItem.amount}</td>
                  <td className="px-4 py-3 text-brand-600">{caseItem.status}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{caseItem.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Escalation flow</h2>
          <ol className="mt-4 space-y-3 text-sm text-slate-600">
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
        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900">Evidence locker</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {legalDocuments.map((document) => (
              <li key={document} className="flex gap-3">
                <span className="text-brand-600">•</span>
                {document}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Partner network</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Lex & Co. Law Partners</p>
            <p className="mt-2 text-xs text-slate-500">Commercial litigation specialists · PAN India</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">SecureCollect Services</p>
            <p className="mt-2 text-xs text-slate-500">On-ground recovery agents · Tier 1 & Tier 2 cities</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">FinGuard Chartered Accountants</p>
            <p className="mt-2 text-xs text-slate-500">Financial forensics & evidence certification</p>
          </div>
        </div>
      </div>
    </div>
  );
}
