import { securityPractices } from '../../../lib/data';

const auditLog = [
  { time: '07 Jul, 10:12 AM', user: 'Aisha Mehta', action: 'Enabled IP whitelisting', module: 'Security' },
  { time: '07 Jul, 09:45 AM', user: 'Ravi Iyer', action: 'Rotated API key', module: 'Developer' },
  { time: '06 Jul, 08:20 PM', user: 'Divya Arora', action: 'Approved escalation ESC-2407-011', module: 'Legal' }
];

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Security Center</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enforce 2FA, manage role-based access control, encrypt sensitive data, monitor audit logs, and control IP access for enterprise compliance.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Best practices</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          {securityPractices.map((practice) => (
            <li key={practice} className="rounded-xl border border-slate-200 p-4">
              <span className="text-brand-600">🔒</span> {practice}
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Audit log</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Timestamp</th>
                <th className="px-4 py-3 text-left">User</th>
                <th className="px-4 py-3 text-left">Action</th>
                <th className="px-4 py-3 text-left">Module</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {auditLog.map((event) => (
                <tr key={event.time + event.user}>
                  <td className="px-4 py-3">{event.time}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{event.user}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{event.action}</td>
                  <td className="px-4 py-3 text-xs text-brand-600">{event.module}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">API key vault</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">Primary API key</p>
            <p className="mt-2 text-xs text-slate-500">Last rotated 2 days ago · Scope: Accounting, PaySure</p>
          </div>
          <div className="rounded-xl border border-dashed border-brand-200 p-4 text-center text-xs text-brand-600">
            Generate new scoped key
          </div>
        </div>
      </div>
    </div>
  );
}
