import { integrationOptions } from '../../../lib/data';

const syncStatus = [
  { service: 'Tally Prime', status: 'Connected', lastSync: '6 mins ago' },
  { service: 'RazorpayX', status: 'Connected', lastSync: '12 mins ago' },
  { service: 'GST Portal', status: 'Connected', lastSync: 'Yesterday 8:30 PM' },
  { service: 'QuickBooks', status: 'Not connected', lastSync: '-' }
];

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Integrations Hub</h1>
        <p className="mt-2 text-sm text-slate-600">
          Connect accounting systems, bank feeds, GST portal, messaging apps, and developer APIs to keep data unified across PaySure.
        </p>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Sync status</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Integration</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Last sync</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
              {syncStatus.map((sync) => (
                <tr key={sync.service}>
                  <td className="px-4 py-3 font-medium text-slate-900">{sync.service}</td>
                  <td className="px-4 py-3 text-xs text-brand-600">{sync.status}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{sync.lastSync}</td>
                  <td className="px-4 py-3 text-xs text-brand-600">{sync.status === 'Connected' ? 'Manage' : 'Connect'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {integrationOptions.map((group) => (
          <div key={group.title} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{group.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {group.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-brand-600">↗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">WhatsApp automation</h2>
        <ul className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-4">Send invoices with interactive payment buttons.</li>
          <li className="rounded-xl border border-slate-200 p-4">Trigger payment reminders with conversation context.</li>
          <li className="rounded-xl border border-slate-200 p-4">Send legal notices with digital acknowledgement tracking.</li>
          <li className="rounded-xl border border-slate-200 p-4">Allow buyers to ask clarification and attach documents.</li>
        </ul>
      </div>
    </div>
  );
}
