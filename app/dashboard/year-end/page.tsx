import { yearEndActions } from '../../../lib/data';

const auditChecklist = [
  'Lock ledgers post final adjustments and approvals',
  'Archive vouchers with digital signatures & QR codes',
  'Generate working papers for auditors',
  'Share read-only auditor portal access',
  'Trigger backup to redundant storage zones'
];

export default function YearEndPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Year-End Closure</h1>
        <p className="mt-2 text-sm text-slate-600">
          Close financial years confidently with automated ledger locks, carry forwards, audit reporting, exports, and backups.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Closure checklist</h2>
        <ol className="mt-4 space-y-3 text-sm text-slate-600">
          {yearEndActions.map((action, index) => (
            <li key={action} className="flex gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600">
                {index + 1}
              </span>
              {action}
            </li>
          ))}
        </ol>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Audit readiness</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          {auditChecklist.map((item) => (
            <li key={item} className="rounded-xl border border-slate-200 p-4">
              <span className="text-brand-600">•</span> {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Carry forward summary</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Opening balances prepared</p>
            <p className="mt-2 text-xs text-slate-500">Assets, liabilities, and equity rolled into FY 2024-25.</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Inventory balances carried</p>
            <p className="mt-2 text-xs text-slate-500">Stock valuation aligned with physical counts.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
