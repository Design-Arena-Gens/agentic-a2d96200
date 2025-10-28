import { settingsGroups } from '../../../lib/data';

const approvals = [
  { rule: 'Payments > ₹50,000', approver: 'Finance Admin', status: 'Active' },
  { rule: 'Purchase invoice edit', approver: 'CFO', status: 'Active' },
  { rule: 'Legal escalation trigger', approver: 'Legal Head', status: 'Active' }
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Settings & Control Center</h1>
        <p className="mt-2 text-sm text-slate-600">
          Configure company data, tax information, bank accounts, team roles, approvals, notifications, and backup policies in one secure console.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {settingsGroups.map((group) => (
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
        <h2 className="text-lg font-semibold text-slate-900">Approval workflows</h2>
        <p className="mt-2 text-sm text-slate-600">Define maker-checker rules and assign approvers with escalation paths.</p>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Rule</th>
                <th className="px-4 py-3 text-left">Approver</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Last updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {approvals.map((approval) => (
                <tr key={approval.rule}>
                  <td className="px-4 py-3 font-medium text-slate-900">{approval.rule}</td>
                  <td className="px-4 py-3">{approval.approver}</td>
                  <td className="px-4 py-3 text-xs text-brand-600">{approval.status}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">2 days ago</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Backups & retention</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Backup schedule</p>
            <p className="mt-2 text-xs text-slate-500">Daily encrypted backup at 12:30 AM IST</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Retention policy</p>
            <p className="mt-2 text-xs text-slate-500">7 years (Companies Act compliant)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
