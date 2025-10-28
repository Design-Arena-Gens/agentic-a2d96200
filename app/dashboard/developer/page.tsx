import { developerSurface } from '../../../lib/data';

const webhookEvents = ['Payment succeeded', 'Invoice overdue', 'Dispute escalated', 'PaySure deal approved'];

const sdks = [
  { language: 'Node.js', description: 'NPM package with TypeScript types and webhook utilities.' },
  { language: 'Python', description: 'Async client with retry logic and signed requests.' },
  { language: 'Java', description: 'Spring Boot starter with token refresh helpers.' }
];

export default function DeveloperPage() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-semibold text-slate-900">Developer Hub</h1>
        <p className="mt-2 text-sm text-slate-600">
          Generate API keys, manage webhooks, and access documentation to embed PaySure capabilities into your ERP, CRM, or custom workflows.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {developerSurface.map((surface) => (
          <div key={surface.title} className="card">
            <h2 className="text-lg font-semibold text-slate-900">{surface.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {surface.points.map((point) => (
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
        <h2 className="text-lg font-semibold text-slate-900">Webhook events</h2>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
          {webhookEvents.map((event) => (
            <span key={event} className="rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
              {event}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">SDKs & resources</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-slate-600">
          {sdks.map((sdk) => (
            <div key={sdk.language} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-semibold text-slate-900">{sdk.language}</p>
              <p className="mt-2 text-xs text-slate-500">{sdk.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-slate-900">Sandbox environment</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li className="rounded-xl border border-slate-200 p-4">Generate mock invoices, payments, and disputes to test workflows.</li>
          <li className="rounded-xl border border-slate-200 p-4">Use API playground with real-time response inspector and retry options.</li>
          <li className="rounded-xl border border-slate-200 p-4">Download Swagger/OpenAPI schema and Postman collection.</li>
        </ul>
      </div>
    </div>
  );
}
